interface TypeBadgeProps {
  type: string;
}

const typeColors: Record<string, string> = {
  normal: 'bg-gray-400',
  fire: 'bg-red-500',
  water: 'bg-blue-500',
  electric: 'bg-yellow-400',
  grass: 'bg-green-500',
  ice: 'bg-blue-200',
  fighting: 'bg-red-700',
  poison: 'bg-purple-500',
  ground: 'bg-yellow-600',
  flying: 'bg-blue-300',
  psychic: 'bg-pink-500',
  bug: 'bg-green-600',
  rock: 'bg-gray-600',
  ghost: 'bg-purple-700',
  dragon: 'bg-indigo-600',
  dark: 'bg-gray-800',
  steel: 'bg-gray-400',
  fairy: 'bg-pink-300',
};

export function TypeBadge({ type }: TypeBadgeProps) {
  const bgColor = typeColors[type] || 'bg-gray-400';

  return (
    <span className={`${bgColor} text-white px-4 py-2 rounded-full text-sm font-semibold capitalize`}>
      {type}
    </span>
  );
}
