import { ofType } from "redux-observable";
import { from, of } from "rxjs";
import { mergeMap, map, catchError } from "rxjs/operators";
import { fetchPlaceData } from "../../api/fetchPlaceData";
import { fetchPlacesStart, fetchPlacesSuccess, fetchPlacesFailure } from "./slice";

export const fetchPlacesEpic = (action$) =>
  action$.pipe(
    ofType(fetchPlacesStart.type),
    mergeMap(() =>
      from(fetchPlaceData()).pipe(
        map(data => fetchPlacesSuccess(data)),
        catchError(err => of(fetchPlacesFailure(err?.message || "Error")))
      )
    )
  );

export const rootEpic = (action$, state$) => fetchPlacesEpic(action$, state$);
