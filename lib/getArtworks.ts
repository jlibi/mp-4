import { Artwork, HarvardApiResponse } from "@/types";

export default async function getArtworks(): Promise<Artwork[]> {

    const apiKey = process.env.NEXT_PUBLIC_ARTWORKS_API_KEY;

    if (!apiKey) {
        console.error("API key not found");
        return [];
    }

    try {
        const baseUrl = "https://api.harvardartmuseums.org";
        const resourceType = "object";
        const url = `${baseUrl}/${resourceType}?apikey=${apiKey}&size=20&onview=1`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Error fetching data: ${response.status}`);
        }

        const data = await response.json() as HarvardApiResponse;

        return data.records
            .filter(item =>
                item.primaryimageurl &&
                item.id !== undefined &&
                item.title !== undefined
            )
            .map(item => ({
                id: item.id!,
                title: item.title!,
                primaryimageurl: item.primaryimageurl || '',
                people: item.people,
                dated: item.dated,
                medium: item.medium
            }));
    } catch (error) {
        console.error("Error fetching artwork data:", error);
        return [];
    }
}