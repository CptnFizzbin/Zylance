export class MessageError extends Error {
  constructor(public readonly details: string) {
    super(details)
    this.name = "MessageError"
  }

  static throw(details: string): never {
    throw new MessageError(details)
  }
}
