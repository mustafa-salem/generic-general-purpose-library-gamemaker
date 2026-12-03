import { Component } from "@gamemaker/game-objects/Component";

/**
 * Disallows more than one instance of the decorated Component type being attached to the same GameObject at the same time.
 */
export function DisallowMultipleComponent<T extends typeof Component>(target: T, context: ClassDecoratorContext): void {
    
}