import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const AuthSource = createParamDecorator(
  (data: unknown, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest();
    return request.authSource;
  },
);
