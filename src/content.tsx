import { Video, OutlierScore } from './types';
import { parseViews } from './utils/viewParser';
import { calculateAllOutlierScores, filterVideosByScore } from './utils/scoreCalculator';
import { getScoreColorClass } from './utils/colorGrading';

let outlierScores: OutlierScore[] = [];
let filteredScores: OutlierScore[] = [];
let currentFilter: number | null = null;

/**
 * Extracts video data from YouTube page
 */
function extractVideos(): Video[] {
  const videos: Video[] = [];
  
  // Try multiple selectors for different YouTube layouts
  const videoElements = document.querySelectorAll(
    'ytd-grid-video-renderer, ytd-rich-grid-media, ytd-video-renderer, ytd-compact-video-renderer, ytd-playlist-video-renderer'
  );
  
  console.log(`[YouTube Outlier] Found ${videoElements.length} video elements`);
  
  if (videoElements.length === 0) {
    console.log('[YouTube Outlier] No videos found. Make sure you are on:');
    console.log('[YouTube Outlier] - A channel\'s Videos tab');
    console.log('[YouTube Outlier] - YouTube home page');
    console.log('[YouTube Outlier] - Search results page');
    return [];
  }
  
  videoElements.forEach((element, index) => {
    try {
      // Find title element - try multiple selectors
      const titleElement = element.querySelector(
        '#video-title, a#video-title-link, ytd-grid-video-renderer #video-title, a#video-title, #video-title-link'
      ) as HTMLAnchorElement | HTMLElement;
      
      const title = titleElement?.textContent?.trim() || titleElement?.getAttribute('title') || '';
      
      if (!title) {
        console.warn(`[YouTube Outlier] Video ${index} has no title`);
        return;
      }
      
      // Find view count in various ways
      let viewText = '';
      let uploadDate = '';
      
      // Method 1: Look in metadata-line or ytd-video-meta-block
      const metadataContainer = element.querySelector(
        '#metadata-line, ytd-video-meta-block, #metadata, .ytd-video-meta-block'
      );
      
      if (metadataContainer) {
        const allSpans = metadataContainer.querySelectorAll('span');
        
        // First span usually contains views
        if (allSpans.length > 0) {
          viewText = allSpans[0].textContent || '';
        }
        
        // Second span usually contains upload date
        if (allSpans.length > 1) {
          uploadDate = allSpans[1].textContent || '';
        }
      }
      
      // Method 2: Look for text containing "views", "vues", etc.
      if (!viewText) {
        const elementText = element.textContent || '';
        const viewMatch = elementText.match(/([\d.,]+[KMB]?)\s*(?:views|vues|vista|visualiza)/i);
        if (viewMatch) {
          viewText = viewMatch[1];
        }
      }
      
      const viewsNumber = parseViews(viewText);
      
      console.log(`[YouTube Outlier] Video ${index}: "${title.substring(0, 40)}..." Views: ${viewsNumber}`);
      
      videos.push({
        title,
        views: viewText,
        viewsNumber,
        uploadDate,
        index,
        element: element as HTMLElement,
      });
    } catch (error) {
      console.error(`[YouTube Outlier] Error extracting video ${index}:`, error);
    }
  });
  
  console.log(`[YouTube Outlier] Successfully extracted ${videos.length} videos`);
  return videos;
}

/**
 * Inserts outlier score badge into video title
 */
function insertScoreBadge(videoElement: HTMLElement, score: number): void {
  const titleElement = videoElement.querySelector(
    '#video-title, a#video-title-link, span#video-title, a#video-title, #video-title-link'
  ) as HTMLElement;
  
  if (!titleElement) {
    console.warn('[YouTube Outlier] No title element found for badge insertion');
    return;
  }
  
  // Check if badge already exists
  const existingBadge = videoElement.querySelector('.outlier-score-badge');
  if (existingBadge) {
    existingBadge.remove();
  }
  
  // Create badge element
  const badge = document.createElement('span');
  badge.className = `outlier-score-badge ${getScoreColorClass(score)}`;
  badge.textContent = `${score.toFixed(1)}x`;
  
  // Insert badge at the beginning of the title
  titleElement.insertBefore(badge, titleElement.firstChild);
}

