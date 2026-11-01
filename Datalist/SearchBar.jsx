export default function SearchBar({ query, onQueryChange }) {
  return (
    <form
      className="search-bar-container"
      role="search"
      onSubmit={(e) => e.preventDefault()}
    >
      <input
        type="search"
        aria-label="Search buildings"
        placeholder="Search for building..."
        value={query}
        onChange={(e) => onQueryChange(e.target.value)}
      />
    </form>
  );
}