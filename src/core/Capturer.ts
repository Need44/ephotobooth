import type { Photo } from "../types/types";

/**
 * Class representing a capture of a photo from the camera video stream
 */
export class Capturer {
    private nextId = 1;

    constructor(
        private readonly video: HTMLVideoElement,
        private readonly aspect: () => number,
        private readonly outWidth = 1280,
    ) {}

    /**
     * Captures a photo
     * @returns object { id, bitmap, previewUrl, width, height }
     */
    async capture(): Promise<Photo> {
        const width = this.outWidth;
        const height = Math.round(width / this.aspect());
        const canvas = document.createElement("canvas");

        canvas.width = width;
        canvas.height = height;
        canvas.getContext("2d")!.drawImage(this.video, 0, 0, width, height);
        const bitmap = await createImageBitmap(canvas);
        const blob = await new Promise<Blob>((res) => canvas.toBlob((b) => res(b!), "image/jpeg", 1))

        return { id: this.nextId++, bitmap, previewUrl: URL.createObjectURL(blob), width, height };
    }
}