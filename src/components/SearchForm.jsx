function SearchForm({ query, setQuery, onSearch, isLoading }) {
  function handleSubmit(event) {
    event.preventDefault()
    onSearch(query)
  }

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <label htmlFor="word-input" className="sr-only">
        Search for a word
      </label>
      <input
        id="word-input"
        type="text"
        value={query}
        onChange={(event) => setQuery(event.target.value)}
        placeholder="Enter a word to search for"
        autoComplete="off"
      />
      <button type="submit" disabled={isLoading}>
        {isLoading ? 'Searching...' : 'Search'}
      </button>
    </form>
  )
}

export default SearchForm
