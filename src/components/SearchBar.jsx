import { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [ip, setIp] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(ip);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="flex justify-center gap-2"
    >
      <input
        type="text"
        placeholder="Search for IP address"
        value={ip}
        onChange={(e) => setIp(e.target.value)}
        className="w-72 px-4 py-2 rounded-lg text-black outline-none"
      />

      <button
        className="bg-black px-5 py-2 rounded-lg hover:bg-gray-800 transition"
      >
        Search
      </button>
    </form>
  );
};

export default SearchBar;
