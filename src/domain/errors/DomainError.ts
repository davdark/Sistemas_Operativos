export class DomainError extends Error {
  constructor(public message: string, public statusCode: number = 400) {
    super(message);
    this.name = 'DomainError';
  }
}

export class KillerNotFoundError extends DomainError {
  constructor(id: string) {
    super(`Killer with ID ${id} not found`, 404);
    this.name = 'KillerNotFoundError';
  }
}
