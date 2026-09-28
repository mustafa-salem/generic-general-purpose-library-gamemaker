import { Component } from "@gamemaker/game-objects/Component";
import { Transform } from "@gamemaker/game-objects/Transform";
import { RoomInstance } from "@gamemaker/rooms/RoomInstance";

// instance_exists

/**
 * 
 */
export class GameObject {

    /**
     * Creates a game object instance with an instance of the provided component attached.
     * @returns The attached component instance.
     */
    public static instantiate<T extends Component>(component: { new(): T }): T {
        return new component();
    }

    /**
     * Destroys an instance. The rest of the current event will still be executed, so use return to not do that.
     * **NOTE:** Triggers the `Destroy Event` and then the `Clean Up Event`
     */
    public static destroy(gameObject: GameObject): void {
        // TODO
    }
    
    public static instanceExists<T extends Component>(component: { new(): T }): boolean {
        return false;
    }
    
    public static findInstance(component: Component) {
        
    }
    
    public static findInstances<T extends Component>(component: { new(): T }): T[] {
        return [];
    }

    constructor() {

    }

    /**
     * Attach a component to the game object. 
     * @param component 
     * @returns The attached component instance.
     */
    public attachComponent<T extends Component>(component: { new(): T }): T {
        return new component();
    }

    /**
     * Detach a component from the game object. 
     * @param component 
     */
    public detachComponent(component: Component) {

    }

    /**
     * 
     * @param component 
     * @returns 
     */
    public findComponent<T extends Component>(component: { new(): T }): T {
        return new component();
    }
    
    /// `parameters.instance` The 'Object Instance' to target.
    /// y_position
    /// @param {Struct} parameters The struct containing the arguments to pass to the function.
    /// The y position to use as a basis for the depth sorting algorithm.
    public static depthsort(parameters) {
        var _instance = parameters.instance;
        var _object_instance = parameters.object_instance
        _object_instance.depth = 8000 - room_height / 2 + _object_instance.y + _object_instance.sprite_height - _object_instance.sprite_yoffset
    }

    #name: string = "";

    /** The name of the game object. */
    public get name(): string {
        return this.#name;
    }

    #parent: GameObject | null = null;

    /**
     * The parent game object of this game object.
     */
    public get parent(): GameObject | null {
        return this.#parent;
    }

    /**
     * TODO: Check for looping.
     */
    public set parent(parent: GameObject | null) {
        this.#parent = parent;
    }

    /**
     * Whether the instance carries over from room to room.
     */
    public get isPersistent(): boolean {
        return false;
    }

    public set isPersistent(persistent: boolean) {
    
    }

    /**
     * Whether the instance is visible, and therefore is executing its draw events.
     */
    public get isVisible(): boolean {
        return true;
    }

    /**
     * @todo
     */
    public set isVisible(visible: boolean) {

    }

    /**
     * The room that contains this GameObject.
     */
    public get room(): RoomInstance {
        return;
    }

    /**
     * The layer that contains this instance.
     */
    public get layer() {
        return;
    }
    
    #transform: Transform = new Transform();
    
    public get transform(): Transform {
        return this.#transform;
    }
    
}