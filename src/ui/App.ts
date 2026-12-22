import { CameraService } from "../services/CameraService";
import { ViewBooth } from "./ViewBooth";
import { Photo } from "../types/types"

/**
 * App class represents the whole app and its contents, responsible for starting the other processes
 */
export class App {
    private readonly camera = new CameraService();
    private booth?: ViewBooth;


    constructor(private readonly root: HTMLElement) {}

    async start() {
        console.log("STARTING");
        await this.showBooth();
    }

    private async showBooth(): Promise<void> {
        this.booth = new ViewBooth(this.camera, (photos) => this.showSummary(photos));
        await this.booth.mountAndStart(this.root);
    }

    private showSummary(photos: Photo[]): void {

    }
}
