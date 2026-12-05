import * as Buffer from "node:buffer"
import { assert } from "./utils.ts"

type Buffer = number[]
type Step = (buffer: Buffer) => Buffer
type Input = Step[]

export function parse(raw: string): Input {
    return raw.split(" ").map(parseCode)
}

export function partOne(input: Input) {
    const programs: Step[][] = []
    for (const stepA of input) {
        programs.push([stepA])
        for (const stepB of input) {
            programs.push([stepA, stepB])
            for (const stepC of input) {
                programs.push([stepA, stepB, stepC])
            }
        }
    }

    return Array.from(new Set(programs.map(runProgram)))
        .reduce((a, b) => a + b)
}

export function partTwo(input: Input) {
    const allResults = new Set<number>([0])

    let prevSize: number
    do {
        prevSize = allResults.size
        for (const step of input) {
            for (const buffer of allResults) {
                const result = step(fromNumber(buffer))
                allResults.add(toNumber(result))
            }
        }
    } while (prevSize != allResults.size)

    return Array.from(allResults)
        .reduce((a, b) => a + b)
}


function runProgram(program: Step[]) {
    const result = program.reduce((buffer, step) => step(buffer), [0])
    return toNumber(result)
}

function parseCode(code: string) {
    const op = code.slice(1, code.length - 1)

    return (buffer: Buffer) => {
        if (op === "bksp") {
            buffer.pop()

        } else if (op === "oct") {
            const n = parseInt(toNumber(buffer).toString(8))
            buffer = apply(buffer, fromNumber(n))

        } else if (op.startsWith("*")) {
            const a = parseInt(op.slice(1))
            const b = toNumber(buffer)
            buffer = apply(buffer, fromNumber(a * b))

        } else if (op.startsWith("/")) {
            const a = parseInt(op.slice(1))
            const b = toNumber(buffer)
            buffer = apply(buffer, fromNumber(Math.floor(b / a)))

        } else if (op.includes("->")) {
            const [from, to] = op.split("->").map(n => parseInt(n))
            assert(from !== undefined && to !== undefined, "Semantics is broken")
            buffer = apply(buffer, buffer.map(a => a === from ? to : a))

        } else if (buffer.length < 4) {
            if (buffer.length === 1 && buffer[0] === 0) buffer.pop()
            buffer.push(parseInt(op))
        }

        return zero(buffer)
    }
}

function zero(buffer: Buffer) {
    return buffer.length === 0 ? [0] : buffer
}

function apply(buffer: Buffer, update: Buffer) {
    return update.length > 4 ? buffer : update
}

function toNumber(buffer: Buffer) {
    const offset = buffer.length - 1
    return buffer.reduce((num, digit, index) => {
        return num + (digit * (10 ** (offset - index)))
    }, 0)
}

function fromNumber(num: number) {
    const buffer: Buffer = []
    while (num > 0) {
        buffer.unshift(num % 10)
        num = Math.floor(num / 10)
    }
    return zero(buffer)
}