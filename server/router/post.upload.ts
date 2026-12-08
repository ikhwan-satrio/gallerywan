import { verifySession } from "#server/lib/auth";

export default defineEventHandler(async (event) => {
  const language = getLanguage(await getLocale())
  const messages = getDictionary(language).upload.errors

  try {
    const cookieStore = await cookies();
    const session = await verifySession(cookieStore.get(SESSION_COOKIE)?.value);

    if (!session) {
      return {
        ...state,
        success: false,
        error: messages.signIn,
      }
    }

    if (!formData) {
      return {
        ...state,
        success: false,
        error: messages.noFormData,
      }
    }

    const validatedData = await validators[language](formData)

    if (!validatedData.files || !(validatedData.files instanceof File)) {
      return {
        ...state,
        success: false,
        error: messages.invalidFile,
      }
    }

    const arrayBuffer = await validatedData.files.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const result = await new Promise<UploadApiResponse>((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        {
          folder: 'memories',
        },
        (error, result) => {
          if (error) reject(error);
          if (result) resolve(result);
        }
      ).end(buffer);
    });

    return {
      ...state,
      success: true,
      error: '',
      url: result.secure_url,
    }
  } catch (e) {
    if (e instanceof ServerValidateError) {
      return {
        ...(e.formState as CustomServerFormState),
        success: false,
      }
    }

    console.error("Cloudinary Upload Error:", e);

    return {
      ...state,
      success: false,
      error: e instanceof Error ? e.message : messages.failed,
    }
  }

})
