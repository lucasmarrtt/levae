export type ProviderMode = 'mock' | 'server';

export const config = {
  apiUrl: (process.env.EXPO_PUBLIC_API_URL ?? '').replace(/\/+$/, ''),
  maps: (process.env.EXPO_PUBLIC_MAPS_PROVIDER || 'mock') as 'mock' | 'google',
  payments: (process.env.EXPO_PUBLIC_PAYMENTS_PROVIDER || 'mock') as 'mock' | 'stripe',
  auth: (process.env.EXPO_PUBLIC_AUTH_PROVIDER || 'mock') as 'mock' | 'server' | 'firebase',
  assistant: (process.env.EXPO_PUBLIC_ASSISTANT || 'auto') as 'auto' | 'offline',

  stripePublishableKey: process.env.EXPO_PUBLIC_STRIPE_PUBLISHABLE_KEY ?? '',
  stripeMerchantId: process.env.EXPO_PUBLIC_STRIPE_MERCHANT_ID ?? '',
  googleMapsApiKey: process.env.EXPO_PUBLIC_GOOGLE_MAPS_API_KEY ?? '',
} as const;

export const useServer = () => !!config.apiUrl;