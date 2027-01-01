import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { createRemoteJWKSet, jwtVerify } from 'jose';
import type { Request } from 'express';

const JWKS_URL = new URL(process.env.BETTER_AUTH_JWKS_URL ?? 'http://axis-frontend-dev:3000/api/auth/jwks');
const JWKS = createRemoteJWKSet(JWKS_URL);

@Injectable()
export class AuthGuard implements CanActivate {
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const authHeader = request.headers.authorization;

    if (!authHeader?.startsWith('Bearer ')) throw new UnauthorizedException('Token missing.');

    const token = authHeader.slice(7);

    try {
      const { payload } = await jwtVerify(token, JWKS);
      if (!payload.sub) throw new UnauthorizedException('Invalid token.');
      (request as Request & { userId?: string }).userId = payload.sub;
      return true;
    } catch {
      throw new UnauthorizedException('Invalid or expired token.');
    }
  }
}
