import { v2 as cloudinary } from "cloudinary";
import type { GalleryPhoto } from "#shared/types/gallery";

export default defineEventHandler(async () => {
  const config = useRuntimeConfig();

  try {
    cloudinary.config({
      cloud_name: config.cloudinaryCloudName,
      api_key: config.cloudinaryApiKey,
      api_secret: config.cloudinaryApiSecret,
    });

    const result = await cloudinary.api.resources({
      type: "upload",
      prefix: "memories",
      max_results: 30,
      sort_by: { created_at: "desc" },
    });

    const raw = (result.resources ?? []) as GalleryPhoto[];

    const resources: GalleryPhoto[] = raw.map((img) => ({
      public_id: img.public_id,
      display_name: img.display_name,
      width: img.width,
      height: img.height,
      bytes: img.bytes,
      format: img.format,
      created_at: img.created_at,
      url: img.url,
      secure_url: img.secure_url,
    }));

    return { resources };
  } catch (error) {
    console.error("Cloudinary listing error:", error);
    return { resources: [] as GalleryPhoto[] };
  }
});
