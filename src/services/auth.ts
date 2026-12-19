export type AuthUser = {
  id: string;
  first: string;
  last: string;
  email: string | null;
  phone: string | null;
};

export type Session = {
  accessToken: string;
  user: AuthUser;
  isNew: boolean;
};

export interface AuthProvider {
  readonly codeLength: number;
  readonly voiceCodes: boolean;
  readonly social: boolean;
  readonly demoCode: string | null;

  startVerification(
    phoneDigits: string,
    channel?: 'sms' | 'call'
  ): Promise<{ expiresInSec: number }>;

  checkVerification(
    phoneDigits: string,
    code: string
  ): Promise<Session>;

  socialSignIn(
    provider: 'apple' | 'google',
    idToken?: string
  ): Promise<Session>;

  restore(): Promise<Session | null>;

  signOut(): Promise<void>;
}

export class AuthError extends Error {}

export const DEMO_OTP = '4821';

const demo = (phone: string | null): AuthUser => ({
  id: 'u_demo',
  first: 'Maya',
  last: 'Chen',
  email: 'maya.chen@mail.com',
  phone,
});

const mock: AuthProvider = {
  codeLength: 4,
  voiceCodes: true,
  social: true,
  demoCode: DEMO_OTP,

  async startVerification(phone) {
    if (!/^\d{10}$/.test(phone)) {
      throw new AuthError('US numbers only in this prototype');
    }

    return { expiresInSec: 600 };
  },

  async checkVerification(phone, code) {
    if (!/^\d{4}$/.test(code)) {
      throw new AuthError('Enter the 4-digit code');
    }

    return {
      accessToken: 'mock-token',
      user: demo(phone),
      isNew: true,
    };
  },

  async socialSignIn() {
    return {
      accessToken: 'mock-token',
      user: demo(null),
      isNew: true,
    };
  },

  restore: async () => null,

  signOut: async () => {},
};

export const auth = (): AuthProvider => mock;