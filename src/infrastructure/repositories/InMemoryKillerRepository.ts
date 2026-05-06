import { Killer } from '../../domain/entities/Killer';
import { IKillerRepository, PaginationOpts } from '../../application/ports/IKillerRepository';
import { Result, success, failure } from '../../domain/utils/Result';
import { KillerId, KillerName, MovementSpeed, TerrorRadius, Locale } from '../../domain/value-objects/ValueObjects';
import { KillerNotFoundError, DomainError } from '../../domain/errors/DomainError';
import { FALLBACK_KILLERS } from '../../frontend/data/fallbackKillers';

export class InMemoryKillerRepository implements IKillerRepository {
  private killers: Killer[] = [];

  constructor() {
    this.killers = FALLBACK_KILLERS.map(props => {
      try {
        return new Killer({
          id: new KillerId(props.id),
          number: props.number,
          name: new KillerName(props.name),
          realName: props.realName,
          localName: props.localName,
          dlc: props.dlc,
          power: props.power,
          speed: new MovementSpeed(props.speed),
          terrorRadius: new TerrorRadius(props.terrorRadius),
          height: props.height as any,
          difficulty: props.difficulty as any,
          lore: props.lore,
          strategy: props.strategy,
          tier: props.tier as any,
          tags: props.tags as any,
          portraitUrl: props.portraitUrl,
          prestige: 0
        });
      } catch (e) {
        console.error(`Failed to initialize killer ${props.id}:`, e);
        return null as any;
      }
    }).filter(k => k !== null);
  }

  public async findAll(locale: Locale, opts?: PaginationOpts): Promise<Result<Killer[], DomainError>> {
    return success(this.killers);
  }

  public async findById(id: KillerId, locale: Locale): Promise<Result<Killer, DomainError>> {
    const k = this.killers.find(k => k.id === id.value);
    if (!k) return failure(new KillerNotFoundError(id.value));
    return success(k);
  }

  public async search(query: string, locale: Locale): Promise<Result<Killer[], DomainError>> {
    const q = query.toLowerCase();
    return success(this.killers.filter(k => 
      k.name.toLowerCase().includes(q) || 
      k.realName.toLowerCase().includes(q)
    ));
  }
}
