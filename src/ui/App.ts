/**
 * App class represents the whole app and its contents, responsible for starting the other processes
 */
export class App {

    constructor(private readonly root: HTMLElement) {}

    start() {
        console.log("STARTING");
    }
}
