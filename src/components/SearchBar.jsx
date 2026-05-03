import './SearchBar.css';
function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="search-wrapper">
         <svg className="search-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/>
      </svg>

      <label htmlFor="search"> 
        Search Projects: </label>
        <input
          id="search"
          className="search-input"
          type="text"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search by project title..."
        />
      
      
      {searchTerm && (
        <button onClick={() => onSearchChange('')}>
          Clear
        </button>
      )}
    
    </div>
  );
}

export default SearchBar;


