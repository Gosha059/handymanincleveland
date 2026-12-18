const CLOUD_NAME = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
const API_KEY = process.env.NEXT_PUBLIC_CLOUDINARY_API_KEY;

const UPLOAD_PRESET = "handyman";

type CloudinaryResponse = {
  secure_url?: string;
  public_id?: string;
  error?: {
    message: string;
  };
};

async function uploadPhoto(file: File): Promise<string> {
  if (!CLOUD_NAME || !API_KEY) {
    throw new Error("Cloudinary environment variables are missing");
  }

  const timestamp = Math.floor(Date.now() / 1000);

  const paramsToSign = {
    timestamp,
    upload_preset: UPLOAD_PRESET,
  };

  // Получаем подпись от Next.js
  const signatureResponse = await fetch("/api/cloudinary/sign", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      paramsToSign,
    }),
  });

  if (!signatureResponse.ok) {
    const error = await signatureResponse.text();

    console.error("SIGNATURE ERROR:", error);

    throw new Error("Failed to generate Cloudinary signature");
  }

  const { signature } = await signatureResponse.json();

  if (!signature) {
    throw new Error("Cloudinary signature is missing");
  }

  // Подготавливаем фотографию
  const formData = new FormData();

  formData.append("file", file);
  formData.append("api_key", API_KEY);
  formData.append("timestamp", String(timestamp));
  formData.append("signature", signature);
  formData.append("upload_preset", UPLOAD_PRESET);

  // Загружаем напрямую в Cloudinary
  const response = await fetch(
    `https://api.cloudinary.com/v1_1/${CLOUD_NAME}/image/upload`,
    {
      method: "POST",
      body: formData,
    }
  );

  const result: CloudinaryResponse = await response.json();

  if (!response.ok || !result.secure_url) {
    console.error("UPLOAD ERROR:", result);

    throw new Error(
      result.error?.message || "Failed to upload photo"
    );
  }

  return result.secure_url;
}

export async function uploadPhotos(
  files: File[]
): Promise<string[]> {
  if (!files.length) return [];

  if (files.length > 5) {
    throw new Error("Maximum 5 photos allowed");
  }

  try {
    console.log("Uploading photos:", files.length);

    const urls = await Promise.all(
      files.map((file) => uploadPhoto(file))
    );

    console.log("Successfully uploaded:", urls.length);

    return urls;
  } catch (error) {
    console.error("UPLOAD PHOTOS ERROR:", error);

    throw error;
  }
}