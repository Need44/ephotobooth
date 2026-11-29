/**
 * CameraService represents the turning off/on of the video stream from the users camera 
 */
export class CameraService {
    readonly video = document.createElement("video");
    private stream?: MediaStream;

    /**
     * Asks the user to enable camera and audio access and then start projects cameras input into the video element
     */
    async start(): Promise<void> {
        this.stream = await navigator.mediaDevices.getUserMedia({
            video: { facingMode: "user", width: {ideal: 1920}, height: {ideal: 1080}, },
            audio: true,
        });
        this.video.srcObject = this.stream;
        this.video.muted = true;
        this.video.playsInline = true;

        await this.video.play();
    }

    get width(): number { 
        return this.video.videoWidth;
    }

    get height(): number { 
        return this.video.videoHeight;
    }

}