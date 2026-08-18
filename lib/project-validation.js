const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');
const sizeOf = require('image-size');

const PROJECTS_DIR = path.join(process.cwd(), 'content', 'projects');
const PUBLIC_IMAGES_DIR = path.join(process.cwd(), 'public', 'images', 'projects');
const PUBLIC_VIDEOS_DIR = path.join(process.cwd(), 'public', 'videos', 'projects');

const REQUIRED_FRONTMATTER_FIELDS = [
  'title',
  'year',
  'role',
  'status',
  'summary',
  'medium',
  'technologies',
  'heroImage',
];

const GALLERY_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.avif'];

const colors = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  cyan: '\x1b[36m',
};

function logError(message) {
  console.error(`${colors.red}${colors.bold}❌${colors.reset} ${message}`);
}

function logWarning(message) {
  console.warn(`${colors.yellow}${colors.bold}⚠${colors.reset} ${message}`);
}

function logSuccess(message) {
  console.log(`${colors.green}${colors.bold}✓${colors.reset} ${message}`);
}

function projectTitleFromData(data, slug) {
  if (typeof data.title === 'string' && data.title.trim()) {
    return data.title.trim();
  }
  return slug;
}

function normalizeAssetPath(assetPath) {
  if (!assetPath) return '';
  return assetPath.startsWith('/') ? assetPath.replace(/^\/+/, '') : assetPath;
}

function expectedPublicPath(assetPath) {
  const normalized = normalizeAssetPath(assetPath);
  return normalized ? `public/${normalized.replace(/\\/g, '/')}` : '';
}

