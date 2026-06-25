import {
  Search,
} from "lucide-react";

const SearchBar = () => {
  return (
    <div
      className="
        relative
        w-full
      "
    >
      <Search
        size={18}
        className="
          absolute
          left-4
          top-1/2
          -translate-y-1/2
        "
        color="var(--muted)"
      />

      <input
        type="text"
        placeholder="Search company, role..."
        className="
          w-full
          pl-12
          pr-4
          py-4
          rounded-3xl
          outline-none
          text-sm
          transition-all
        "
        style={{
          backgroundColor:
            "var(--card)",
          color:
            "var(--text)",
          border:
            "1px solid var(--border)",
        }}
      />
    </div>
  );
};

export default SearchBar;