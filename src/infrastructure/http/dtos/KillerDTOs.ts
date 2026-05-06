export interface KillerListItemDTO {
  id: string;
  number: number;
  name: string;
  displayName: string;
  power: string;
  portraitUrl: string;
  tier: string;
  difficulty: string;
  tags: string[];
  height: string;
  speed: number;
  terrorRadius: number;
}

export interface KillerDetailDTO extends KillerListItemDTO {
  displayName: string;
  realName: string;
  dlc: string;
  lore: string;       // locale-resolved
  strategy: string[]; // locale-resolved
}
