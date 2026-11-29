import type { Photo } from "../types/types";
import { CameraService } from "../services/CameraService";
import { PhotoboothSession } from "../core/Session";
import { Capturer } from "../core/Capturer";

/**
 * The ViewBooth class represents the 
 * page with camera and settings for the capture process or camera
 */
export class ViewBooth {
    private readonly root = document.createElement("section");
    private readonly session: PhotoboothSession;

    private canvas!: HTMLCanvasElement;
    private startBtn!: HTMLButtonElement;

    private aspect = 4 / 3;

    private photos: Photo[] = [];

    constructor(
        private readonly camera: CameraService,
        private readonly onDone: (photos: Photo[]) => void,
    ) {
    const capturer = new Capturer(camera.video, () => this.aspect);
    this.session = new PhotoboothSession(() => capturer.capture());
    }
}