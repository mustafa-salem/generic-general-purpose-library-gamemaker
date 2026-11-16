import { Behaviour } from "@gamemaker/game-objects/Behaviour";
import { Coroutine } from "@gamemaker/game-objects/Coroutine";

/**
 * 
 */
export abstract class MonoBehaviour extends Behaviour {

    protected "Create Event"?(): void;
    protected "Destroy Event"?(): void;
    protected "Clean Up Event"?(): void;
    protected "Game Start Event"?(): void;
    protected "Game End Event"?(): void;
    protected "Room Start Event"?(): void;
    protected "Room End Event"?(): void;
    protected "Begin Step Event"?(): void;
    protected "Step Event"?(): void;
    protected "End Step Event"?(): void;
    protected "Draw Event"?(): void;
    protected "Draw GUI Event"?(): void;
    protected "Collision Event"?(other: object): void;

    /**
     * "Start Event" is called once, after its "Create Event", but before calling its "Begin Step Event" for the first time.
     */
    protected "Start Event"?(): void | Coroutine;

    /*
    "user_event_0"
    "user_event_1"
    "alarm_0"
    "animation_end_event
    "outside_room_event"
    */

    /**
     * Starts a coroutine on this component.
     * @param coroutine The coroutine to start.
     */
    public startCoroutine(coroutine: Coroutine): void {
        
    }

}