import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { pokemonService } from '../services/pokemonService';
import { TypeBadge } from '../components/TypeBadge';
import type { Pokemon, Evolution } from '../types/pokemon';

export function DetailPage() {
  const { t } = useTranslation();
  const { id } = useParams<{ id: string }>();
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [evolutions, setEvolutions] = useState<Evolution[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchPokemon = async () => {
      if (!id) return;

      try {
        setLoading(true);
        const detail = await pokemonService.getPokemonDetail(id);
        setPokemon(detail);

        try {
          const species = await pokemonService.getPokemonSpecies(id);
          const evolutionChain = await pokemonService.getEvolutionChain(
            species.evolution_chain.url
          );
          const evo = pokemonService.extractEvolutions(evolutionChain.chain);
          setEvolutions(evo);
        } catch {
          console.log('Could not load evolutions');
        }
      } catch (err) {
        setError('Failed to load Pokémon');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchPokemon();
  }, [id]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl font-semibold">{t('pokedex.loading')}</div>
      </div>
    );
  }

  if (error || !pokemon) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-xl font-semibold text-red-600">{error || t('pokedex.notFound')}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-6 sm:py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <Link to="/" className="text-blue-600 hover:text-blue-800 mb-6 inline-block text-sm sm:text-base">
          {t('pokedex.back')}
        </Link>

        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 p-4 sm:p-8">
            <div className="flex items-center justify-center bg-gray-100 rounded-lg p-4 sm:p-8">
              <img
                src={pokemon.sprites.front_default}
                alt={pokemon.name}
                className="h-40 sm:h-48 lg:h-64 w-40 sm:w-48 lg:w-64 object-contain"
              />
            </div>

            <div>
              <div className="mb-6">
                <p className="text-xs sm:text-sm text-gray-500">{t('pokedex.number')}#{pokemon.id.toString().padStart(3, '0')}</p>
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold capitalize mb-4">{pokemon.name}</h1>
                <div className="flex flex-wrap gap-2 sm:gap-3 mb-6">
                  {pokemon.types.map((t) => (
                    <TypeBadge key={t.type.name} type={t.type.name} />
                  ))}
                </div>
              </div>

              <div className="mb-8">
                <h2 className="text-lg sm:text-xl lg:text-2xl font-bold mb-4">{t('pokedex.physicalInfo')}</h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs sm:text-sm text-gray-600">{t('pokedex.height')}</p>
                    <p className="text-base sm:text-lg font-semibold">{(pokemon.height / 10).toFixed(2)} m</p>
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm text-gray-600">{t('pokedex.weight')}</p>
                    <p className="text-base sm:text-lg font-semibold">{(pokemon.weight / 10).toFixed(2)} kg</p>
                  </div>
                </div>
              </div>

              {evolutions.length > 0 && (
                <div className="mb-8">
                  <h2 className="text-lg sm:text-xl lg:text-2xl font-bold mb-4">{t('pokedex.evolutions')}</h2>
                  <div className="space-y-2">
                    {evolutions.map((evo) => (
                      <Link
                        key={evo.id}
                        to={`/pokemon/${evo.id}`}
                        className="block p-2 sm:p-3 bg-blue-50 rounded border border-blue-200 hover:bg-blue-100 transition capitalize text-sm sm:text-base"
                      >
                        {evo.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="px-4 sm:px-8 pb-4 sm:pb-8">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-bold mb-6">{t('pokedex.statistics')}</h2>
            <div className="space-y-4">
              {pokemon.stats.map((stat) => (
                <div key={stat.stat.name}>
                  <div className="flex justify-between mb-1 text-xs sm:text-sm">
                    <span className="capitalize font-semibold">{stat.stat.name}</span>
                    <span>{stat.base_stat}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${(stat.base_stat / 150) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
