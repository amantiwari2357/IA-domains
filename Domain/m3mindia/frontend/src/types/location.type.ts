export type NearbyPlaceItem = {
  name: string;
  distance_km: string;
  map_url: string;
};


export type NearbyAmenitiesData = {
  places?: NearbyPlaceItem[];
};

export type CommuteAddressSuggestion = {
  title: string;
  address: string;
  lat?: number | null;
  lng?: number | null;
};


export type PlaceAutocompleteSuggestion = {
  description?: string;
  formatted_address?: string;
  name?: string;
  place_id?: string;
  main_text?: string;
  secondary_text?: string;
  lat?: number;
  lng?: number;
  
  distance_km?: string | number | null;
  
  driving_distance_km?: string | number | null;
};


export type PlaceDetailsData = {
  name?: string;
  
  distance?: number | null;
  distance_by_foot?: number | null;
  distance_by_bike?: number | null;
  distance_by_car?: number | null;
  on_foot_time_text?: string | null;
  on_bike_time_text?: string | null;
  on_car_time_text?: string | null;
};
