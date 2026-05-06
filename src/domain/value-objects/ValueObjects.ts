import { DomainError } from '../errors/DomainError';

export type Locale = 'en' | 'es';

export class KillerId {
  constructor(public readonly value: string) {
    if (!value) throw new DomainError('KillerId cannot be empty');
  }
}

export class KillerName {
  constructor(public readonly value: string) {
    if (!value || value.length > 60) throw new DomainError('KillerName must be 1-60 chars');
  }
}

export class MovementSpeed {
  constructor(public readonly value: number) {
    if (value < 3.8 || value > 5.0) {
      throw new DomainError(`MovementSpeed ${value} is out of range [3.8, 5.0]`);
    }
  }
}

export class TerrorRadius {
  constructor(public readonly value: number) {
    if (value < 0 || value > 72) {
      throw new DomainError(`TerrorRadius ${value} is out of range [0, 72]`);
    }
  }
}
