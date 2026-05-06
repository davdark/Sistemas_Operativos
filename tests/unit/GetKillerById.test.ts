import { describe, it, expect, vi } from 'vitest';
import { GetKillerByIdUseCase } from '../../src/application/use-cases/GetKillerByIdUseCase';
import { IKillerRepository } from '../../src/application/ports/IKillerRepository';
import { Killer } from '../../src/domain/entities/Killer';
import { KillerId, KillerName, MovementSpeed, TerrorRadius } from '../../src/domain/value-objects/ValueObjects';
import { success, failure } from '../../src/domain/utils/Result';
import { KillerNotFoundError } from '../../src/domain/errors/DomainError';

describe('GetKillerByIdUseCase', () => {
  const mockKiller = new Killer({
    id: new KillerId('the-trapper'),
    number: 1,
    name: new KillerName('The Trapper'),
    realName: 'Evan MacMillan',
    dlc: 'Base Game',
    power: 'Bear Trap',
    speed: new MovementSpeed(4.6),
    terrorRadius: new TerrorRadius(32),
    height: 'Tall',
    difficulty: 'Easy',
    tier: 'D',
    tags: ['MapControl'],
    localName: { en: 'The Trapper', es: 'El Trampero' },
    portraitUrl: '/assets/TheTrapper/TheTrapper.png',
    prestige: 0,
    lore: { en: 'Lore EN', es: 'Lore ES' },
    strategy: { en: ['Strategy EN tip 1'], es: ['Estrategia ES tip 1'] }
  });

  it('returns English strategy array when locale is en', async () => {
    const mockRepo: IKillerRepository = {
      findById: vi.fn().mockResolvedValue(success(mockKiller)),
      findAll: vi.fn(), findByTier: vi.fn(), search: vi.fn()
    };
    const useCase = new GetKillerByIdUseCase(mockRepo);
    
    const result = await useCase.execute('the-trapper', 'en');
    
    expect(result.isSuccess).toBe(true);
    if (result.isSuccess) {
      expect(result.value.strategy).toEqual(['Strategy EN tip 1']);
    }
  });

  it('returns Spanish strategy array when locale is es', async () => {
    const mockRepo: IKillerRepository = {
      findById: vi.fn().mockResolvedValue(success(mockKiller)),
      findAll: vi.fn(), findByTier: vi.fn(), search: vi.fn()
    };
    const useCase = new GetKillerByIdUseCase(mockRepo);
    
    const result = await useCase.execute('the-trapper', 'es');
    
    expect(result.isSuccess).toBe(true);
    if (result.isSuccess) {
      expect(result.value.strategy).toEqual(['Estrategia ES tip 1']);
    }
  });

  it('returns Err(KillerNotFoundError) for unknown id', async () => {
    const error = new KillerNotFoundError('unknown-id');
    const mockRepo: IKillerRepository = {
      findById: vi.fn().mockResolvedValue(failure(error)),
      findAll: vi.fn(), findByTier: vi.fn(), search: vi.fn()
    };
    const useCase = new GetKillerByIdUseCase(mockRepo);
    
    const result = await useCase.execute('unknown-id', 'en');
    
    expect(result.isFailure).toBe(true);
    if (result.isFailure) {
      expect(result.error).toBeInstanceOf(KillerNotFoundError);
    }
  });
});
