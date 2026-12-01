type Input = Record<string, string[]>

export function parse(raw: string): Input {
    const input: Input = {}
    for (let line of raw.split("\n")) {
        const [from, ...to] = line.split(" ")
        input[from!.slice(0, -1)] = to
    }

    return input
}

type Stack = [node: string, path: string[]][]

export function partOne(input: Input) {
    return findPaths("you", input).length
}

export function parsePartTwo(raw: string) {
    const input: Input = {}
    for (let line of raw.split("\n")) {
        const [from, ...to] = line.split(" ")
        const fromTrimmed = from!.slice(0, -1)
        to!.forEach(node => {
            input[node] ??= []
            input[node].push(fromTrimmed)
        })
    }

    return input
}

export function partTwo(input: Input) {
    const dacPaths = findPaths('fft', input, 'dac')
    const fftPaths = findPaths('dac', input, 'fft')
    return fftPaths.join('\n')
}

function findPaths(start: string, input: Input, end = 'out'): string[][] {
    const finishedPaths: string[][] = []
    const stack: Stack = input[start]!.map(node => [node, [start]])
    while (stack.length) {
        const [node, path] = stack.shift()!
        if (path.includes(node)) continue

        const newPath = path.slice()
        newPath.push(node)

        if (node === end) {
            finishedPaths.push(newPath)
            continue
        }

        const next: Stack = input[node]?.map(node => [node, newPath]) ?? []
        stack.push(...next)
    }

    return finishedPaths
}