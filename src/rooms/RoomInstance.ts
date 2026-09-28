import { Layer } from "./Layer";

/**
 * 
 */
export class RoomInstance {

    public get layers(): Layer[] {
        return layer_get_all();
    }

    /**
     * Get a layer is the provided name if it exists.
     * @param name 
     * @returns 
     */
    public findLayer(name: string): Layer | undefined {
        return undefined;
    }

}