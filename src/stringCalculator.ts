export function add(numbers: string): number {
  if (!numbers) return 0;

  let delimiter = /,|\n/;
  let numString = numbers;

  // Check for custom delimiter
  if (numbers.startsWith('//')) {
    const delimiterEnd = numbers.indexOf('\n');
    const customDelimiter = numbers.substring(2, delimiterEnd);
    // Escape special regex characters
    const escapedDelimiter = customDelimiter.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    delimiter = new RegExp(escapedDelimiter);
    numString = numbers.substring(delimiterEnd + 1);
  }

  // Split by delimiter and process each string
  const numStrings = numString.split(delimiter);
  const numArray: number[] = [];
  const negatives: number[] = [];
  const invalidInputs: string[] = [];

  for (const str of numStrings) {
    const trimmed = str.trim();
    
    // Skip empty strings
    if (!trimmed) continue;
    
    // Parse the string to number
    const num = parseInt(trimmed, 10);
    
    // Check if it's a valid number
    if (isNaN(num)) {
      invalidInputs.push(trimmed);
      continue;
    }
    
    // Check for negative numbers
    if (num < 0) {
      negatives.push(num);
    } else {
      numArray.push(num);
    }
  }

  // Throw error if invalid inputs found
  if (invalidInputs.length > 0) {
    throw new Error(`Invalid input: ${invalidInputs.join(', ')}`);
  }

  // Throw error if negative numbers found
  if (negatives.length > 0) {
    throw new Error(`Negative numbers not allowed: ${negatives.join(', ')}`);
  }

  return numArray.reduce((sum, num) => sum + num, 0);
}