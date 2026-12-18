import { v2 as cloudinary } from 'cloudinary';
import { NextResponse } from 'next/server';

export async function POST(request:any) {
  try {
    const { paramsToSign } = await request.json();

    const allowedKeys = ['timestamp', 'upload_preset', 'source'];

    if (
      !paramsToSign ||
      Object.keys(paramsToSign).some(
        key => !allowedKeys.includes(key)
      ) ||
      paramsToSign.upload_preset !== 'handyman' ||
      !Number.isInteger(Number(paramsToSign.timestamp)) ||
      Math.abs(Date.now() / 1000 - Number(paramsToSign.timestamp)) > 300 ||
      (paramsToSign.source !== undefined &&
        paramsToSign.source !== 'uw')
    ) {
      return NextResponse.json(
        { error: 'Invalid upload parameters' },
        { status: 400 }
      );
    }

    const apiSecret = process.env.CLOUDINARY_API_SECRET;

if (!apiSecret) {
  return NextResponse.json(
    { error: 'Cloudinary API secret is missing' },
    { status: 500 }
  );
}

const signature = cloudinary.utils.api_sign_request(
  paramsToSign,
  apiSecret
);

    return NextResponse.json({ signature });

  } catch (error) {
    return NextResponse.json(
      { error: 'Signature generation failed' },
      { status: 500 }
    );
  }
}