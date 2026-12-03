type Input = string[][]

export function parse(raw: string): Input {
    return raw.split("\n\n").map(grid => {
        return grid.split("\n")
    })
}

export function partOne(input: Input) {
    return input.map(grid => countSquares(grid, false))
}

export function partTwo(input: Input) {
    return input.map(grid => countSquares(grid, true))
}

function countSquares(grid: string[], canRotate: boolean) {
    const gridSize = grid.length

    let cnt = 0
    for (let row = 0; row < gridSize; row++) {
        for (let cell = 0; cell < gridSize; cell++) {
            for (let offset = 1; offset <= (gridSize - cell); offset++) {
                for (let dip = 0; dip < (canRotate ? offset : 0); dip++) {
                    if (isSquare(grid, row, cell, offset, dip)) cnt++
                }
            }
        }
    }

    return cnt
}

function isSquare(grid: string[], row: number, cell: number, offset: number, dip: number) {
    // Top-left corner moves to the right on rotation
    const tl = grid[row]?.[cell + dip] === "#"
    // Top-right corner moves down on rotation
    const tr = grid[row + dip]?.[cell + offset] === "#"
    // Bottom-left corner moves up on rotation
    const bl = grid[row - dip + offset]?.[cell] === "#"
    // Bottom-left corner moves left on rotation
    const br = grid[row + offset]?.[cell - dip + offset] === "#"

    return tl && tr && bl && br
}
