import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";

// Credentials provided for this specific implementation
const ACCESS_KEY_ID = "ff0e889b1bd2f696c92d8e1d78c0b249";
const SECRET_ACCESS_KEY = "f752d5c1213bb1e132113f04b29e2636d71287ef3ce291543fadd4591daee442";
const ACCOUNT_ID = "644ec61f28b99b2782adaf878327f3e6";
const BUCKET_NAME = "kenko-newsletter";

// The S3 API Endpoint for uploading
const ENDPOINT = `https://${ACCOUNT_ID}.r2.cloudflarestorage.com`;

// Public Access URL - Your actual Cloudflare R2 public bucket URL
const PUBLIC_URL_BASE = `https://pub-4b9922b9506a40519da1997acb0c1427.r2.dev`;

export const uploadToR2 = async (file: File, path: string = 'images'): Promise<string> => {
  const client = new S3Client({
    region: "auto",
    endpoint: ENDPOINT,
    credentials: {
      accessKeyId: ACCESS_KEY_ID,
      secretAccessKey: SECRET_ACCESS_KEY,
    },
    forcePathStyle: true,
  });

  // Sanitize filename
  const cleanName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
  const filename = `${path}/${Date.now()}-${cleanName}`;

  const command = new PutObjectCommand({
    Bucket: BUCKET_NAME,
    Key: filename,
    Body: file,
    ContentType: file.type,
  });

  try {
    await client.send(command);
    // Return the public URL that can be embedded in HTML
    const publicUrl = `${PUBLIC_URL_BASE}/${filename}`;
    console.log('Uploaded to R2 successfully. Public URL:', publicUrl);
    return publicUrl;
  } catch (error) {
    console.error("R2 Upload failed.", error);
    // We strictly throw the error now, no local fallback.
    throw new Error(
      `Failed to upload image to R2: ${error instanceof Error ? error.message : 'Unknown error'}. ` +
      `Check your CORS settings in Cloudflare Dashboard.`
    );
  }
};