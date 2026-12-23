import { TypedEmitter } from "../helpers/TypedEmitter";
import type { Photo } from "../types/types";
import type { SessionEvents } from "../types/types";

const sleep = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));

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
            for (let i = 0; (i < shots && !this.aborted); i++) {
                const photo = await this.capture();
                photos.push(photo);
                this.events.emit("shot", { photo, index: i + 1, total: shots })
                await sleep(500);
            }

        } finally {
            this.running = false;
        }
        return photos;
    }
}