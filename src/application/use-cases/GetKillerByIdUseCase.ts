import { IKillerRepository } from '../ports/IKillerRepository';
import { KillerId, Locale } from '../../domain/value-objects/ValueObjects';
import { Result, success, failure } from '../../domain/utils/Result';
import { KillerDetailDTO } from '../../infrastructure/http/dtos/KillerDTOs';

export class GetKillerByIdUseCase {
  constructor(private readonly repository: IKillerRepository) {}

  async execute(id: string, locale: Locale): Promise<Result<KillerDetailDTO, Error>> {
    const killerId = new KillerId(id);
    const result = await this.repository.findById(killerId, locale);

    if (!result.isSuccess) return failure(result.error);
    return success(result.value.toDto(locale));
  }
}
