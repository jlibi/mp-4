export type Artwork = {
    id: number;
    title: string;
    primaryimageurl: string;
    people?: { name: string; role: string }[];
    dated?: string;
    medium?: string;
};

export type HarvardApiResponse = {
    records: Array<Partial<Artwork> & { [key: string]: unknown }>;
    info: {
        totalrecords: number;
        pages: number;
        page: number;
    };
};
