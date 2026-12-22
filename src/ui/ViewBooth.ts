import type { Photo } from "../types/types";
import { CameraService } from "../services/CameraService";
import { PhotoboothSession } from "../core/Session";
import { Capturer } from "../core/Capturer";
import html from "./html/booth.html?raw";

/**
 * The ViewBooth class represents the 
 * page with camera and settings for the capture process or camera
 */
export class ViewBooth {
    private readonly session: PhotoboothSession;

    private canvas!: HTMLCanvasElement;
    private canvasRenContext!: CanvasRenderingContext2D;
    private startBtn!: HTMLButtonElement;
    private overlay!: HTMLElement;

    private aspect = 4 / 3;
    private requestAnimFrame = 0;
    private lastTime = 0;
    private lastVideoTime = -1;

    private photos: Photo[] = [];

    constructor(
        private readonly camera: CameraService,
        private readonly onDone: (photos: Photo[]) => void,
    ) {
    const capturer = new Capturer(camera.video, () => this.aspect);
    this.session = new PhotoboothSession(() => capturer.capture());
    }

    async mountAndStart(parent: HTMLElement): Promise<void> {
        parent.innerHTML = html;
        const root: HTMLElement = document.getElementById("booth")!;

        this.overlay = root.querySelector(".overlay")!; 
        this.canvas = root.querySelector("canvas")!;
        this.canvas.width = 960;
        this.canvas.height= 960;
        this.canvasRenContext = this.canvas.getContext("2d")!;
        
        try {
             await this.camera.start();
         } catch {
            this.overlay.textContent = "Camera unavailable";
            this.overlay.className = "overlay message";
         }
         this.requestAnimFrame = requestAnimationFrame(this.frame);
    }

    private frame = (time: number): void => {
        this.lastTime = time;
        const video = this.camera.video;
        if (video.readyState >= 2) {
            if (video.currentTime !== this.lastVideoTime) {
                this.lastVideoTime = video.currentTime;
            }
            this.draw(video);
        }
        this.requestAnimFrame = requestAnimationFrame(this.frame);
    };

    private draw(video: HTMLVideoElement): void {
        const { canvasRenContext, canvas } = this;

        canvasRenContext.drawImage(video,0,0)
    }
}