import { IoSearch } from "react-icons/io5";

export default function SearchBar({ search, setSearch }) {
  return (
    <div className="mb-8">
      <div className="relative">
        <IoSearch
          className="absolute left-4 top-1/2 -translate-y-1/2 text-[#A1A1AA]"
          size={20}
        />

        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by title or ISBN..."
          className="
            w-full
            bg-[#111318]
            border
            border-[#2B2B2B]
            h-[65px]
            pl-12
            pr-4
            text-white
            outline-none
            placeholder:text-[#6B7280]
            focus:border-[#FACC15]
          "
        />
      </div>
    </div>
  );
}
