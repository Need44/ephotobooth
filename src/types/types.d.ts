/**
 * Type script type declaration for the Photo object
 */
export interface Photo {
    id: number,
    bitmap: ImageBitmap,
    previewUrl: String,
    width: number,
    height: number,
}

export interface Rect {
    x: number,
    y: number,
    w: number,
    h: number,
}