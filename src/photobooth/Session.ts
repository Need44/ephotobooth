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

    stop(): void {
        this.aborted = true;
    }

    /**
     * Starts the whole photo taking process 
     * @returns Array of photos Photo[]
     */
    async start(intervalSec: number, shots: number, countdownSec: number): Promise<Photo[]> {
        this.running = true;
        this.aborted = false;

        const photos: Photo[] = [];
        await this.wait(countdownSec);
        try {
            for (let i = 0; (i < shots && !this.aborted); i++) {
                const photo = await this.capture();
                photos.push(photo);
                this.events.emit("shot", { photo, index: i + 1, total: shots })
                await this.wait(intervalSec);
            }

        } finally {
            this.running = false;
        }
        return photos;
    }

    private async wait(seconds: number): Promise<void> {
        const end = performance.now() + seconds * 1000;
        while(!this.aborted) {
            const left = end - performance.now();
            if (left <= 0) {
                break;
            }
            await sleep(100);
        }
    }
}