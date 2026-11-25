/**
 * Track whether variables have been set in Blocks, JavaScript, or Python
 */
//% color="#4C97FF" weight=100 icon="\uf187" block="Var Tracker"
namespace varTracker {
    let keys: string[] = []
    let values: any[] = []

    /**
     * Set a tracked variable to a number, text, or boolean
     */
    //% block="set %name to %value"
    //% name.defl="score"
    //% weight=100
    export function setVar(name: string, value: any): void {
        let index = keys.indexOf(name)
        if (index == -1) {
            keys.push(name)
            values.push(value)
        } else {
            values[index] = value
        }
    }

    /**
     * Check if a tracked variable has been set before
     */
    //% block="is %name set?"
    //% name.defl="score"
    //% weight=95
    export function isSet(name: string): boolean {
        return keys.indexOf(name) != -1
    }

    /**
     * Get a tracked number (returns 0 if unset)
     */
    //% block="get number %name"
    //% name.defl="score"
    //% weight=90
    export function getNumber(name: string): number {
        let index = keys.indexOf(name)
        return index == -1 ? 0 : values[index]
    }

    /**
     * Get tracked text (returns empty string if unset)
     */
    //% block="get text %name"
    //% name.defl="player"
    //% weight=85
    export function getText(name: string): string {
        let index = keys.indexOf(name)
        return index == -1 ? "" : values[index]
    }

    /**
     * Get a tracked boolean (returns false if unset)
     */
    //% block="get boolean %name"
    //% name.defl="ready"
    //% weight=80
    export function getBoolean(name: string): boolean {
        let index = keys.indexOf(name)
        return index == -1 ? false : values[index]
    }

    /**
     * Clear a tracked variable so it becomes unset again
     */
    //% block="unset %name"
    //% name.defl="score"
    //% weight=70
    export function unsetVar(name: string): void {
        let index = keys.indexOf(name)
        if (index != -1) {
            keys.removeAt(index)
            values.removeAt(index)
        }
    }

    /**
     * Clear all tracked variables
     */
    //% block="unset all variables"
    //% weight=60
    export function unsetAll(): void {
        keys = []
        values = []
    }
}
