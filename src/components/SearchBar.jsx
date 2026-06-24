function SearchBar({ search, setSearch }) {
  return (
    <input
      type="text"
      placeholder="Search Movies..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      style={{
        width: "300px",
        height: "40px",
        padding: "10px",
        borderRadius: "5px",
        border: "1px solid gray",
        boxSizing: "border-box"
      }}
    />
  );
}

export default SearchBar;