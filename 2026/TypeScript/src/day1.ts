import { assert } from "./utils.ts"

type Input = string[]

export function parse(raw: string): Input {
    return raw.split("\n")
}

export function partOne(input: Input) {
    return run(input, (a, b) => b - a)
}

export function partTwo(input: Input) {
    return run(input, (a, b) => a - b)
}

function run(input: Input, sort: (a: number, b: number) => number) {
    const counts: Record<string, number> = {}
    for (const id of input) {
        counts[id] ??= 0
        counts[id]++
    }

    const [first, second, third] = Object.entries(counts)
        .sort(([, a], [, b]) => sort(a, b))
        .slice(0, 3)
        .map(([id]) => parseInt(id))

    assert(first !== undefined, "Expected 3 IDs at this point")
    assert(second !== undefined, "Expected 3 IDs at this point")
    assert(third !== undefined, "Expected 3 IDs at this point")

    return first * second * third
}