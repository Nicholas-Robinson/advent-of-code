export function assert(input: unknown, message: string): asserts input {
    if (!input) throw message
}