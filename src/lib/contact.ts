export type ContactData = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
};

export const contactSubjects = ['General enquiry', 'Menu question', 'Private occasion', 'Other'] as const;
const fields = ['name', 'email', 'subject', 'message', 'website'] as const;

export function validateContact(input: unknown): { data?: ContactData; error?: string } {
  if (!input || typeof input !== 'object' || Array.isArray(input)) {
    return { error: 'Please complete all required fields.' };
  }
  const value = input as Record<string, unknown>;
  for (const key of fields) {
    if (typeof value[key] !== 'string') return { error: 'Please complete all required fields.' };
  }
  const data = Object.fromEntries(fields.map(key => [key, (value[key] as string).trim()])) as ContactData;
  if (data.website) return { error: 'Unable to submit this message.' };
  if (data.name.length < 2 || data.name.length > 100) {
    return { error: 'Please enter a name between 2 and 100 characters.' };
  }
  if (data.email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    return { error: 'Please enter a valid email address.' };
  }
  if (!contactSubjects.some(subject => subject === data.subject)) {
    return { error: 'Please select a subject.' };
  }
  if (data.message.length < 10 || data.message.length > 3000) {
    return { error: 'Please write a message between 10 and 3,000 characters.' };
  }
  return { data };
}
