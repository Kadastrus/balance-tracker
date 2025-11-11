export class WithdrawBodyDto {
  userId: number
  amount: number

  constructor(props: WithdrawBodyDto) {
    if (!Number.isInteger(props.userId) || Number(props.userId) <= 0) {
      throw new Error('userId must be a positive integer');
    }
    if (!Number.isInteger(props.amount) || Number(props.amount) <= 0) {
      throw new Error('amount must be a positive integer');
    }

    this.userId = props.userId;
    this.amount = props.amount;
  }
}
