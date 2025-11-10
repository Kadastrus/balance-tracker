import { Injectable, NestMiddleware } from '@nestjs/common';
import { NextFunction, Request, Response } from 'express';

import { RequestSource } from '../types';

interface ExtendedRequest extends Request {
  token?: string;
  authSource?: RequestSource;
}

@Injectable()
export class AuthMiddleware implements NestMiddleware {
  use(
    req: ExtendedRequest,
    res: Response,
    next: NextFunction,
  ): void {
    const { authorization } = req?.headers ?? {};

    if (authorization?.slice(0, 7) === 'Bearer ') {
      const token = authorization.slice(7);

      switch (token) {
        case process.env.FULL_ACCESS_TOKEN:
          req.authSource = RequestSource.fullAccess;
          break;

        case process.env.READ_ONLY_TOKEN:
          req.authSource = RequestSource.readOnly;
          break;
      }

      req.token = token;
    }

    next();
  }
}
