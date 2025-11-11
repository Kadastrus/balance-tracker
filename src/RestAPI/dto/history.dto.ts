import { HistoryDbInterface } from '../types'

export class HistoryDto {
  id: number
  userId: number
  action: string
  amount: number
  ts: Date

  constructor(props: HistoryDbInterface) {
    this.id = props.id;
    this.userId = props.user_id;
    this.action = props.action;
    this.amount = Number(props.amount);
    this.ts = props.ts;
  }
}
