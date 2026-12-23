import { amenitiesIcons } from "@/app/data";


export function amenitiesToObject(amenities: string[]) {
    const amenitiesList = amenitiesIcons.filter((amenity) => amenities.includes(amenity.name));
    return amenitiesList;
}
