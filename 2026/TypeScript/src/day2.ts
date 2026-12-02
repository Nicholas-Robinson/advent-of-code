import { assert } from "./utils.ts"

type Input = number[][]

const valueLookup = ["r", "o", "y", "g", "b", "v"]

const distanceLookup = [
    // [r, o, y, g, b, v]
    [6, 1, 2, 3, 4, 5], // r
    [5, 6, 1, 2, 3, 4], // o
    [4, 5, 6, 1, 2, 3], // y
    [3, 4, 5, 6, 1, 2], // g
    [2, 3, 4, 5, 6, 1], // b
    [1, 2, 3, 4, 5, 6], // v
]

export function parse(raw: string): Input {
    return raw.split("\n").map(program => program.split("").map(code => valueLookup.indexOf(code)))
}

export function partOne(input: Input) {
    return input.map(solveProgram)
}

export function partTwo(input: Input) {
    return input.map(program => program.toSorted(sortProgram)).map(solveProgram)
}

const redLookup = distanceLookup[0]
function sortProgram(a: number, b: number) {
    const aCodeDistance = redLookup?.[a]
    assert(aCodeDistance !== undefined, "Something is wrong with the program")

    const bCodeDistance = redLookup?.[b]
    assert(bCodeDistance !== undefined, "Something is wrong with the program")

    return bCodeDistance - aCodeDistance
}

function solveProgram(program: number[]) {
    let colourIdx = 0,
        steps = 0

    for (const code of program) {
        const distance = distanceLookup[colourIdx]?.[code]
        assert(distance !== undefined, "Modulo the colour id to keep it in bounds")

        steps += distance
        colourIdx += distance
        colourIdx %= 6
    }

    return steps
}