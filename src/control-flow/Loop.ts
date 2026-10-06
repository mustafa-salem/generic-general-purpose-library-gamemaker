export class Loop {

    static repeat(times: number, method: () => void) {
        for (let i = 0; i < times; i++) {
            method();
        }
    }

}