'use client';

import getArtworks from "@/lib/getArtworks";
import { Artwork } from "@/types";
import { Button, FormHelperText } from "@mui/material";
import { useState } from "react";


export default function ArtGallery() {
    const [artworks, setArtworks] = useState<Artwork[]>([]);
    const [loading, setLoading] = useState(false);

    const handleLoadArtworks = async () => {
        try {
            setLoading(true);
            const artworkData = await getArtworks();
            setArtworks(artworkData);
        } catch (error) {
            console.error("Error loading artworks:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col items-center min-h-screen w-full bg-blue-200 p-4">
            <h1 className="text-2xl font-bold mb-4">Art Gallery</h1>

            <Button
                variant="contained"
                color="primary"
                onClick={handleLoadArtworks}
                disabled={loading}
                sx={{ mb:4 }}
            >
                {loading ? "Loading..." : artworks.length > 0 ? "Reload" : "Load Artworks"}
            </Button>

            {artworks.length === 0 && !loading ? (
                <FormHelperText>Click the button to load artworks</FormHelperText>
            ) : loading ? (
                <p>Loading artwork collection...</p>
            ) : (

            <div className="flex flex-wrap justify-center gap-4">
                {artworks.map(artwork => (
                    <div key={artwork.id} className="border rounded-md p-3 w-64 bg-blue-50">
                        <img
                            src={artwork.primaryimageurl}
                            alt={artwork.title}
                            className="w-full h-40 object-contain"
                            />
                        <h3 className="font-medium mt-2">{artwork.title}</h3>
                        <p className="text-green-600 text-sm">
                            {artwork.people?.[0]?.name || 'Unknown artist'}
                        </p>
                        {artwork.dated && <p className="text-sm">{artwork.dated}</p>}
                    </div>
                ))}
            </div>
            )}
        </div>
    );
}




