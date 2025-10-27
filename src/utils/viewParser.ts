/**
 * Parses view count strings from YouTube into numbers
 * Handles various formats and languages
 */
export function parseViews(viewText: string): number {
  if (!viewText) return 0;

  // Remove whitespace and normalize
  const cleanText = viewText.trim().toLowerCase();

  // Handle formats like "521 k vues", "12.5M views", "500K", "1,234,567"
  // First, extract the number part and the unit
  const match = cleanText.match(/^([\d.,\s]+)\s*([kmb]?)/);
  
  if (!match) {
    // Try to extract any number from the text
    const numberMatch = cleanText.match(/[\d.,]+/);
    if (numberMatch) {
      return parseInt(numberMatch[0].replace(/[,.\s]/g, ''), 10) || 0;
    }
    return 0;
  }

  let numberStr = match[1].trim();
  const unit = match[2];

  // Remove commas and handle different decimal separators
  numberStr = numberStr.replace(/,/g, '').replace(/\s/g, '');
  
  let number = parseFloat(numberStr);
  
  if (isNaN(number)) return 0;

  // Convert based on unit
  switch (unit) {
    case 'k':
      return number * 1000;
    case 'm':
      return number * 1000000;
    case 'b':
      return number * 1000000000;
    default:
      return number;
  }
}
