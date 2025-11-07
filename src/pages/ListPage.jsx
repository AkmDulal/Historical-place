import { useEffect, useMemo, useState } from "react";
import { CheckCircle, Globe, Search, Shuffle } from "lucide-react";
import { usePlaces } from "../features/places/hooks";
import PlaceItem from "../features/places/components/PlaceItem";
import Button from "../components/Button";
import LoadingSpinner from "../components/LoadingSpinner";

export default function ListPage() {
  const { places, visitedCount, loading, error, actions } =
    usePlaces();
  const [filter, setFilter] = useState("");

  useEffect(() => {
    actions.fetch();
  }, [actions]);

  const filtered = useMemo(
    () =>
      places.filter(
        (p) =>
          p.name.toLowerCase().includes(filter.toLowerCase()) ||
          p.location.toLowerCase().includes(filter.toLowerCase())
      ),
    [places, filter]
  );



  return (
    <div className="p-4 sm:p-8 w-full! container m-auto">
      <h1 className="text-[20px]! font-bold mb-6 text-center text-black flex items-center justify-center bg-[#f1f4f6] py-4 rounded-[10px]">
        <Globe className="w-8 h-8 mr-3 text-black" />
        Historical Places
      </h1>

      <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
        <div className="relative w-full md:w-1/3">
          <Search className="w-5 h-5 absolute top-1/2 left-3 -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Filter by name or location..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-[#2222] rounded-xl focus:ring-[#2222] focus:border-[#2222] bg-[#f1f4f6] text-[#222] shadow-inner"
          />
        </div>

        <div className="flex items-center gap-4 w-full md:w-auto justify-end">
          <div className="flex items-center text-lg font-normal text-[#222] bg-[#f1f4f6] py-2 px-4 rounded-xl shadow-inner">
            <CheckCircle className="w-5 h-5 mr-2 text-[#222]" />
            Visited: {visitedCount} / {places.length}
          </div>
        </div>
      </div>

      {loading && <LoadingSpinner label="Loading historical places..." />}
      {error && (
        <div className="text-center p-10 text-xl text-red-500 bg-red-100 dark:bg-red-900 rounded-xl">
          Error: {error}
        </div>
      )}

      {!loading && !error && (
        <div className="space-y-6">
          {filtered.length ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.map((place) => <PlaceItem key={place.id} place={place} />)}
            </div>
          ) : (
            <p className="text-center text-xl text-gray-500 dark:text-gray-400 p-10 bg-white dark:bg-gray-800 rounded-xl shadow-lg">
              No historical places match your filter.
            </p>
          )}
        </div>
      )}
    </div>
  );
}
