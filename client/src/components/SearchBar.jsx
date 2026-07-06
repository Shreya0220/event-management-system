function SearchBar() {
  return (
    <div className="flex justify-center mt-8">
      <input
        type="text"
        placeholder="Search Events..."
        className="w-96 p-3 border rounded-l-lg"
      />

      <button className="bg-blue-700 text-white px-6 rounded-r-lg">
        Search
      </button>
    </div>
  );
}

export default SearchBar;