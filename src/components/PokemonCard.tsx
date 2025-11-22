import { Link } from 'react-router-dom';

interface PokemonCardProps {
  id: number;
  name: string;
  image: string;
  types: string[];
}

export function PokemonCard({ id, name, image, types }: PokemonCardProps) {
  return (
    <Link to={`/pokemon/${id}`}>
      <div className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow cursor-pointer h-full hover:scale-105 transform duration-200">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-3 sm:p-4 rounded-t-lg flex items-center justify-center min-h-32 sm:min-h-40">
          <img
            src={image}
            alt={name}
            className="h-24 sm:h-28 lg:h-32 w-24 sm:w-28 lg:w-32 object-contain"
          />
        </div>
        <div className="p-3 sm:p-4">
          <p className="text-xs sm:text-sm text-gray-500">#{id.toString().padStart(3, '0')}</p>
          <h3 className="text-base sm:text-lg font-semibold capitalize mb-2 sm:mb-3 line-clamp-2">{name}</h3>
          <div className="flex flex-wrap gap-1 sm:gap-2">
            {types.map((type) => (
              <span
                key={type}
                className="px-2 sm:px-3 py-1 text-xs font-medium rounded-full bg-blue-100 text-blue-800 capitalize"
              >
                {type}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
