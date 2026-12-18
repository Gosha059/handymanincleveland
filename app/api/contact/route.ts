import { sendTelegramMessage } from '../../../lib/telegram-validator';
import { NextResponse } from 'next/server';
import { z } from 'zod';

const schema = z.object({
  name: z.string().trim().min(2).max(100),

  phone: z.string().trim().min(10).max(30),

  zipCode: z.string().trim().regex(/^\d{5}$/),

  job: z.string().trim().max(2000),

  photos: z.array(
    z.string().url().max(400)
      .startsWith('https://res.cloudinary.com/')
  ).max(5).default([]),
});
export async function POST(request:any) {
  try {
    const body = await request.json();
    console.log('Received fields:', Object.keys(body));

    const validation = schema.safeParse(body);
    if (!validation.success) {
  console.log('ZOD ERROR:', validation.error.issues);

  return NextResponse.json(
    { error: validation.error.issues },
    { status: 400 }
  );
}

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid form data' },
        { status: 400 }
      );
    }

    const {
      name,
      phone,
      zipCode,
      job,
      photos,
    } = validation.data;

    const text = `
🔔 NEW SERVICE REQUEST

👤 Name: ${name}
📞 Phone: ${phone}

🛠 Description:

${job}

📍 Zip Code: ${zipCode}

📷 Photos: ${photos.length}

${photos.join('\n\n')}

🟠 Status: Pending
    `;

    await sendTelegramMessage(text);

    return NextResponse.json({
      success: true,
    });

  } catch (error) {
    console.error('Telegram notification failed');

    return NextResponse.json(
      { error: 'Failed to send request' },
      { status: 500 }
    );
  }
}