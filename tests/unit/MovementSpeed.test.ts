import { describe, it, expect } from 'vitest';
import { MovementSpeed } from '../../src/domain/value-objects/ValueObjects';
import { DomainError } from '../../src/domain/errors/DomainError';

describe('MovementSpeed Value Object', () => {
  it('creates successfully with valid speed 4.6', () => {
    const speed = new MovementSpeed(4.6);
    expect(speed.value).toBe(4.6);
  });

  it('throws DomainError when speed is too low (3.7)', () => {
    expect(() => new MovementSpeed(3.7)).toThrowError(DomainError);
    expect(() => new MovementSpeed(3.7)).toThrowError(/out of range/);
  });

  it('throws DomainError when speed is too high (5.1)', () => {
    expect(() => new MovementSpeed(5.1)).toThrowError(DomainError);
    expect(() => new MovementSpeed(5.1)).toThrowError(/out of range/);
  });
});
