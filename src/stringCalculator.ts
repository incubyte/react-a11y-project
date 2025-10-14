export default function getStringSum(input: string, delimiter: string = ','): number {
    const trimmed = input.trim()

    if (trimmed.length === 0) {
        return 0;
    }

    const numbers = trimmed.split(delimiter).map(num => {
        const value = Number(num.split(" "))
        if (Number.isNaN(value)) {
            throw new Error("input is not a list of valid number")
        }

        return value
    })

    return numbers.reduce((acc, number) => acc += number, 0)
}