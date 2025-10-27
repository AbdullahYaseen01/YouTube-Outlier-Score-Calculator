import { Video, OutlierScore } from '../types';
import { parseViews } from './viewParser';

/**
 * Calculates the median of an array of numbers
 */
export function calculateMedian(numbers: number[]): number {
  if (numbers.length === 0) return 0;
  
  const sorted = [...numbers].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);

  return sorted.length % 2 === 0
    ? (sorted[mid - 1] + sorted[mid]) / 2
    : sorted[mid];
}

/**
 * Gets surrounding videos for a given index
 * Returns 10 videos total (5 before, 5 after) or as many as available
 */
export function getSurroundingVideos(videos: Video[], index: number): Video[] {
  const totalVideos = videos.length;
  
  if (totalVideos === 0) return [];
  
  const targetCount = 10;
  const surroundingVideos: Video[] = [];
  
  // Try to get 5 before and 5 after
  let beforeCount = Math.min(5, index);
  let afterCount = Math.min(5, totalVideos - index - 1);
  
  // If we don't have enough on one side, take more from the other
  if (beforeCount + afterCount < targetCount) {
    const needed = targetCount - (beforeCount + afterCount);
    
    if (beforeCount < 5 && afterCount < 5) {
      // We're near the edges, take what we can
      beforeCount = Math.min(index, beforeCount + needed);
    } else if (beforeCount < 5) {
      // Not enough videos before, take more from after
      afterCount = Math.min(totalVideos - index - 1, afterCount + needed);
    } else {
      // Not enough videos after, take more from before
      beforeCount = Math.min(index, beforeCount + needed);
    }
  }
  
  // Add videos before
  for (let i = index - beforeCount; i < index; i++) {
    if (i >= 0) surroundingVideos.push(videos[i]);
  }
  
  // Add videos after
  for (let i = index + 1; i <= index + afterCount; i++) {
    if (i < totalVideos) surroundingVideos.push(videos[i]);
  }
  
  return surroundingVideos;
}

/**
 * Calculates outlier score for a single video
 */
export function calculateOutlierScore(video: Video, videos: Video[]): number {
  if (videos.length === 0) return 0;
  
  const surroundingVideos = getSurroundingVideos(videos, video.index);
  
  if (surroundingVideos.length === 0) return 0;
  
  const surroundingViews = surroundingVideos.map(v => v.viewsNumber).filter(views => views > 0);
  
  if (surroundingViews.length === 0) return 0;
  
  const median = calculateMedian(surroundingViews);
  
  if (median === 0) return 0;
  
  return video.viewsNumber / median;
}

/**
 * Calculates outlier scores for all videos
 */
export function calculateAllOutlierScores(videos: Video[]): OutlierScore[] {
  return videos.map(video => ({
    video,
    score: calculateOutlierScore(video, videos),
  }));
}

/**
 * Filters videos by outlier score threshold
 */
export function filterVideosByScore(
  scores: OutlierScore[],
  threshold: number
): OutlierScore[] {
  return scores
    .filter(item => item.score > threshold)
    .sort((a, b) => b.score - a.score);
}

