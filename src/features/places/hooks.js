import { useMemo } from "react";
import { useSelector, useDispatch } from "react-redux";
import { toggleVisited, fetchPlacesStart } from "./slice";

export function usePlaces() {
  const dispatch = useDispatch();
  const { places, visitedIds, loading, error } = useSelector(s => s.places);

  const visitedCount = visitedIds.length;

  const actions = useMemo(() => ({
    fetch: () => dispatch(fetchPlacesStart()),
    toggle: (id) => dispatch(toggleVisited(id))
  }), [dispatch]);

  return { places, visitedIds, visitedCount, loading, error, actions };
}
