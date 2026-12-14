function required(name: string, value: string | undefined) {
  if (!value) throw new Error(`Falta ${name} en .env`);
  return value;
}

export const env = {
  clerkPublishableKey: required('EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY', process.env.EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY),
  apiUrl: process.env.EXPO_PUBLIC_API_URL ?? 'https://telmoney-bot.onrender.com',
  whatsappNumber: process.env.EXPO_PUBLIC_WHATSAPP_NUMBER ?? '50378793947',
  brandfetchClientId: process.env.EXPO_PUBLIC_BRANDFETCH_CLIENT_ID || undefined,
};
