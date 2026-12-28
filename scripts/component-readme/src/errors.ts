export class ReadmeError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ReadmeError';
  }
}
