import { getProjectGalleryImages } from "@/lib/images";
import { ProjectGalleryLightbox } from "@/components/project-gallery-lightbox";

interface ProjectGalleryProps {
  slug: string;
  alt: string;
  exclude?: string[];
}

export function ProjectGallery({ slug, alt, exclude = [] }: ProjectGalleryProps) {
  const images = getProjectGalleryImages(slug, exclude);
  if (images.length === 0) return null;

  return <ProjectGalleryLightbox images={images} alt={alt} />;
}
