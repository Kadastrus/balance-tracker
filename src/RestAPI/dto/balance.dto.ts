export class BalanceDto {
  userId: number
  balance: number

  constructor(props: BalanceDto) {
    this.userId = props.userId;
    this.balance = props.balance;
  }
}
