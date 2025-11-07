import { CheckCircle, Circle, MapPin } from "lucide-react";
import Button from "../../../components/Button";
import { Link } from "react-router-dom";
import { usePlaces } from "../hooks";

export default function PlaceItem({ place }) {
  const { visitedIds, actions } = usePlaces();
  const isVisited = visitedIds.includes(place.id);

  return (
    <div className="flex flex-col md:flex-row bg-white dark:bg-[#f1f4f6] rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-[1.01] border border-[#2222] cursor-pointer ">
      <Link to={`/detail/${place.id}`} className="w-full md:w-1/3 h-48 md:h-auto overflow-hidden block">
        <img
          src={place.image}
          alt={place.name}
          className="object-cover w-full h-full transition-transform duration-500 hover:scale-110"
          onError={(e) => { e.currentTarget.src = "https://placehold.co/600x400/555555/dddddd?text=No+Image"; }}
        />
      </Link>

      <div className="flex flex-col justify-between p-5 md:w-2/3">
        <div>
          <h2 className="text-2xl font-extrabold text-[#222]! mb-2">
            <Link className="text-[#222]! font-bold! text-[22px]" to={`/detail/${place.id}`}>{place.name}</Link>
          </h2>
          <div className="flex items-center text-sm text-gray-500 dark:text-gray-500">
            <MapPin className="w-4 h-4 mr-1 text-red-500" />
            <span>{place.location}</span>
          </div>
        </div>

        <div className="mt-4">
          <Button
            onClick={() => actions.toggle(place.id)}
            className={
              isVisited
                ? "bg-[#0f0f0f]! text-white! hover:bg-green-600"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600"
            }
          >
            {isVisited ? <CheckCircle className="w-4 h-4 inline mr-2" /> : <Circle className="w-4 h-4 inline mr-2" />}
            {isVisited ? "Visited" : "Mark as Visited"}
          </Button>
        </div>
      </div>
    </div>
  );
}
