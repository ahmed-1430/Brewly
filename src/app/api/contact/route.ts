import { NextResponse } from 'next/server';
import { validateContact } from '@/lib/contact';
import { readContactJson } from '@/lib/contact-request';

export async function POST(request: Request) {
  const origin = request.headers.get('origin');
  if (!origin || origin !== new URL(request.url).origin) {
    return NextResponse.json({ message: 'This request could not be accepted.' }, { status: 403 });
  }
  const body = await readContactJson(request);
  if (body.status) {
    return NextResponse.json({ message: body.status === 413 ? 'Your message is too long.' : 'Please submit a valid message.' }, { status: body.status });
  }
  const validation = validateContact(body.data);
  if (!validation.data) return NextResponse.json({ message: validation.error }, { status: 400 });
  const key = process.env.RESEND_API_KEY;
  const from = process.env.CONTACT_FROM;
  const to = process.env.CONTACT_TO;
  if (!key || !from || !to) {
    return NextResponse.json({ message: 'Message delivery is not configured. Your message has not been sent.' }, { status: 503 });
  }
  const { name, email, subject, message } = validation.data;
  try {
    const result = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from, to: [to], reply_to: email, subject: `Brewly enquiry: ${subject}`, text: `From: ${name}\nEmail: ${email}\n\n${message}` }),
      signal: AbortSignal.timeout(10000),
    });
    if (!result.ok) return NextResponse.json({ message: 'Delivery is temporarily unavailable. Please try again later.' }, { status: 502 });
    return NextResponse.json({ message: 'Message sent.' });
  } catch {
    return NextResponse.json({ message: 'Delivery could not be confirmed. Please wait before trying again.' }, { status: 502 });
  }
}
