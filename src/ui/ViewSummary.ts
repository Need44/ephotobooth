import html from './html/summary.html?raw';
import type { Photo } from '../types/types';

/**
 * Class that will represent the summary of the photo capture process with the options to download in multiple formats
 */
export class ViewSummary {

    constructor(
        private readonly photos: Photo[],
        private readonly onRetake: () => void
    ) {}

    mountAndStart(parent: HTMLElement): void {
        parent.innerHTML = html;
        const root = document.getElementById("summary")!;
        const photoGrid = root.querySelector(".grid")!;

        for (const p of this.photos) {
            const fig = document.createElement("figure");

            const img = new Image();
            img.src = p.previewUrl;
            img.alt = `Photo ${p.id}`;

            const btn = document.createElement("button");
            btn.textContent = "Download";
            btn.type = "button";

            fig.append(img);
            fig.append(btn);

            btn.onclick = async () => {
                console.log("photo click");
            };
            photoGrid.append(fig);
        }

        const retakeBtn = <HTMLButtonElement>root.querySelector("#retake")!;
        retakeBtn.onclick = () => {
            this.photos.forEach((photo) => URL.revokeObjectURL(photo.previewUrl));
            this.onRetake();
        }
    }

}