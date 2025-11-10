export enum RequestSource {
  fullAccess = 'full-access',
  readOnly = 'read-only',
}

export type ApiResponse<T> = {
  result?: T;
  message?: string;
}
