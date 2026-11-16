import { Component } from "@gamemaker/game-objects/Component";

/**
 * The GameObject can only have one instance of this component attached.
 * @param target The Component class to decorate.
 */
export function DisallowMultipleComponent<T extends typeof Component>(target: T, context: ClassDecoratorContext): void {
    
}