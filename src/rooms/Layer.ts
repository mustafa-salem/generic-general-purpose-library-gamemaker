function gamemaker_layer() {
    layer_get_id()
}

function gamemaker_layer_exists() {
    return layer_exists(parameters.layer)
}

function gamemaker_layer_create() {
    layer_create(depth, [name])
}

function gamemaker_layer_destroy() {
    layer_destroy(layer_id)
}

function gamemaker_layer_get_elements() {
    return layer_get_all_elements(parameters.layer)
}

function gamemaker_layer_set_targetroom() {
    /// layer_set_target_room
}

function gamemaker_layer_get_objectinstances() {
    /// layer_instance_get_instance
}

export class Layer {

    /// get_elements

    /// get_objectinstances

    /** */
    public get isVisible(): boolean {
        return layer_get_visible();
    }

    public set isVisible(visible: boolean) {
        layer_set_visible();
    }

}