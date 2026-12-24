import type { Photo } from "../types/types";
import { CameraService } from "../services/CameraService";
import { PhotoboothSession } from "../photobooth/Session";
import { Capturer } from "../photobooth/Capturer";
import { Framer } from "../helpers/Framer";
import html from "./html/booth.html?raw";

/**
 * The ViewBooth class represents the 
 * page with camera and settings for the capture process or camera
 */
export class ViewBooth {
    private readonly framer = new Framer();
    private readonly session: PhotoboothSession;
    private root!: HTMLElement;
    private canvas!: HTMLCanvasElement;
    private canvasRenContext!: CanvasRenderingContext2D;
    private startBtn!: HTMLButtonElement;
    private strip!: HTMLElement;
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

    /**
     * 
     * @param parent 
     */
    async mountAndStart(parent: HTMLElement): Promise<void> {
        parent.innerHTML = html;
        this.root = document.getElementById("booth")!;

        this.overlay = this.root.querySelector(".overlay")!; 
        this.canvas = this.root.querySelector("canvas")!;
        this.startBtn = this.root.querySelector("#start")!;
        this.strip = this.root.querySelector(".strip")!;


        this.applyAspectRatio(4 / 3);
        this.bindControls();
        this.canvasRenContext = this.canvas.getContext("2d")!;
        
        try {
             await this.camera.start();
         } catch {
            this.overlay.textContent = "Camera unavailable";
            this.overlay.className = "overlay message";
         }
         this.framer.setSource(this.camera.width, this.camera.height);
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

    private bindControls(): void {
        let ar: HTMLSelectElement = this.root.querySelector("#aspect")!;
        ar.onchange = (e) => this.applyAspectRatio(parseFloat((e.target as HTMLSelectElement).value))

        this.session.events.on("shot", ({ photo, index, total }) => {
            this.photos.push(photo);
            const img = new Image();
            img.src = photo.previewUrl;
            this.strip.append(img);
        });

        this.startBtn.onclick = () => (this.run())
    }

    /** Disables the input elements when photo sequence starts
     * 
     * @param running - true if photo sequence has started | false otherwise
     */
    private toggleControls(running: boolean): void {
        this.startBtn.textContent = running ? "Stop" : "Start photobooth"
        this.root.querySelectorAll<HTMLElement>("select, input[type=number]").forEach((el) => {
            (el as HTMLInputElement).disabled = running;            
        })
    }

    private async run(): Promise<void> {
        this.toggleControls(true);
        console.log("Starting photo sequence...");
        this.photos = [];

        let interval: number = parseInt((<HTMLInputElement>this.root.querySelector("#interval")!).value);
        let shots: number = parseInt((<HTMLInputElement>this.root.querySelector("#photoscount")!).value);
        let countdown: number = parseInt((<HTMLInputElement>this.root.querySelector("#countdown")!).value);

        interval = Math.max(1, interval);
        shots = Math.max(1, shots);
        countdown = Math.max(0, countdown);

        await this.session.start(interval, shots, countdown);
        if (this.photos.length) {
            this.onDone(this.photos);
        }
        this.toggleControls(false);
    }

    /**
     * 
     * @param aspect takes number representing result from dividing aspect ratio 4/3 = 1.333 ...
     */
    private applyAspectRatio(aspect: number): void {
        this.aspect = aspect;
        this.canvas.width = 960;
        this.canvas.height = Math.round(960 / aspect);
        this.framer.setAspect(aspect);
    }

    /**
     * 
     * @param video 
     */
    private draw(video: HTMLVideoElement): void {
        const { canvasRenContext, canvas } = this;
        const crop = this.framer.crop;
        
        canvasRenContext.drawImage(video, crop.x, crop.y, crop.w, crop.h, 0, 0, canvas.width, canvas.height);
    }
}