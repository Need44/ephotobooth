import type { Photo } from "../types/types";

/**
 * Represents the process behind capturing the photos. When user starts
 * the countdown for taking the photos function start() is called
 * Then it captures the specified amount of photos and ends
 */
export class PhotoboothSession {
    private running = false;
    private aborted = false;

    constructor(
        private readonly capture: () => Promise<Photo>
    ) {}

    /**
     * Starts the whole photo taking process 
     * @returns Array of photos Photo[]
     */
    async start(): Promise<Photo[]> {
        this.running = true;
        this.aborted = false;

        const photos: Photo[] = [];
        try {

            // Code taking care of capturing photos

        } finally {
            this.running = false;
        }
        return photos;
    }
}