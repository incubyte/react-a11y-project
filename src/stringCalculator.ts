export const  defaultSeprator : string = ","

export default function getStringSum(input: string, seprator: string = defaultSeprator): number {
    const trimmed = input.trim()

    if (trimmed.length === 0) {
        return 0;
    }

    const parsedSperator = seprator.trim().length ? seprator : defaultSeprator
    const numbers = trimmed.split(parsedSperator).map(num => {
        const value = Number(num.trim())

        if (!num.length || Number.isNaN(value)) {
            throw new Error("input is not a list of valid number")
        }

        return value
    })

    return numbers.reduce((acc, number) => acc += number, 0)
}