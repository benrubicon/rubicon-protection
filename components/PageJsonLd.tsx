import { JsonLd } from "@/components/JsonLd";
import {
  breadcrumbJsonLd,
  videoObjectJsonLd,
  videoUploadDate,
  type Crumb,
} from "@/lib/seo";

export function PageJsonLd({
  crumbs,
  video,
}: {
  crumbs?: Crumb[];
  video?: {
    name: string;
    description: string;
    contentUrl: string;
    thumbnailUrl: string;
    pagePath: string;
    uploadDate?: string;
  };
}) {
  const data: object[] = [];
  if (crumbs?.length) {
    data.push(breadcrumbJsonLd(crumbs));
  }
  if (video) {
    data.push(
      videoObjectJsonLd({
        ...video,
        uploadDate: video.uploadDate ?? videoUploadDate,
      }),
    );
  }
  if (data.length === 0) {
    return null;
  }
  return <JsonLd data={data} />;
}

export function serviceCrumbs(name: string, path: string): Crumb[] {
  return [
    { name: "Home", path: "/" },
    { name, path },
  ];
}

export function industryCrumbs(name: string, path: string): Crumb[] {
  return [
    { name: "Home", path: "/" },
    { name: "Industries", path: "/industries" },
    { name, path },
  ];
}

export function serviceVideo(slug: string, name: string, description: string, path: string) {
  return {
    name,
    description,
    contentUrl: `/video/services/${slug}.mp4`,
    thumbnailUrl: `/video/services/${slug}-poster.jpg`,
    pagePath: path,
  };
}
