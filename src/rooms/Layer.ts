/**
 * 
 */
export class Layer {

    public static findWithName(name: string): Layer {
        return new Layer();
    }

    /**
     * 
     * @param layer 
     */
    public static destroy(layer: Layer): void {
        layer_destroy(layer_id);
    }

    /// get_elements

    /// get_objectinstances

    public name: string = "";

    /**
     * 
     */
    public get isVisible(): boolean {
        return layer_get_visible();
    }

    public set isVisible(visible: boolean) {
        layer_set_visible(visible);
    }

}