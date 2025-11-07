// import { useMemo } from "react";
// import { useParams, useNavigate } from "react-router-dom";
// import { CheckCircle, Circle, ChevronLeft, MapPin } from "lucide-react";
// import Button from "../components/Button";
// import { usePlaces } from "../features/places/hooks";

// export default function DetailPage() {
//   const { id } = useParams();
//   const navigate = useNavigate();
//   const placeId = Number(id);
//   const { places, visitedIds, actions } = usePlaces();

//   const place = useMemo(() => places.find(p => p.id === placeId), [places, placeId]);
//   const isVisited = visitedIds.includes(placeId);

//   if (!place) {
//     return <div className="p-8 text-center text-red-500">Error: Place ID {id} not found.</div>;
//   }

//   return (
// <div className="p-4 sm:p-8 mx-auto container">
//   <Button onClick={() => navigate("/")} className="mb-6 bg-[#0f0f0f]! text-white hover:bg-blue-600 flex items-center shadow-md">
//     <ChevronLeft className="w-5 h-5 mr-1" />
//     Back to List
//   </Button>

//   <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-blue-100 dark:border-blue-900">
//     <div className="h-72 overflow-hidden">
//       <img
//         src={place.image}
//         alt={place.name}
//         className="w-full h-full object-cover"
//         onError={(e) => { e.currentTarget.src = "https://placehold.co/800x600/555555/dddddd?text=No+Image"; }}
//       />
//     </div>

//     <div className="p-6 sm:p-10 bg-white!">
//       <h1 className="text-[#222]! font-bold! text-[22px]! pb-[15px]!">{place.name}</h1>

//       <div className="flex items-center mb-6 text-lg text-[#0f0f0f]">
//         <MapPin className="w-5 h-5 mr-2 text-red-500" />
//         <span>{place.location}</span>
//       </div>

//       <p className="text-[#0f0f0f] text-lg leading-relaxed mb-8">{place.description}</p>

//       <div className="flex justify-between items-center p-4 rounded-xl border border-dashed border-gray-300 dark:border-gray-600 bg-blue-50 dark:bg-gray-900">
//         <span className="text-xl font-semibold flex items-center">
//           {isVisited ? <CheckCircle className="w-6 h-6 mr-3 text-green-500" /> : <Circle className="w-6 h-6 mr-3 text-yellow-500" />}
//           {isVisited ? "You have visited this place!" : "Unvisited"}
//         </span>

//         <Button
//           onClick={() => actions.toggle(place.id)}
//           className={isVisited ? "bg-[#0f0f0f]! text-white hover:bg-red-600!" : "bg-[#0f0f0f]! text-white hover:bg-green-600"}
//         >
//           {isVisited ? "Remove Visit Mark" : "Mark as Visited"}
//         </Button>
//       </div>
//     </div>
//   </div>
// </div>
//   );
// }

import { useEffect, useMemo } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CheckCircle, Circle, ChevronLeft, MapPin } from "lucide-react";
import Button from "../components/Button";
import LoadingSpinner from "../components/LoadingSpinner";
import { usePlaces } from "../features/places/hooks";

export default function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const placeId = Number(id);
  const { places, visitedIds, loading, actions } = usePlaces();

  // ✅ Deep-link/refresh এ ডেটা না থাকলে ফেচ করুন
  useEffect(() => {
    if (!places || places.length === 0) {
      actions.fetch();
    }
  }, [places?.length, actions]);

  const place = useMemo(
    () => places.find((p) => p.id === placeId),
    [places, placeId]
  );

  const isVisited = visitedIds.includes(placeId);

  // ✅ লোডিং চলাকালে স্পিনার দেখান
  if (loading) {
    return <LoadingSpinner label="Loading place details..." />;
  }

  // ❗️ফেচ শেষ হওয়ার পরেও প্লেস না পেলে তবেই এরর দেখান
  if (!loading && !place) {
    return (
      <div className="p-8 text-center text-red-500">
        Error: Place ID {id} not found.
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-8 mx-auto container">
      <Button
        onClick={() => navigate("/")}
        className="mb-6 bg-[#0f0f0f]! text-white hover:bg-blue-600 flex items-center shadow-md"
      >
        <ChevronLeft className="w-5 h-5 mr-1" />
        Back to List
      </Button>

      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-blue-100 dark:border-blue-900">
        <div className="h-72 overflow-hidden">
          <img
            src={place.image}
            alt={place.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src =
                "https://placehold.co/800x600/555555/dddddd?text=No+Image";
            }}
          />
        </div>

        <div className="p-6 sm:p-10 bg-white!">
          <h1 className="text-[#222]! font-bold! text-[22px]! pb-[15px]!">
            {place.name}
          </h1>

          <div className="flex items-center mb-6 text-lg text-[#0f0f0f]">
            <MapPin className="w-5 h-5 mr-2 text-red-500" />
            <span>{place.location}</span>
          </div>

          <p className="text-[#0f0f0f] text-lg leading-relaxed mb-8">
            {place.description}
          </p>

          <div className="flex justify-between items-center p-4 rounded-xl border border-dashed border-gray-300 dark:border-gray-600 bg-blue-50 dark:bg-gray-900">
            <span className="text-xl font-semibold flex items-center">
              {isVisited ? (
                <CheckCircle className="w-6 h-6 mr-3 text-green-500" />
              ) : (
                <Circle className="w-6 h-6 mr-3 text-yellow-500" />
              )}
              {isVisited ? "You have visited this place!" : "Unvisited"}
            </span>

            <Button
              onClick={() => actions.toggle(place.id)}
              className={
                isVisited
                  ? "bg-[#0f0f0f]! text-white hover:bg-red-600!"
                  : "bg-[#0f0f0f]! text-white hover:bg-green-600"
              }
            >
              {isVisited ? "Remove Visit Mark" : "Mark as Visited"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
