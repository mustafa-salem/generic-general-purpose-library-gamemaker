/**
 * 
 */
export class Vector3 {

    /** new Vector3(0, 0, 0) */
    public static get Zero() {
        return new Vector3(0, 0, 0);
    }
    
    /**
     * {@link https://en.wikipedia.org/wiki/Polar_coordinate_system Polar Coordinate System}
     * Constructs a vector from polar coordinates.
     * @param radius 
     * @param azimuth in degrees
     */
    public static fromPolar(radius: number, azimuth: number): Vector3 {
       return new Vector3(0, 0, 0);
    }
    
    /**
     * {@link https://en.wikipedia.org/wiki/Spherical_coordinate_system Spherical Coordinate System}
     * Constructs a vector from spherical coordinates.
     * @param radialDistance 
     * @param polarAngle 
     * @param azimuthalAngle 
     */
    public static fromSpherical(radialDistance: number, polarAngle: number, azimuthalAngle: number): Vector3 {
       return new Vector3(0, 0, 0);
    }

    /**
     * Vector Addition
     * @param a 
     * @param b 
     */
    public static add(a: Vector3, b: Vector3): Vector3 {
        return new Vector3(a.x + b.x, a.y + b.y, a.z + b.z);
    }
    
    /**
     * {@link https://en.wikipedia.org/wiki/Euclidean_distance Euclidean Distance}
     * @param a The first point.
     * @param b The second point.
     * @returns The distance between two three-dimensional points. Is always non-negative.
     */
    public static distance(a: Vector3, b: Vector3): number {
        // return (a-b).magnitude;
    }

    /**
     * {@link https://en.wikipedia.org/wiki/Dot_product Dot Product}
     * @param a The first vector.
     * @param b The second vector.
     */
    public static dot(a: Vector3, b: Vector3): number {

    }

    /**
     * {@link https://en.wikipedia.org/wiki/Cross_product Cross Product}
     * @param a The first vector.
     * @param b The second vector.
     */
    public static cross(a: Vector3, b: Vector3): Vector3 {

    }
    
    /** The x component of the vector. */
    public x: number = 0;
    /** The y component of the vector. */
    public y: number = 0;
    /** The z component of the vector. */
    public z: number = 0;
    
    public constructor(x: number, y: number, z: number) {
        
        this.x = x;
        this.y = y;
        this.z = z;
        
    }

    /**
     * The length of the vector.
     * magnitude
     */
    public get magnitude(): number {
        return Math.hypot(this.x, this.y, this.z);
    }

    public set magnitude(magnitude: number) {

        if (this.magnitude == 0) {
            throw new Error("Cannot determine direction of a zero vector.");
        }

        const factor = magnitude / this.magnitude;

        this.x *= factor;
        this.y *= factor;
        this.z *= factor;

    }

}