/**
 * Main function to calculate and display scores
 */
function calculateAndDisplayScores(): void {
  console.log('[YouTube Outlier] Starting score calculation...');
  
  const videos = extractVideos();
  
  if (videos.length === 0) {
    console.log('[YouTube Outlier] No videos found on this page');
    return;
  }
  
  console.log(`[YouTube Outlier] Calculating outlier scores for ${videos.length} videos...`);
  
  // Calculate outlier scores
  outlierScores = calculateAllOutlierScores(videos);
  
  console.log(`[YouTube Outlier] Calculated scores:`, outlierScores.map(item => ({
    title: item.video.title.substring(0, 40),
    score: item.score.toFixed(2) + 'x'
  })));
  
  // If there's an active filter, apply it
  if (currentFilter !== null) {
    applyFilter(currentFilter);
  } else {
    // Display all scores
    outlierScores.forEach(item => {
      if (item.video.element) {
        insertScoreBadge(item.video.element, item.score);
      }
    });
    console.log('[YouTube Outlier] ✅ Badges inserted successfully!');
  }
}

/**
 * Applies filter to videos
 */
function applyFilter(threshold: number): void {
  currentFilter = threshold;
  filteredScores = filterVideosByScore(outlierScores, threshold);
  
  console.log(`[YouTube Outlier] Filtering: showing ${filteredScores.length} videos above ${threshold}x`);
  
  // Remove all badges first
  document.querySelectorAll('.outlier-score-badge').forEach(badge => {
    badge.remove();
  });
  
  // Hide all videos first
  outlierScores.forEach(item => {
    if (item.video.element) {
      const container = item.video.element.closest('ytd-grid-video-renderer, ytd-rich-grid-media, ytd-video-renderer');
      if (container) {
        (container as HTMLElement).style.display = 'none';
      }
    }
  });
  
  // Show only filtered videos
  filteredScores.forEach(item => {
    if (item.video.element) {
      const container = item.video.element.closest('ytd-grid-video-renderer, ytd-rich-grid-media, ytd-video-renderer');
      if (container) {
        (container as HTMLElement).style.display = '';
      }
      insertScoreBadge(item.video.element, item.score);
    }
  });
}

/**
 * Resets filter and shows all videos
 */
function resetFilter(): void {
  currentFilter = null;
  
  console.log('[YouTube Outlier] Resetting filter');
  
  // Remove all badges
  document.querySelectorAll('.outlier-score-badge').forEach(badge => {
    badge.remove();
  });
  
  // Show all videos
  document.querySelectorAll('ytd-grid-video-renderer, ytd-rich-grid-media, ytd-video-renderer').forEach(video => {
    (video as HTMLElement).style.display = '';
  });
  
  // Re-display all scores
  outlierScores.forEach(item => {
    if (item.video.element) {
      insertScoreBadge(item.video.element, item.score);
    }
  });
}

/**
 * Listen for messages from popup
 */
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === 'filter') {
    applyFilter(message.threshold);
    sendResponse({ success: true });
  } else if (message.action === 'reset') {
    resetFilter();
    sendResponse({ success: true });
  }
  return false; // Synchronous handling
});

// Initialize when page loads
console.log('[YouTube Outlier] Content script loaded');

// Run immediately if DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    console.log('[YouTube Outlier] DOM loaded, calculating scores...');
    setTimeout(calculateAndDisplayScores, 1000);
  });
} else {
  console.log('[YouTube Outlier] DOM already loaded, calculating scores...');
  setTimeout(calculateAndDisplayScores, 1000);
}

// Recalculate when page changes (YouTube is a SPA)
let lastVideoCount = 0;
const observer = new MutationObserver(() => {
  const currentVideoCount = document.querySelectorAll(
    'ytd-grid-video-renderer, ytd-rich-grid-media, ytd-video-renderer'
  ).length;
  
  if (currentVideoCount > lastVideoCount && currentVideoCount > 0) {
    lastVideoCount = currentVideoCount;
    console.log('[YouTube Outlier] Page changed, recalculating...');
    setTimeout(calculateAndDisplayScores, 500);
  }
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
});

console.log('[YouTube Outlier] Mutation observer started');