function resolveAssetPath(assetPath) {
  const normalized = normalizeAssetPath(assetPath);
  return normalized ? path.join(process.cwd(), 'public', normalized.replace(/\//g, path.sep)) : null;
}

function findCaseInsensitiveMatch(directory, fileName) {
  if (!fs.existsSync(directory)) return null;
  const entries = fs.readdirSync(directory);
  return entries.find((entry) => entry.toLowerCase() === fileName.toLowerCase()) || null;
}

function readImageDimensions(filePath) {
  try {
    return sizeOf(filePath);
  } catch {
    return null;
  }
}

function getGalleryImages(slug, excludeList = []) {
  const dir = path.join(PUBLIC_IMAGES_DIR, slug);
  if (!fs.existsSync(dir)) return [];

  const lowerExcluded = new Set((excludeList || []).map((entry) => String(entry).trim().toLowerCase()));

  return fs
    .readdirSync(dir)
    .filter((file) => GALLERY_EXTENSIONS.includes(path.extname(file).toLowerCase()))
    .filter((file) => !/^hero\./i.test(file))
    .filter((file) => !lowerExcluded.has(file.toLowerCase()))
    .sort();
}

function validateProject(projectFile) {
  const slug = projectFile.replace(/\.mdx$/, '');
  const projectPath = path.join(PROJECTS_DIR, projectFile);
  const raw = fs.readFileSync(projectPath, 'utf8');
  const { data, content } = matter(raw);
  const title = projectTitleFromData(data, slug);
  const errors = [];
  const warnings = [];

  const missingFields = REQUIRED_FRONTMATTER_FIELDS.filter((field) => {
    const value = data[field];
    if (Array.isArray(value)) return value.length === 0;
    if (typeof value === 'string') return value.trim().length === 0;
    return value == null;
  });

  if (missingFields.length) {
    errors.push(`Missing required fields: ${missingFields.join(', ')}`);
  }

  const imageDir = path.join(PUBLIC_IMAGES_DIR, slug);
  if (!fs.existsSync(imageDir)) {
    errors.push(`Missing project image folder: public/images/projects/${slug}`);
  }

  for (const field of ['heroImage', 'heroBannerImage', 'heroVideo']) {
    const value = data[field];
    if (!value) continue;

    const expected = expectedPublicPath(value);
    const fullPath = resolveAssetPath(value);

    if (!fullPath || !fs.existsSync(fullPath)) {
      const directory = path.dirname(fullPath || path.join(process.cwd(), 'public', normalizeAssetPath(value)));
      const fileName = path.basename(value);
      const caseMatch = fs.existsSync(directory) ? findCaseInsensitiveMatch(directory, fileName) : null;

      if (caseMatch) {
        errors.push(`Incorrect case or filename. Expected: ${expected}\nFound: public/${path.relative(process.cwd(), path.join(directory, caseMatch)).replace(/\\/g, '/')}`);
      } else {
        errors.push(`Missing:\n${expected}`);
      }
      continue;
    }

    const directory = path.dirname(fullPath);
    const fileName = path.basename(value);
    const exactMatch = fs.readdirSync(directory).find((entry) => entry === fileName);

    if (!exactMatch) {
      const caseMatch = findCaseInsensitiveMatch(directory, fileName);
      if (caseMatch) {
        errors.push(`Incorrect case or filename. Expected: ${expected}\nFound: public/${path.relative(process.cwd(), path.join(directory, caseMatch)).replace(/\\/g, '/')}`);
      } else {
        errors.push(`Incorrect filename or extension. Expected: ${expected}`);
      }
      continue;
    }

    if (field === 'heroVideo') {
      if (!data.heroBannerImage) {
        errors.push('heroVideo requires heroBannerImage for loading/fallback support.');
      }

      const sizeBytes = fs.statSync(fullPath).size;
      const sizeMb = sizeBytes / (1024 * 1024);
      if (sizeMb > 25) {
        warnings.push(`Hero video is ${sizeMb.toFixed(1)} MB. Recommended maximum: 25 MB.`);
      }
    }

    if (field === 'heroImage' || field === 'heroBannerImage') {
      const dims = readImageDimensions(fullPath);
      if (!dims || !dims.width || !dims.height) continue;

      const fileNameLower = fileName.toLowerCase();
      if (fileNameLower.includes('poster') && dims.width < 800) {
        warnings.push(`Poster image only ${dims.width}px wide.`);
      }

      if (fileNameLower.includes('hero') && dims.width < 1600) {
        warnings.push(`Hero image only ${dims.width}px wide.`);
      }

      if (field === 'heroImage' && dims.width > dims.height) {
        warnings.push('Poster image is landscape.');
      }

      if (field === 'heroBannerImage' && dims.height > dims.width) {
        warnings.push('Hero image is portrait.');
      }
    }
  }

  if (data.heroImage && data.heroBannerImage && data.heroImage === data.heroBannerImage) {
    warnings.push('heroImage and heroBannerImage point to the same file.');
  }

  if (Array.isArray(data.galleryExclude)) {
    for (const entry of data.galleryExclude) {
      if (!entry || typeof entry !== 'string') continue;
      const normalized = String(entry).trim();
      const imageMatch = path.join(imageDir, normalized);
      const videoMatch = path.join(PUBLIC_VIDEOS_DIR, slug, normalized);
      if (!fs.existsSync(imageMatch) && !fs.existsSync(videoMatch)) {
        errors.push(`galleryExclude references a missing file: ${normalized}`);
      }
    }
  }

  const galleryExcludeList = Array.isArray(data.galleryExclude)
    ? data.galleryExclude.map((entry) => String(entry).trim())
    : [];
  const galleryImageCount = getGalleryImages(slug, galleryExcludeList).length;
  if (galleryImageCount < 3) {
    warnings.push(`Only ${galleryImageCount} gallery images found.`);
  }

  const words = (content || '').trim().split(/\s+/).filter(Boolean);
  if (words.length < 150) {
    warnings.push(`Project copy is only ${words.length} words long.`);
  }

  const markdownLinkPattern = /(?<!\!)\[[^\]]+\]\(([^)]+)\)/g;
  const malformedLinkPattern = /(?<!\!)\[[^\]]+\]\([^)]*$/gm;

  if (malformedLinkPattern.test(content || '')) {
    warnings.push('Malformed Markdown link detected in project copy.');
  }

  const extractedLinks = [...(content || '').matchAll(markdownLinkPattern)];
  for (const match of extractedLinks) {
    let url = String(match[1]).trim();
    if (!url) {
      warnings.push('Markdown link is missing a URL.');
      continue;
    }

    if (url.startsWith('<') && url.endsWith('>')) {
      url = url.slice(1, -1);
    }

    const titleMatch = url.match(/^(.*?)(?:\s+"[^"]*")$/);
    if (titleMatch) {
      url = titleMatch[1];
    }

    const isValidRelative = /^(?:\/|#|mailto:)/i.test(url);
    const isValidUrl = /^https?:\/\//i.test(url);
    if (!isValidRelative && !isValidUrl) {
      warnings.push(`Malformed URL in Markdown link: ${url}`);
    }
  }

  return {
    title,
    slug,
    errors,
    warnings,
  };
}

function validateProjects() {
  if (!fs.existsSync(PROJECTS_DIR)) {
    throw new Error('content/projects directory does not exist.');
  }

  const projectFiles = fs.readdirSync(PROJECTS_DIR).filter((file) => file.endsWith('.mdx')).sort();
  const results = projectFiles.map(validateProject);

  const priorityMap = new Map();
  for (const result of results) {
    const projectPath = path.join(PROJECTS_DIR, `${result.slug}.mdx`);
    const { data } = matter(fs.readFileSync(projectPath, 'utf8'));
    const priority = data.priority;
    if (priority === undefined || priority === null) continue;

    const key = String(priority);
    if (!priorityMap.has(key)) priorityMap.set(key, []);
    priorityMap.get(key).push(result.title);
  }

  const allErrors = [];
  const allWarnings = [];

  for (const result of results) {
    if (result.errors.length) {
      allErrors.push({ title: result.title, detail: result.errors });
    }
    if (result.warnings.length) {
      allWarnings.push({ title: result.title, detail: result.warnings });
    }
  }

  for (const [priority, titles] of priorityMap.entries()) {
    if (titles.length > 1) {
      allWarnings.push({ title: 'Priority', detail: [`Duplicate priority ${priority}: ${titles.join(', ')}`] });
    }
  }

  const featuredProjects = results.filter((result) => {
    const projectPath = path.join(PROJECTS_DIR, `${result.slug}.mdx`);
    const { data } = matter(fs.readFileSync(projectPath, 'utf8'));
    return data.featured === true;
  });

  if (featuredProjects.length > 4) {
    allWarnings.push({ title: 'Featured projects', detail: [`More than four projects are marked featured (${featuredProjects.length}).`] });
  }

  console.log(`${colors.cyan}${colors.bold}Portfolio validation${colors.reset}`);
  for (const result of results) {
    if (result.errors.length === 0) {
      logSuccess(result.title);
    }
  }

  if (allWarnings.length) {
    console.warn('');
    console.warn(`${colors.yellow}${colors.bold}Warnings${colors.reset}`);
    for (const warning of allWarnings) {
      for (const item of warning.detail) {
        logWarning(`${warning.title}\n${item}`);
      }
    }
  }

  if (allErrors.length) {
    console.error('');
    console.error(`${colors.red}${colors.bold}Portfolio validation failed.${colors.reset}`);
    for (const error of allErrors) {
      for (const item of error.detail) {
        logError(`${error.title}\n${item}`);
      }
    }
    process.exit(1);
  }

  return true;
}

module.exports = {
  validateProjects,
  colors,
};
