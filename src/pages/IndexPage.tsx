import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { PokemonCard } from '../components/PokemonCard';
import { pokemonService } from '../services/pokemonService';
import type { Pokemon, PokemonListItem } from '../types/pokemon';

export function IndexPage() {
  const { t } = useTranslation();
  const [pokemonList, setPokemonList] = useState<Pokemon[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPokemon = async () => {
      try {
        setLoading(true);
        const list = await pokemonService.getPokemonList();
        
        const pokemonDetails = await Promise.all(
          list.slice(0, 151).map((item: PokemonListItem) =>
            pokemonService.getPokemonDetail(item.name)
          )
        );

        const sorted = pokemonDetails.sort((a, b) => a.name.localeCompare(b.name));
        setPokemonList(sorted);
      } catch (err) {
        setError('Failed to load Pokémon');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemon();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl font-semibold">{t('pokedex.loading')}</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl font-semibold text-red-600">{t('pokedex.error')}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4 sm:py-12 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-2">{t('pokedex.title')}</h1>
          <p className="text-gray-600 text-sm sm:text-base">{t('pokedex.subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {pokemonList.map((pokemon) => (
            <PokemonCard
              key={pokemon.id}
              id={pokemon.id}
              name={pokemon.name}
              image={pokemon.sprites.front_default}
              types={pokemon.types.map((t) => t.type.name)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
