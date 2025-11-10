export class WithdrawBodyDto {
  userId: number
  amount: number

  constructor(props: WithdrawBodyDto) {
    this.userId = props.userId;
    this.amount = props.amount;
  }
}
