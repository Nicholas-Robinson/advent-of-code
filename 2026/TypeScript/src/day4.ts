import { assert } from "./utils.ts"

type Barcode = string
type Input = Barcode[]
type Program = (() => string)[]

export function parse(raw: string): Input {
    return raw.split("\n")
}

export function partOne(input: Input) {
    return input.map(computeMinProgramLength).reduce((a, b) => a + b)
}

export function partTwo(input: Input) {
    return computeMinProgramLength(input.join(""))
}

function computeMinProgramLength(barcode: Barcode) {
    nextProgram: for (let programLen = 1; programLen <= barcode.length; programLen++) {
        const program: string[] = Array(programLen).fill("?")

        test: for (let i = 0; i < barcode.length; i++) {
            const code = barcode[i]
            if (code === "?") continue test

            const idx = i % programLen
            if (code === program[idx]) continue test

            if (program[idx] === "?") program[idx] = code ?? "?"
            if (code !== program[idx]) continue nextProgram
        }

        return programLen
    }

    return Infinity
}
