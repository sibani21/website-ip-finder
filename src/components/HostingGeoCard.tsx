import React from "react";
import { MapPin, Navigation, Clock, Globe2, ExternalLink } from "lucide-react";
import { GeolocationData } from "../types";

interface HostingGeoCardProps {
  geo: GeolocationData;
}

// Helper to convert ISO 3166-1 alpha-2 country code to flag emoji
function getCountryFlagEmoji(countryCode: string): string {
  if (!countryCode || countryCode.length !== 2) return "🌐";
  const codePoints = countryCode
    .toUpperCase()
    .split("")
    .map((char) => 127397 + char.charCodeAt(0));
  return String.fromCodePoint(...codePoints);
}

export const HostingGeoCard: React.FC<HostingGeoCardProps> = ({ geo }) => {
  const flagEmoji = getCountryFlagEmoji(geo.countryCode);
  const flagSvgUrl = geo.countryCode
    ? `https://flagcdn.com/w40/${geo.countryCode.toLowerCase()}.png`
    : null;

  const mapLink =
    geo.latitude && geo.longitude
      ? `https://www.google.com/maps?q=${geo.latitude},${geo.longitude}`
      : null;

  return (
    <div className="glass-card glass-card-hover rounded-2xl p-5 sm:p-6 border border-cyan-500/20 shadow-xl flex flex-col justify-between">
      <div>
        {/* Card Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-xl bg-purple-950/60 border border-purple-500/30 text-purple-400">
              <MapPin className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-mono">Hosting Geolocation</h3>
              <p className="text-xs text-slate-400 font-mono">Country & Server City Location</p>
            </div>
          </div>
          <span className="text-2xl">{flagEmoji}</span>
        </div>

        {/* Content Grid */}
        <div className="space-y-3 font-mono">
          {/* Country */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-xs text-slate-400 flex items-center gap-2">
              <Globe2 className="w-3.5 h-3.5 text-cyan-400" />
              Hosting Country
            </span>
            <div className="flex items-center gap-2">
              {flagSvgUrl && (
                <img
                  src={flagSvgUrl}
                  alt={geo.country}
                  className="w-5 h-3.5 object-cover rounded shadow-sm"
                />
              )}
              <span className="text-sm font-bold text-slate-100">{geo.country}</span>
              {geo.countryCode && (
                <span className="text-xs text-slate-400">({geo.countryCode})</span>
              )}
            </div>
          </div>

          {/* City & Region */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-xs text-slate-400 flex items-center gap-2">
              <Navigation className="w-3.5 h-3.5 text-purple-400" />
              Hosting City
            </span>
            <span className="text-sm font-bold text-slate-100">
              {geo.city !== "Unknown" ? `${geo.city}, ${geo.region}` : "City Not Disclosed"}
            </span>
          </div>

          {/* Timezone */}
          <div className="flex items-center justify-between p-3 rounded-xl bg-slate-950/60 border border-slate-800">
            <span className="text-xs text-slate-400 flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-blue-400" />
              Timezone
            </span>
            <span className="text-xs font-semibold text-slate-200">{geo.timezone}</span>
          </div>
        </div>
      </div>

      {/* Map Coordinates Link */}
      {mapLink && (
        <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
          <span className="text-slate-400">
            Lat/Lon: {geo.latitude.toFixed(2)}, {geo.longitude.toFixed(2)}
          </span>
          <a
            href={mapLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-cyan-400 hover:text-cyan-300 hover:underline font-semibold"
          >
            <span>View Map</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      )}
    </div>
  );
};
