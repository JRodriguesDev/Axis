import { betterAuth } from 'better-auth';
import { nextCookies } from 'better-auth/next-js';
import { prismaAdapter } from 'better-auth/adapters/prisma';
import { prisma } from '@/lib/prisma/prisma';
import { jwt, twoFactor } from 'better-auth/plugins';

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  plugins: [
    nextCookies(),
    jwt({
      schema: {
        jwks: {
          modelName: 'authJwks',
        },
      },
    }),
    twoFactor({ twoFactorTable: 'authTwoFactor' }),
  ],
  database: prismaAdapter(prisma, { provider: 'postgresql' }),
  socialProviders: {
    google: {
      prompt: 'select_account',
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    },
  },
  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
  },
  advanced: {
    database: {
      generateId: 'uuid',
    },
  },
  user: {
    modelName: 'authUser',
  },
  session: {
    modelName: 'authSession',
  },
  account: {
    modelName: 'authAccount',
    accountLinking: {
      enabled: true,
      trustedProviders: ['google'],
      allowDifferentEmails: false,
      disableImplicitLinking: false,
      allowUnlinkingAll: false,
      updateUserInfoOnLink: true,
    },
  },
  verification: {
    modelName: 'authVerification',
  },
  onAPIError: {
    errorURL: '/error',
  },
});
