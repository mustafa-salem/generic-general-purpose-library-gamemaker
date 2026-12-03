import { Layer } from "@gamemaker/rooms/Layer";

/**
 * 
 */
export class RoomInstance {

    public name: string = "";

    /**
     * Whether the targeted room is persistent.
     * **NOTE:** A persistent room, once visited, can only be made non-persistent from inside that room.
     */
    public get isPersistent(): boolean {
        room_persistent;
        room_set_persistent();
    }

    public set isPersistent(persistent: boolean) {
    
    }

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