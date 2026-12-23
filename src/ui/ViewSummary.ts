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
    }

}