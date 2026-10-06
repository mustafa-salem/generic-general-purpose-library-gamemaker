import { Vector2 } from "@gamemaker/data-types/Vector2";
import { Colour } from "@gamemaker/input-output/Colour";

/**
 * {@link https://manual.gamemaker.io/monthly/en/GameMaker_Language/GML_Reference/Cameras_And_Display/The_Game_Window/The_Game_Window.htm The Game Window}
 */
export class Window {

    /**
     * This function is used to change the caption of the game window.
     * NOTE: The window caption is independent of the current room even though the GameMaker manual claims otherwise.
     */
    public static set caption(caption: string) {

        window_set_caption(caption);

    }

    /**
     * 
     */
    public static get backgroundColour(): Colour {

        return window_get_colour();

    }

    /**
     * 
     */
    public static set backgroundColour(colour: Colour) {

        window_set_colour(colour);

    }

    /**
     * Returns whether the game window is in fullscreen mode.
     */
    public static get fullscreen(): boolean {

        return window_get_fullscreen();

    }

    /**
     * 
     */
    public static set fullscreen(fullscreen: number) {

        window_set_fullscreen(fullscreen);

    }

    /**
     * **NOTE:** If you have resized the game window in the current step, by switching from full screen to windowed or using window_set_size(), this function should be called at least 10 steps later.
     */
    public static center(): void {

        window_center();
        return;
        /// CallLater({ delay_frames: 1, callback : window_center });
        /// do this manually to avoid delay
        /// window_set_position(x, y)

    }

    /**
     * 
     */
    public get position(): Vector2 {

        const x = window_get_x();
        const y = window_get_y();

        return new Vector2(x, y);

    }

    /**
     * 
     */
    public set position(position: Vector2) {

        window_set_position(position.x, position.y);

    }

    /**
     * 
     */
    public static get dimensions(): Vector2 {

        const x = window_get_width();
        const y = window_get_height();

        return new Vector2({ x, y });

    }

    /**
     * 
     */
    public static set dimensions(dimensions: Vector2) {

        window_set_size(dimensions.x, dimensions.y);

    }

    /**
     * 
     */
    public static set minimumDimensions(dimensions: Vector2) {

        window_set_min_width(dimensions.x);

        window_set_min_height(dimensions.y);

    }

    /**
     * 
     */
    public static set maximumDimensions(dimensions: Vector2) {

        window_set_max_width(dimensions.x);

        window_set_max_height(dimensions.y);

    }

    /**
     * This function is used to get the aspect ratio of the current game window.
     */
    public static get aspectRatio(): number {

        return (Window.dimensions.x / Window.dimensions.y);

    }

}