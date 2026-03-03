export interface Mod {
  id: string;
  name: string;
  author: string;
  version: string;
  minecraftVersion: string;
  description: string;
  shortDescription: string;
  thumbnail: string;
  screenshots: string[];
  downloadCount: number;
  rating: number;
  category: string;
  tags: string[];
  releaseDate: string;
  lastUpdate: string;
  downloadLink: string;
  installationGuide: string;
  changelog: string;
  compatibility: string;
  authorContact: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
}

export interface MinecraftVersion {
  id: string;
  version: string;
}
