import { useState } from "react";
import axios from "axios";
import MapView from "./components/MapView.jsx";
// import arrowIcon from "./assets/icon-arrow.svg";


const API_KEY = import.meta.env.VITE_IPIFY_API_KEY;

function App() {
  const [ip, setIp] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isValidIP = (value) => {
    const ipv4 =/^(25[0-5]|2[0-4]\d|[01]?\d?\d)(\.(25[0-5]|2[0-4]\d|[01]?\d?\d)){3}$/;
      
    return ipv4.test(value);
  };

  const fetchIP = async () => {
    setError("");

    if (!ip.trim()) {
      return setError("Please enter an IP address.");
    }

    if (!isValidIP(ip)) {
      return setError("Please enter a valid IP address.");
    }

    try {
      setLoading(true);

      const url = `https://geo.ipify.org/api/v2/country,city?apiKey=${API_KEY}&ipAddress=${ip}`;
      const res = await axios.get(url);

      setData(res.data);
    } catch {
      setError("Request failed. Check IP address and try again");
    } finally {
      setLoading(false);
    }
  };

  return (
  <div className="min-h-screen bg-zinc-100">
    {/* HERO */}
    <div className="relative h-[300px] md:h-[320px] bg-[url('/images/pattern-bg-mobile.png')] md:bg-[url('/images/pattern-bg-desktop.png')] bg-cover bg-center">
      <div className="absolute inset-0 flex flex-col items-center pt-8 px-4 text-white">
        <h1 className="text-2xl md:text-3xl font-bold mb-6 tracking-wide">
          IP ADDRESS TRACKER
        </h1>

        {/* SEARCH BAR */}
        <div className="flex w-full max-w-xl overflow-hidden bg-white rounded-xl shadow-lg">
          <input
            className="flex-1 px-4 py-3 text-black outline-none text-sm md:text-base"
            placeholder="Search for any IP address"
            value={ip}
            onChange={(e) => setIp(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && fetchIP()}
          />
          <button
            onClick={fetchIP}
            disabled={loading}
            className="bg-black px-5 grid place-items-center hover:bg-zinc-800 transition disabled:opacity-60"
          >
            {loading ? (
              <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            ) : (
              <img src="images/icon-arrow.svg" alt="search" />
            )}
          </button>
        </div>

        {/* ERROR */}
        {error && (
          <p className="mt-3 text-sm text-red-300 bg-black/30 px-4 py-2 rounded-lg">
            {error}
          </p>
        )}
      </div>
    </div>

    {/* INFO CARD */}
    {data && (
      <div className="relative z-20 -mt-16 px-4">
        <div className="bg-white max-w-5xl mx-auto rounded-2xl shadow-xl p-6 grid gap-3 md:grid-cols-4 text-center md:text-left">
          <Info title="IP ADDRESS" value={data.ip} />
          <Info title="LOCATION" value={`${data.location.city}, ${data.location.country}`} />
          <Info title="TIMEZONE" value={`UTC ${data.location.timezone}`} />
          <Info title="ISP" value={data.isp} />
        </div>
      </div>
    )}

    {/* MAP */}
    {data && (
      <div className="relative -mt-16 z-0 h-[350px] md:h-[600px]">
        <MapView lat={data.location.lat} lng={data.location.lng} />
      </div>
    )}
  </div>
);

}

export default App;

function Info({ title, value }) {
  return (
    <div className="space-y-2 md:border-r last:border-none md:pr-6">
      <p className="text-xs tracking-widest text-gray-400 font-semibold">
        {title}
      </p>
      <p className="font-bold text-lg text-zinc-900 break-words">
        {value}
      </p>
    </div>
  );
}

