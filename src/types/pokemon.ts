export interface Pokemon {
  id: number;
  name: string;
  sprites: {
    front_default: string;
  };
  types: Type[];
  height: number;
  weight: number;
  stats: Stat[];
  evolves_to?: Evolution[];
}

export interface Type {
  slot: number;
  type: {
    name: string;
    url: string;
  };
}

export interface Stat {
  base_stat: number;
  effort: number;
  stat: {
    name: string;
    url: string;
  };
}

export interface Evolution {
  id: number;
  name: string;
}

export interface PokemonListItem {
  name: string;
  url: string;
}

export interface SpeciesData {
  evolution_chain: {
    url: string;
  };
}

export interface ChainLink {
  species: {
    name: string;
    url: string;
  };
  evolves_to: ChainLink[];
}

export interface EvolutionChain {
  chain: ChainLink;
}
