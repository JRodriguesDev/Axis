import { createAuthClient } from 'better-auth/react';
import { jwtClient, twoFactorClient } from 'better-auth/client/plugins';

export const authClient = createAuthClient({
  baseURL: 'http://localhost:3000',
  plugins: [jwtClient(), twoFactorClient()],
});
