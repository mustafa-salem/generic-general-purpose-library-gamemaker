/**
 * A utility class providing time information from GameMaker.
 */
export class Time {
    
    /**
     * Fixed Seconds per Frame
     */
    static fixedDeltaTime = game_get_speed(gamespeed_microseconds) * 0.000001;

    /**
     * Fixed Unscaled Seconds per Frame
     */
    static fixedUnscaledDeltaTime = game_get_speed(gamespeed_microseconds) * 0.000001;
   
}