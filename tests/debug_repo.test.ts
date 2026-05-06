import { describe, it, expect } from 'vitest';
import { InMemoryKillerRepository } from '../src/infrastructure/repositories/InMemoryKillerRepository';
import { Locale } from '../src/domain/value-objects/ValueObjects';

describe('InMemoryKillerRepository Debug', () => {
  it('loads killers correctly', async () => {
    const repo = new InMemoryKillerRepository();
    const result = await repo.findAll('en' as Locale);
    
    expect(result.isSuccess).toBe(true);
    if (result.isSuccess) {
      expect(result.value.length).toBeGreaterThan(0);
      const dto = result.value[0].toDto('en' as Locale);
      console.log('DTO Sample:', dto);
    }
  });
});
