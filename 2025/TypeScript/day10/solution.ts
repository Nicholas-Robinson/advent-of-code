type Machine = { goal: number, buttons: number[], powerRequirements: number[] }
type Input = Machine[]

export function parse(raw: string) {
    const lines = raw.split("\n")

    const machines: Machine[] = []
    for (const line of lines) {
        const parts = line.split(" ")

        const goalRaw = parts.shift()!.slice(1, -1)
        const powerRequirements = parts.pop()!.slice(1, -1).split(",").map(Number)
        const buttonsRaw = parts.map(button => button!.slice(1, -1).split(",").map(Number))

        let goal = 0
        for (let i = 0, end = goalRaw.length; i < end; ++i) {
            if (goalRaw[i] === "#") goal |= 1 << i
        }

        let buttons: number[] = []
        for (let i = 0, end = buttonsRaw.length; i < end; ++i) {
            let flag = 0
            for (let n of buttonsRaw[i]!) flag |= (1 << n)
            buttons.push(flag)
        }

        machines.push({ goal, buttons, powerRequirements })
    }

    return machines
}

export function partOne(input: Input) {
    // Done this so I can update part 2 that will most probably need power, and it shall not break part 1
    const inputSansPower = input.map(machine => ({
        ...machine,
        powerRequirements: Array(machine.powerRequirements.length).fill(Infinity),
    }))

    return input.map(depthFirstFind).reduce((a, b) => a + b)
}

export function partTwo(input: Input) {

}

type Stack = [button: number, state: number, depth: number]
function depthFirstFind({ goal, buttons, powerRequirements }: Machine) {
    const stack: Stack[] = buttons.map(button => [button, 0, 1])

    let death = 0
    while (stack.length || death++ < 1000) {
        const [button, state, depth] = stack.shift()!
        const test = state ^ button

        if (test === goal) return depth

        const next = buttons.map(button => [button, test, depth + 1] as Stack)
        stack.push(...next)
    }
}