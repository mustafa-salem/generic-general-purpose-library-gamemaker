import { Component } from "@gamemaker/game-objects/Component";

/**
 * 
 * @param component The component that is required.
 */
export function RequireComponent<T extends typeof Component>(component: T) {

    return function <T extends typeof Component>(target: T, context: ClassDecoratorContext): void {

    }

}