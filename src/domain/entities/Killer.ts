import { KillerId, KillerName, MovementSpeed, TerrorRadius, Locale } from '../value-objects/ValueObjects';

export type Tier = 'S' | 'A' | 'B' | 'C' | 'D';
export type KillerTag = 'Stealth' | 'Mobility' | 'Ranged' | 'AoE' | 'Tracking' | 'MapControl';
export type Height = 'Short' | 'Medium' | 'Tall';
export type Difficulty = 'Easy' | 'Intermediate' | 'Hard';

export interface LocalizedText { en: string; es: string; }
export interface LocalizedStrategy { en: string[]; es: string[]; }

export interface KillerProps {
  id: KillerId;
  number: number;
  name: KillerName;
  realName: string;
  localName: { en: string; es: string; };
  dlc: string;
  power: string;
  speed: MovementSpeed;
  terrorRadius: TerrorRadius;
  height: Height;
  difficulty: Difficulty;
  lore: LocalizedText;
  strategy: LocalizedStrategy;
  tier: Tier;
  tags: KillerTag[];
  portraitUrl: string;
  prestige: number;
}

const HEIGHT_ES: Record<string, string> = {
  Tall:   'Alto',
  Medium: 'Medio',
  Short:  'Bajo',
};

export class Killer {
  constructor(private readonly props: KillerProps) {}

  get id(): string { return this.props.id.value; }
  get number(): number { return this.props.number; }
  get name(): string { return this.props.name.value; }
  get realName(): string { return this.props.realName; }
  get dlc(): string { return this.props.dlc; }
  get power(): string { return this.props.power; }
  get speed(): number { return this.props.speed.value; }
  get terrorRadius(): number { return this.props.terrorRadius.value; }
  get height(): Height { return this.props.height; }
  get difficulty(): Difficulty { return this.props.difficulty; }
  get tier(): Tier { return this.props.tier; }
  get tags(): KillerTag[] { return [...this.props.tags]; }
  get prestige(): number { return this.props.prestige; }
  get portraitUrl(): string { return this.props.portraitUrl; }

  public getLore(locale: Locale): string { return this.props.lore[locale]; }
  public getStrategy(locale: Locale): string[] { return [...this.props.strategy[locale]]; }

  public toDto(locale: Locale) {
    return {
      id: this.id,
      number: this.number,
      name: this.name,
      displayName: locale === 'es' ? this.props.localName.es : this.props.localName.en,
      realName: this.realName,
      dlc: this.dlc,
      power: this.power,
      speed: this.speed,
      terrorRadius: this.terrorRadius,
      height: locale === 'es' ? (HEIGHT_ES[this.height] ?? this.height) : this.height,
      difficulty: this.difficulty,
      tier: this.tier,
      tags: this.tags,
      portraitUrl: this.portraitUrl,
      prestige: this.prestige,
      lore: this.getLore(locale),
      strategy: this.getStrategy(locale)
    };
  }
}
