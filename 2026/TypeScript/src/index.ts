import { readdirSync, readFileSync } from "node:fs"
import { assert } from "./utils.ts"

type Inputs = ReturnType<typeof readInput>

const [day, filter] = process.argv.slice(2)
if (!day) {
    throw "Call with a day like `bun index.ts 1`"
}

await run(parseInt(day), filter)

async function run(day: number, filter?: string) {
    const { parse, partOne, partTwo } = await import(`./day${day}.ts`)
    const inputs = readInput(day, parse)

    const results: Result[] = []
    runExperiment("one", results, inputs, partOne, filter)
    runExperiment("two", results, inputs, partTwo, filter)

    console.table(results)
}

function runExperiment(name: string, results: Result[], inputs: Inputs, fn?: (input: any) => string, filter?: string) {
    if (!fn) return
    if (filter && filter !== name) return

    const result: Record<string, any> = {}
    for (const { tag, input } of inputs) {
        const timer = `${name} :: ${tag}`
        console.time(timer)

        result[tag] = fn(input)

        console.timeEnd(timer)
    }

    results.push(result)
}

function readInput(day: number, parse: ((str: string) => any) | undefined) {
    return readdirSync(`../../input`)
        .filter(name => name.startsWith(`day${day}`))
        .map(file => {
            const input = read(file, parse)

            const [, tag] = file.split(".")
            assert(tag, "Input file names should take the form dayN.tag.txt")

            return { tag, input }
        })
}

function read(inputFile: string, parse: ((str: string) => any) | undefined) {
    try {
        const raw = readFileSync(`../../input/${inputFile}`).toString()
        if (!raw) return undefined
        return parse?.(raw) ?? raw
    } catch {
        return undefined
    }
}

class Result {
    constructor(
        public Sample?: string,
        public Full?: string,
    ) {}
}