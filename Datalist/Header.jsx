import SearchBar from './SearchBar';

export default function Header({ query, onQueryChange }) {
    return (
        <header className="datalist-header">

            <h1>Historical Buildings Search</h1>


            <SearchBar
                query={query}
                onQueryChange={onQueryChange}
            />

            <a href="favorites.html" className="">
                <h2><u>Saved Buildings</u></h2>
            </a>
        </header>
    );
}