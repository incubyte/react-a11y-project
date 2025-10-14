
export default function getStringSum(input: string, delimiter: string = ','): number {
    const trimmed = input.trim()

    if (trimmed.length === 0) {
        return 0;
    }

    const numbers = trimmed.split(delimiter).map(num => {
  
        return Number(num)
    })

    return numbers.reduce((acc, number) => acc += number, 0)
}