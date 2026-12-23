import { Listener } from "../types/types";

export class TypedEmitter<Events extends Record<string, unknown>> {
    private listeners = new Map<keyof Events, Set<Listener<any>>>();

    on<Name extends keyof Events>(
        eventName: Name,
        listener: Listener<Events[Name]>,
    ): () => void {

        let eventListeners = this.listeners.get(eventName);

        if (!eventListeners) {
            eventListeners = new Set();
            this.listeners.set(eventName, eventListeners);
        }

        eventListeners.add(listener);

        const unsubscribe = () => {
             return false;
        };

        return unsubscribe;
    }

    emit<Name extends keyof Events>(
        eventName: Name,
        data: Events[Name],
    ): void {
        const eventListeners = this.listeners.get(eventName);

        if(!eventListeners) {
            return;
        }

        for (const listener of eventListeners) {
            listener(data);
        }
    }

    /** Removes all listeners of all events
     * 
     */
    clear(): void {
        this.listeners.clear();
    }
}