
import React from 'react';

interface SearchBarProps {
  onSearch: (term: string) => void;
  onSeasonFilter: (season: string) => void;
}

const SearchIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
    </svg>
);

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch, onSeasonFilter }) => {
  return (
    <div className="bg-white/80 backdrop-blur-sm p-4 rounded-lg shadow-md my-6 container mx-auto sticky top-4 z-10">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-grow">
          <span className="absolute inset-y-0 left-0 flex items-center pl-3">
            <SearchIcon />
          </span>
          <input
            type="text"
            placeholder="Search by bird, location, or habitat..."
            onChange={(e) => onSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-brand-light-green transition-shadow"
          />
        </div>
        <select
          onChange={(e) => onSeasonFilter(e.target.value)}
          className="w-full sm:w-48 py-2 px-3 border border-gray-300 rounded-md bg-white focus:outline-none focus:ring-2 focus:ring-brand-light-green transition-shadow"
        >
          <option value="">All Seasons</option>
          <option value="Spring">Spring</option>
          <option value="Summer">Summer</option>
          <option value="Autumn">Autumn</option>
          <option value="Winter">Winter</option>
          <option value="Year-round">Year-round</option>
        </select>
      </div>
    </div>
  );
};
