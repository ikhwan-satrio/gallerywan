import { v2 as cloudinary } from "cloudinary";
import type { UploadApiResponse } from "cloudinary";
import { z } from "zod";
import { SESSION_COOKIE, verifySession } from "../lib/auth";

const MAX_FILE_SIZE = 2 * 1024 * 1024; // 2 MB

const fileSchema = z
  .instanceof(File)
  .refine(
    (file) => file.type.startsWith("image/") && file.size > 0 && file.size <= MAX_FILE_SIZE,
    "invalid",
  );

export default defineEventHandler(async (event) => {
  const dict = getDictionary(getLanguage(getLocale(event))).upload;
  const messages = dict.errors;

  const session = await verifySession(getCookie(event, SESSION_COOKIE));
  if (!session) {
    throw createError({ statusCode: 401, message: messages.signIn });
  }

  const formData = await readFormData(event).catch(() => null);
  if (!formData) {
    throw createError({ statusCode: 400, message: messages.noFormData });
  }

  const entry = formData.get("files");
  const parsed = fileSchema.safeParse(entry);
  if (!parsed.success) {
    throw createError({
      statusCode: 400,
      message: entry instanceof File ? messages.invalidFile : messages.required,
    });
  }

  const config = useRuntimeConfig();
  if (!config.cloudinaryCloudName || !config.cloudinaryApiKey || !config.cloudinaryApiSecret) {
    console.error("Cloudinary is not configured (cloud name / api key / api secret).");
    throw createError({ statusCode: 500, message: messages.failed });
  }

  cloudinary.config({
    cloud_name: config.cloudinaryCloudName,
    api_key: config.cloudinaryApiKey,
    api_secret: config.cloudinaryApiSecret,
  });

  try {
    const buffer = Buffer.from(await parsed.data.arrayBuffer());

    const result = await new Promise<UploadApiResponse>((resolve, reject) => {
      cloudinary.uploader
        .upload_stream({ folder: "memories" }, (error, uploaded) => {
          if (error) reject(error);
          else if (uploaded) resolve(uploaded);
          else reject(new Error("Empty Cloudinary response"));
        })
        .end(buffer);
    });

    return { success: true, url: result.secure_url };
  } catch (error) {
    console.error("Cloudinary Upload Error:", error);
    throw createError({ statusCode: 500, message: messages.failed });
  }
});
