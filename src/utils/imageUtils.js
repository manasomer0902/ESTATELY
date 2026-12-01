
export function getResponsiveImageUrl(image, width = 1200, quality = 75) {
  if (!image) return "";

  try {
    const url = new URL(image);

    if (url.hostname !== "images.unsplash.com") {
      return image;
    }

    url.searchParams.set("auto", "format");
    url.searchParams.set("fit", "crop");
    url.searchParams.set("w", String(width));
    url.searchParams.set("q", String(quality));

    return url.toString();
  } catch {
    return image;
  }
}

export function getResponsiveImageSrcSet(
  image,
  widths = [400, 800, 1200],
  quality = 75
) {
  if (!image) return undefined;

  try {
    const url = new URL(image);

    if (url.hostname !== "images.unsplash.com") {
      return undefined;
    }

    return widths
      .map((width) => {
        const responsiveUrl = getResponsiveImageUrl(
          image,
          width,
          quality
        );

        return `${responsiveUrl} ${width}w`;
      })
      .join(", ");
  } catch {
    return undefined;
  }
}
