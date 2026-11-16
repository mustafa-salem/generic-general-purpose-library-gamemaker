import { DisallowMultipleComponent } from "@gamemaker/Decorators/DisallowMultipleComponent";
import { Vector3 } from "../data-types/Vector3";
import { Component } from "@gamemaker/game-objects/Component";

/**
 * 
 */
@DisallowMultipleComponent
export class Transform extends Component {
    
    #position: Vector3 = new Vector3(0, 0, 0);
    #rotation: Vector3 = new Vector3(0, 0, 0);
    #scale: Vector3 = new Vector3(0, 0, 0);
    
    /**
     * The local position of the game object (relative to its parent).
     */
    public get position(): Vector3 {
       return this.#position;
    }
    
    public set position(position: Vector3) {
        this.#position.x = position.x;
        this.#position.y = position.y;
        this.#position.z = position.z;
    }

    /**
     * 
     */
    public get rotation(): Vector3 {
        return this.#rotation;
    }

    public set rotation(rotation: Vector3) {
        this.#rotation = rotation;
    }

    /**
     * 
     */
    public get scale(): Vector3 {
        return this.#scale;
    }

    public set scale(scale: Vector3) {
        this.#scale = scale;
    }

    /**
     * {@link https://en.wikipedia.org/wiki/Translation_(geometry) Translation}
     * moves the position of the transform relative to itself.
     * @param translation The translation vector.
     */
    public translate(translation: Vector3): void {
        this.position = Vector3.add(this.position, translation);
    }

    /**
     * {@link https://en.wikipedia.org/wiki/Rotation_(mathematics) Rotation}
     * Rotates the transform further.
     * @param rotation 
     */
    public rotate(rotation: Vector3): void {
        this.rotation = Vector3.add(this.rotation, rotation);
    }

}