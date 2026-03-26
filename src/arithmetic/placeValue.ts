/**
 * Extracts the digit at a given place (power of ten) from a number.
 * @param number - The number.
 * @param place - The place index: 0 = units, 1 = tens, -1 = tenths, etc.
 * @returns The digit at that place.
 */
export async function digitAtPlace(number: number, place: number): Promise<number> {
  const factor = Math.pow(10, place);
  const shifted = Math.floor(Math.abs(number) / factor);
  return shifted % 10;
}

/**
 * Splits a number into its integer and fractional parts.
 * @param number - The number.
 * @returns Object with integerPart and decimalPart (decimalPart is a number with up to 10 decimal places).
 */
export async function splitNumber(number: number): Promise<{ integerPart: number; decimalPart: number }> {
  const integerPart = Math.trunc(number);
  const decimalPart = parseFloat((number - integerPart).toFixed(10));
  return { integerPart, decimalPart };
}
