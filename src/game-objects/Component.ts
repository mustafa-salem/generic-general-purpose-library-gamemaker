import { GameObject } from "@gamemaker/game-objects/GameObject";
import { Transform } from "@gamemaker/game-objects/Transform";

/**
 * 
 */
export abstract class Component {
 
    public static instanceExists<T extends Component>(component: { new(): T }): boolean {
        return false;
    }

    /**
     * Searches for all components of the provided type attached to an active gameobject.
     * @param component 
     */
    public static findInstances<T extends Component>(component: { new(): T }): T[] {
        return [];
    }

    public static findInstance(component: Component) {
        
    }

    #gameObject: GameObject;
    
    /**
     * The game object this component is attached to. 
     */
    public get gameObject(): GameObject {
        return this.#gameObject;
    }

    public get transform(): Transform {
        return this.#gameObject.transform;
    }

    /**
     * Whether the component exists.
     */
    public get exists(): boolean {
        return true;
    }

}