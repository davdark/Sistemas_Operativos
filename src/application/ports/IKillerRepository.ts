import { Result } from '../../domain/utils/Result';
import { Killer } from '../../domain/entities/Killer';
import { KillerId } from '../../domain/value-objects/ValueObjects';
import { DomainError } from '../../domain/errors/DomainError';

export interface PaginationOpts {
  limit?: number;
  offset?: number;
}

export interface IKillerRepository {
  findAll(locale: string, opts?: PaginationOpts): Promise<Result<Killer[], DomainError>>;
  findById(id: KillerId, locale: string): Promise<Result<Killer, DomainError>>;
  search(query: string, locale: string): Promise<Result<Killer[], DomainError>>;
}
