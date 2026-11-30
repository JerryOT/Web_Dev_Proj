import { Search } from 'lucide-react';

export default function SearchBar({ query, onQueryChange }) {
  return (
    <form
      className="search-bar-container"
      role="search"
      onSubmit={(e) => e.preventDefault()}
    >
      <Search size={18} aria-hidden="true" />
      <input
        type="search"
        aria-label="Search buildings"
        placeholder="Search historic architecture"
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
      />
      <button className="search-submit" type="submit">Search</button>
    </form>
  );
}