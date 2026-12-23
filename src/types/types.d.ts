/**
 * TypeScript type(interface) declaration for the Photo object
 */
export interface Photo {
    id: number,
    bitmap: ImageBitmap,
    previewUrl: string,
    width: number,
    height: number,
};

export interface Rect {
    x: number,
    y: number,
    w: number,
    h: number,
};

type SessionEvents = {
    tick: {
        remaining: number;
        phase: "countdown" | "waiting";
    }
    shot: {
        photo: Photo;
        index: number;
        total: number;
    }
};

type Listener<Data> = (data: Data) => void;