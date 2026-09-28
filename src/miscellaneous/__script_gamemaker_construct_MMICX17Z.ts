
/*

construct_object
gamemaker_constructinstance_set_visible
gamemaker_constructinstance_set_creationcode
gamemaker_construct_set_constructor

*/

function gamemaker_construct(argument0) {
    static __context = __gamemaker_construct_context();
    return __context["constructs"][argument0];
}

class GameMakerConstruct {

    /// This function is used to get count of all instances of a construct.
    public get instancecount(): number {
        var _construct;
        var _instancecount = 0;
        with (construct_object) {
            /// variable_instance_exists(this, "#constructinstance")
            if (this["#constructinstance"].get_construct() == _construct) {
                _instancecount++;
            }
        }
        return _instancecount;
    }
    
    static attach_eventhandler(parameters = {}) {
        return this;
    };

    static instantiate(parameters = {}) {
        var _instance = new GameMakerConstructInstance()
        /// variables
        var _variables
        for (let i = 0; i < <expression>; i++) {
            _instance[""] = _variable
        }
        return _instance
    }

    static get_variable(parameters = {}) {
        return _return
    }

    static set_variable(parameters = {}) {
        return _return
    }

    /// Events
    private.eventhandlers = get_construct().private.eventhandlers

    trigger_event    = method(this, eventtarget_trigger_event)
    eventtarget_get_eventhandler = method(this, eventtarget_get_eventhandler)
    attach_eventhandler = method(this, eventtarget_attach_eventhandler)
    
}

function gamemaker_constructinstance_movetowards_position(parameters = {}) {
    var _instance = gamemaker_object_instantiate(x, y, obj_move_to_point)
    _instance.target = id
    _instance.movex = argument0
    _instance.movey = argument1
    _instance.movemax = argument2
    return _instance;
}

/**
 * obj_move_to_point
 */
export class obj_move_to_point extends MonoBehaviour {

    protected override "Create Event"(): void {
        target = 923
        moved = 0
        movetimer = 0
        movex = 0
        movey = 0
        movemax = 10
        charmarker = 0
    }
    
    protected override "Step Event"(): void {
        if (!instance_exists(target)) {
            GameObject.destroy(this.gameObject);
            return;
        }
        if (moved == false) {
            x = target.x
            y = target.y
            dist = distance_to_point(movex, movey)
            dir = point_direction(x, y, movex, movey)
            amt = (dist / movemax)
            xadd = lengthdir_x(amt, dir)
            yadd = lengthdir_y(amt, dir)
            moved = true
        }
        target.x += xadd
        target.y += yadd
        if (target.object_index == obj_actor) {
            target.fake_speed = amt
            target.fake_direction = dir
        }
        movetimer += 1
        target.x = Interpolation.lerp(x, movex, (movetimer / movemax))
        target.y = Interpolation.lerp(y, movey, (movetimer / movemax))
        if (movetimer >= movemax) {
            if (target.object_index == obj_actor)
                target.fake_speed = 0
            if (charmarker == 1)
                target.fun = false
            if (charmarker == 2) {
                with (target) {
                    follow = 1
                    fun = false
                    scr_caterpillar_interpolate()
                }
            }

            GameObject.destroy(this.gameObject);
            return;

        }

        if (target == obj_move_to_point) {
            GameObject.destroy(this.gameObject);
            return;
        }

    }
    
}

function gamemaker_constructinstance_reconfigure(parameters = {}) {
    var _instances = <expression>
    for (let i = 0; i < _instances.length; i++) {
        var _instance = _instances[i]
        _instance.reconfigure(parameters)
    }
}

class GameMakerConstructInstance {

    /// <description>
    this.get_object_instance = gamemaker_constructinstance_get_object_instance

    /// <description>
    this.get_object_instance_handle = gamemaker_constructinstance_get_object_instance_handle
    
    public set position(position: Vector2) {
        parameters.instance = this
        gamemaker_constructinstance_set_position(parameters)
        return this
    }

    static get_tags() {
        var _tags = private.tags
        return _tags
    }

    static set_tags(parameters = {}) {
        return this
    }

    static add_tags(parameters = {}) {
        return this
    }

    static remove_tags(parameters = {}) {
        return this
    }

    static has_tags(parameters = {}) {
        var _has_tags = false
        return _has_tags
    }

    static hasany_tag(parameters = {}) {
        var _hasany_tag = false
        return _hasany_tag
    }

    static get_tagcount(parameters = {}) {
        var _tagcount = 0
        return _tagcount
    }

     */
    /// Events
     */
    this["#eventhandlers"] = variable_clone(get_construct()["#eventhandlers"])

    trigger_event    = method(this, GameMakerConstruct.trigger_event)
    get_eventhandler = method(this, GameMakerConstruct.get_eventhandler)
    attach_eventhandler = method(this, GameMakerConstruct.attach_eventhandler)

}