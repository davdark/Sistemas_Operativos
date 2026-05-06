import { Request, Response } from 'express';
import { InMemoryKillerRepository } from '../repositories/InMemoryKillerRepository';
import { Locale, KillerId } from '../../../domain/value-objects/ValueObjects';

export class KillerController {
  constructor(private readonly repository: InMemoryKillerRepository) {}

  private extractLocale(req: Request): Locale {
    const locale = req.query.locale as string;
    return locale === 'es' ? 'es' : 'en';
  }

  public async getRoster(req: Request, res: Response) {
    const locale = this.extractLocale(req);
    const result = await this.repository.findAll(locale);
    
    if (result.isSuccess) {
      res.json({ data: result.value.map(k => k.toDto(locale)) });
    } else {
      res.status(500).json({ error: result.error.message });
    }
  }

  public async getKillerById(req: Request, res: Response) {
    const locale = this.extractLocale(req);
    const id = req.params.id;
    const result = await this.repository.findById(new KillerId(id), locale);
    
    if (result.isSuccess) {
      res.json(result.value.toDto(locale));
    } else {
      res.status(404).json({ error: result.error.message });
    }
  }

  public async getKillerStrategy(req: Request, res: Response) {
    const locale = this.extractLocale(req);
    const id = req.params.id;
    const result = await this.repository.findById(new KillerId(id), locale);
    
    if (result.isSuccess) {
      res.json(result.value.toDto(locale).strategy);
    } else {
      res.status(404).json({ error: result.error.message });
    }
  }

  public async searchKillers(req: Request, res: Response) {
    const locale = this.extractLocale(req);
    const query = req.query.q as string || '';
    const result = await this.repository.search(query, locale);
    
    if (result.isSuccess) {
      res.json({ data: result.value.map(k => k.toDto(locale)) });
    } else {
      res.status(500).json({ error: result.error.message });
    }
  }
}
