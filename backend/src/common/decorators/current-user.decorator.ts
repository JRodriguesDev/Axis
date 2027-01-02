import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import type { Request } from 'express';

type UserRequest = Request & {
  userId: string
}

export const CurrentUser = createParamDecorator(
  (_data: unknown, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest<UserRequest>()
    return request.userId
  }
)