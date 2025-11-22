import axios from 'axios';
import type { Pokemon, PokemonListItem, SpeciesData, EvolutionChain, Evolution, ChainLink } from '../types/pokemon';

const API_BASE = 'https://pokeapi.co/api/v2';

const api = axios.create({
  baseURL: API_BASE,
});

export const pokemonService = {
  async getPokemonList(limit: number = 1000): Promise<PokemonListItem[]> {
    const response = await api.get(`/pokemon?limit=${limit}&offset=0`);
    return response.data.results;
  },

  async getPokemonDetail(nameOrId: string | number): Promise<Pokemon> {
    const response = await api.get(`/pokemon/${nameOrId}`);
    return response.data;
  },

  async getPokemonSpecies(nameOrId: string | number): Promise<SpeciesData> {
    const response = await api.get(`/pokemon-species/${nameOrId}`);
    return response.data;
  },

  async getEvolutionChain(url: string): Promise<EvolutionChain> {
    const response = await axios.get(url);
    return response.data;
  },

  extractEvolutions(chain: ChainLink): Evolution[] {
    const evolutions: Evolution[] = [];

    const processChain = (link: ChainLink) => {
      if (link.evolves_to.length > 0) {
        link.evolves_to.forEach((nextLink) => {
          const pokemonId = parseInt(nextLink.species.url.split('/').filter(Boolean).pop() || '0');
          evolutions.push({
            id: pokemonId,
            name: nextLink.species.name,
          });
          processChain(nextLink);
        });
      }
    };

    processChain(chain);
    return evolutions;
  },
};
