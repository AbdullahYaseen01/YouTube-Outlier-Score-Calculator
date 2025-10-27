/**
 * Get color grade for outlier score badge
 * Based on the score value, returns appropriate CSS class
 */
export function getScoreColorClass(score: number): string {
  if (score >= 2.0) {
    return 'outlier-score-badge-high';
  } else if (score <= 0.5) {
    return 'outlier-score-badge-low';
  }
  return 'outlier-score-badge';
}

