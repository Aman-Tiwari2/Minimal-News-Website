import { FaSearch } from "react-icons/fa";

export default function SearchBar() {
  return (
    <div className="relative w-full max-w-xs md:w-60">
      <label htmlFor="site-search" className="sr-only">Search news</label>
      <input
        id="site-search"
        type="text"
        placeholder="Search news..."
        className="w-full pl-3 pr-10 py-2 border border-gray-300 rounded-full focus:ring-2 focus:ring-[#B10000] focus:outline-none text-sm md:text-base"
        aria-label="Search news"
      />
      <FaSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none" />
    </div>
  );
}
