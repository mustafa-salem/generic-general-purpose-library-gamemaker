/**
 * 
 */
export class Random {

    /**
     * Randomly returns a sign.
     */
    public static get sign(): -1 | 1 {
        return Random.choose([-1, 1]);
    }

    /**
     *  Returns a random element from the array.
     */
    public static choose<T>(array: T[]): T {
        const index = Math.floor(Math.random() * array.length);
        return array[index];
    }

    /**
     * @param a One bound of the range, inclusive.
     * @param b Other bound of the range, inclusive.
     * @returns A random number in the specified range.
     */
    public static range(a: number, b: number): number {
        const minimum = Math.min(a, b);
        const maximum = Math.max(a, b);
        const range = Math.abs(maximum - minimum);
        return minimum + Math.random() * range;
    }

    /**
     * Random integer between the two provided numbers inclusive.
     */
    public static integer(a: number, b: number): number {
        const minimum = Math.min(a, b);
        const maximum = Math.max(a, b);
        const range = Math.abs(maximum - minimum);
        return Math.floor(1 + minimum + Math.random() * range);
    }

    /**
     * Shuffles array in place.
     */
    public static shuffle<T>(array: T[]): void {
        return;
    }

    /**
     * 
     */
    public static toShuffled<T>(array: T[]): T[] {
        return array;
    }

    // sample

    /**
     * repeatable, sample, population, weight
     * weights The probabilities to choose an option.
     * k=1 The number of elements to choose.
     */
    public static weightedChoice() {

    }
    
    /**
     * Checks whether a random event with a certain percentage likelyhood should happen.
     */
    public static chance(probability: number): boolean {
        return Math.random() < probability; 
    }

}