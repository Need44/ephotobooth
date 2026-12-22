import type { Rect } from "../types/types";

/**
 * Class for managing camera frame/crop
 * @private vw - video(source) Width
 * @private vh - video(source) Height
 * @private aspect - aspect ratio
 * @private centrex - x coord centre of the crop
 * @private centrey - y coord centre of the crop
 * @private cropw - width of the crop
 * 
 */
export class Framer {
    private vw = 1280;
    private vh = 720;

    private aspect = 4 / 3;
    private centrex = 640;
    private centrey = 360;
    private cropw = 960;

    setSource(w: number, h: number): void {
        this.vw = w;
        this.vh = h;
        this.snap();
    }

    setAspect(aspect: number): void {
        this.aspect = aspect;
        this.snap();
    }

    /** Crop rectangle of the source image for the canvas
     *  x -> x-axis shift of the start of sub-rectangle on the source image, 
     *  y -> y-axis shift of the start of sub-rectangle on the source image, 
     *  w - width of the sub-rectangle, 
     *  h - height of the sub-rectangle,
     * @returns top-left corner(x, y) and size (w, h)
     */
    get crop(): Rect {
        let w = this.cropw;
        let h = this.cropw / this.aspect;
        let x = Math.min(this.vw - w, Math.max(0, this.centrex - w / 2));
        let y = Math.min(this.vh - h, Math.max(0, this.centrey - h / 2));
    
        return { x:x, y:y, w:w, h:h }
    }

    /** Calculates maximum width of the crop
     *  @returns max maximum width of the crop to fullfil aspect ratio
     */
    private get maxWidth(): number {
        const max = Math.min(this.vw, this.vh * this.aspect);
        return max
    }

    /** Calculates centre of the crop
     *  Resets to the centre of crop and to maximum width
     */
    private snap(): void {
        this.centrex = this.vw / 2;
        this.centrey = this.vh / 2;
        this.cropw = this.maxWidth;
    }

}