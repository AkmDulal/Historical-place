export default function PlaceCard({ place }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border p-4">
      <img
        src={place.image}
        alt={place.name}
        className="w-full h-48 object-cover rounded-lg"
        onError={(e) => { e.currentTarget.src = "https://placehold.co/600x400/555555/dddddd?text=No+Image"; }}
      />
      <h3 className="text-xl font-bold mt-3">{place.name}</h3>
      <p className="text-sm text-gray-500">{place.location}</p>
    </div>
  );
}
