import React, { useState, useEffect } from "react";

/**
 * WeatherApp Component
 * A modern, responsive weather dashboard with real-time data fetching.
 * Features glassmorphism design, smooth animations, and robust error handling.
 */

/* ── Inline SVG icon components ── */
const SearchIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
);

const DropletIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
  </svg>
);

const WindIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" />
    <path d="M9.6 4.6A2 2 0 1 1 11 8H2" />
    <path d="M12.6 19.4A2 2 0 1 0 14 16H2" />
  </svg>
);

const ThermometerIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 4v10.54a4 4 0 1 1-4 0V4a2 2 0 0 1 4 0Z" />
  </svg>
);

const EyeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
    <circle cx="12" cy="12" r="3" />
  </svg>
);

const GaugeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m12 14 4-4" />
    <path d="M3.34 19a10 10 0 1 1 17.32 0" />
  </svg>
);

const LocationIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

export default function WeatherApp() {
  const [city, setCity] = useState("Delhi");
  const [weather, setWeather] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const APIKEY = import.meta.env.VITE_WEATHER_API_KEY;

  async function handleSearch() {
    if (!city.trim()) return;

    setLoading(true);
    setError(null);

    try {
      // Using WeatherAPI.com endpoint as requested
      const response = await fetch(
        `https://api.weatherapi.com/v1/current.json?key=${APIKEY}&q=${encodeURIComponent(city)}&aqi=no`
      );
      const data = await response.json();

      if (response.ok) {
        setWeather(data);
      } else {
        setError(data.error?.message || "City not found");
        setWeather(null);
      }
    } catch (err) {
      setError("Unable to connect to weather service");
      setWeather(null);
    } finally {
      setLoading(false);
    }
  }

  // Initial weather load
  useEffect(() => {
    handleSearch();
  }, []);

  /* ── Helper: format time from API's localtime string ── */
  const formatTime = (localtime: string) => {
    const date = new Date(localtime);
    return date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", hour12: true });
  };

  const formatDate = (localtime: string) => {
    const date = new Date(localtime);
    return date.toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" });
  };

  /* ── Helper: stat card data ── */
  const getStats = () => {
    if (!weather) return [];
    const c = weather.current;
    return [
      { label: "Humidity", value: `${c.humidity}`, unit: "%", icon: <DropletIcon />, color: "from-sky-400 to-blue-500" },
      { label: "Wind", value: `${c.wind_kph}`, unit: " km/h", icon: <WindIcon />, color: "from-teal-400 to-emerald-500" },
      { label: "Feels Like", value: `${Math.round(c.feelslike_c)}`, unit: "°", icon: <ThermometerIcon />, color: "from-orange-400 to-rose-500" },
      { label: "Visibility", value: `${c.vis_km}`, unit: " km", icon: <EyeIcon />, color: "from-violet-400 to-purple-500" },
      { label: "Pressure", value: `${c.pressure_mb}`, unit: " mb", icon: <GaugeIcon />, color: "from-amber-400 to-yellow-500" },
      { label: "UV Index", value: `${c.uv}`, unit: "", icon: <ThermometerIcon />, color: "from-rose-400 to-pink-500" },
    ];
  };

  return (
    <div className="flex items-center justify-center py-6 font-[system-ui]">
      <div className="w-full max-w-[460px] relative">

        {/* ── Search Bar ── */}
        <div className="relative mb-6 group">
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-0 group-focus-within:opacity-100 transition-opacity duration-500"></div>
          <div className="relative flex items-center bg-slate-800/80 backdrop-blur-sm rounded-2xl border border-white/[0.06] shadow-lg overflow-hidden">
            <div className="pl-5 text-white/30">
              <SearchIcon />
            </div>
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              placeholder="Search any city..."
              className="flex-1 bg-transparent px-4 py-4 text-white/90 placeholder-white/25 focus:outline-none text-[15px]"
            />
            <button
              onClick={handleSearch}
              disabled={loading}
              className="m-1.5 px-5 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-sm font-semibold rounded-xl hover:from-indigo-400 hover:to-purple-400 active:scale-95 transition-all duration-200 disabled:opacity-50 shadow-lg shadow-indigo-500/20"
            >
              {loading ? "..." : "Search"}
            </button>
          </div>
        </div>

        {/* ── Loading State ── */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-24">
            <div className="relative">
              <div className="w-12 h-12 rounded-full border-[3px] border-white/[0.08] border-t-indigo-400 animate-spin"></div>
              <div className="absolute inset-0 w-12 h-12 rounded-full border-[3px] border-transparent border-b-purple-400 animate-spin" style={{ animationDirection: "reverse", animationDuration: "1.5s" }}></div>
            </div>
            <p className="mt-5 text-white/40 text-sm font-medium tracking-wide">Finding {city}...</p>
          </div>
        )}

        {/* ── Error State ── */}
        {error && !loading && (
          <div className="bg-red-500/[0.06] border border-red-500/10 rounded-2xl px-6 py-5 text-center">
            <p className="text-red-400 font-semibold text-sm">⚠ {error}</p>
          </div>
        )}

        {/* ── Weather Data ── */}
        {weather && !loading && (
          <div className="space-y-4">

            {/* ── Main Card ── */}
            <div className="relative bg-gradient-to-br from-slate-800/90 to-slate-900/90 backdrop-blur-xl rounded-3xl border border-white/[0.06] shadow-2xl overflow-hidden">
              {/* Ambient glow */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-indigo-500/[0.07] rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/[0.07] rounded-full blur-3xl translate-y-1/2 -translate-x-1/4"></div>

              <div className="relative p-7">
                {/* Location + Date */}
                <div className="flex items-start justify-between mb-8">
                  <div>
                    <div className="flex items-center gap-1.5 text-indigo-300/70 mb-1">
                      <LocationIcon />
                      <span className="text-xs font-semibold uppercase tracking-wider">{weather.location.country}</span>
                    </div>
                    <h2 className="text-[2rem] font-extrabold text-white tracking-tight leading-none">
                      {weather.location.name}
                    </h2>
                    {weather.location.region && weather.location.region !== weather.location.name && (
                      <p className="text-white/25 text-sm mt-1">{weather.location.region}</p>
                    )}
                  </div>
                  <div className="text-right">
                    <p className="text-white/50 text-xs font-semibold tracking-wide">{formatDate(weather.location.localtime)}</p>
                    <p className="text-white/30 text-xs mt-0.5">{formatTime(weather.location.localtime)}</p>
                  </div>
                </div>

                {/* Temperature + Condition */}
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-start">
                      <span className="text-[5.5rem] leading-[0.85] font-black text-white tracking-tighter tabular-nums">
                        {Math.round(weather.current.temp_c)}
                      </span>
                      <span className="text-3xl font-light text-white/25 mt-2">°C</span>
                    </div>
                    <p className="text-white/35 text-sm mt-3 font-medium">
                      Feels like <span className="text-white/55">{Math.round(weather.current.feelslike_c)}°</span>
                    </p>
                  </div>
                  <div className="text-right flex flex-col items-end gap-2">
                    {weather.current.condition.icon && (
                      <img
                        src={`https:${weather.current.condition.icon.replace("64x64", "128x128")}`}
                        alt={weather.current.condition.text}
                        className="w-20 h-20 drop-shadow-[0_4px_20px_rgba(99,102,241,0.3)]"
                      />
                    )}
                    <span className="inline-block px-3 py-1 bg-white/[0.06] rounded-full text-xs font-semibold text-white/50 border border-white/[0.04]">
                      {weather.current.condition.text}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* ── Stats Grid ── */}
            <div className="grid grid-cols-3 gap-2.5">
              {getStats().map((stat) => (
                <div
                  key={stat.label}
                  className="bg-slate-800/60 backdrop-blur-sm rounded-2xl p-4 border border-white/[0.04] hover:border-white/[0.08] hover:bg-slate-800/80 transition-all duration-300 group cursor-default"
                >
                  <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${stat.color} flex items-center justify-center text-white mb-3 shadow-lg opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300`}>
                    {stat.icon}
                  </div>
                  <p className="text-white/25 text-[10px] font-bold uppercase tracking-[0.12em] mb-0.5">{stat.label}</p>
                  <p className="text-white font-bold text-lg leading-tight">
                    {stat.value}
                    <span className="text-white/25 text-xs font-medium">{stat.unit}</span>
                  </p>
                </div>
              ))}
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
