import { TypedEmitter } from "../helpers/TypedEmitter";
import type { Photo } from "../types/types";
import type { SessionEvents } from "../types/types";
/**
 * Represents the process behind capturing the photos. When user starts
 * the countdown for taking the photos function start() is called
 * Then it captures the specified amount of photos and ends
 */
export class PhotoboothSession {
    readonly events = new TypedEmitter<SessionEvents>();
    private running = false;
    private aborted = false;

    constructor(
        private readonly capture: () => Promise<Photo>
    ) {}

    /**
     * Starts the whole photo taking process 
     * @returns Array of photos Photo[]
     */
    async start(intervalSec: number, shots: number, countdownSec: number): Promise<Photo[]> {
        this.running = true;
        this.aborted = false;

        const photos: Photo[] = [];
        try {
            const photo = await this.capture();
            photos.push(photo);
            this.events.emit("shot", { photo, index: 1, total: shots })
            // Code taking care of capturing photos

        } finally {
            this.running = false;
        }
        return photos;
    }
}