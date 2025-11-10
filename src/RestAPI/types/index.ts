export enum RequestSource {
  fullAccess = 'full-access',
  readOnly = 'read-only',
}

export type ApiResponse<T> = {
  result?: T;
  message?: string;
}

export interface HistoryDbInterface {
  id: number
  user_id: number
  action: string
  amount: string
  ts: Date
}
