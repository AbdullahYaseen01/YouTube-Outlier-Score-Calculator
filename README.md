# YouTube Outlier Score Calculator

[![GitHub stars](https://img.shields.io/github/stars/AbdullahYaseen01/YouTube-Outlier-Score-Calculator)](https://github.com/AbdullahYaseen01/YouTube-Outlier-Score-Calculator/stargazers)
[![GitHub forks](https://img.shields.io/github/forks/AbdullahYaseen01/YouTube-Outlier-Score-Calculator)](https://github.com/AbdullahYaseen01/YouTube-Outlier-Score-Calculator/network/members)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

A Chrome extension that analyzes videos on YouTube channel pages and displays outlier scores for each video. The outlier score indicates how a video's view count compares to the median of its neighboring videos (5 before and 5 after).

## Features

- **Automatic Score Calculation**: Displays outlier scores on all videos when viewing a YouTube channel
- **Visual Badges**: Blue pill-shaped badges showing scores (e.g., "2.1x") at the beginning of each video title
- **Smart Filtering**: Filter videos by outlier thresholds (>2x, >5x, >10x median)
- **Edge Case Handling**: 
  - Handles videos near the beginning/end of the channel
  - Works with different view formats (1.2k, 12M, etc.)
  - Supports multiple YouTube languages
  - Handles videos with no views or missing data
- **Sorted Results**: Filtered videos are sorted by score in descending order

## Installation

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Build Steps

1. Install dependencies:
```bash
npm install
```

2. Build the extension:
```bash
npm run build
```

3. Load the extension in Chrome:
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the `dist` folder

## Usage

1. Navigate to any YouTube channel page
2. The extension will automatically calculate and display outlier scores on all videos
3. Click the extension icon to open the popup
4. Use the filter buttons to show only videos above certain thresholds
5. Click "Reset Filter" to show all videos again

## How It Works

### Outlier Score Formula

The outlier score for a video is calculated as:

```
video_outlier_score = video_views / median views of 10 surrounding videos
```

The 10 surrounding videos consist of:
- 5 videos posted before the target video
- 5 videos posted after the target video

If there aren't enough videos on one side, more videos are taken from the other side to maintain exactly 10 videos (or all available videos if less than 10).

### Edge Cases

- **Beginning/End of Channel**: If there aren't 5 videos before or after, extra videos are taken from the other side
- **Less than 10 total videos**: Calculates with all available videos
- **View formats**: Handles various formats like "1.2k", "12M", "500K", "1B" in multiple languages
- **No views**: Videos with 0 views are excluded from calculations
- **Member-only/Scheduled**: Videos without view counts are handled gracefully

## Technologies

- **React**: UI framework for the popup
- **TypeScript**: Type-safe JavaScript
- **Vite**: Fast build tool
- **Chrome Extensions API**: Manifest V3

## Project Structure

```
youtube-outlier-extension/
├── src/
│   ├── content.tsx          # Content script injected into YouTube pages
│   ├── popup.tsx            # Popup UI component
│   ├── types.ts             # TypeScript type definitions
│   └── utils/
│       ├── viewParser.ts    # Parses view count strings
│       ├── scoreCalculator.ts  # Calculates outlier scores
│       └── colorGrading.ts  # Determines badge color based on score
├── dist/                    # Built extension (generated)
├── manifest.json            # Chrome extension manifest
├── content.css             # Styles for the outlier badges
├── popup.html              # Popup HTML file
└── package.json            # Project dependencies
```

## Development

```bash
# Development mode (with hot reload)
npm run dev

# Build for production
npm run build
```

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - see LICENSE file for details

## Author

**Abdullah Yaseen**

- GitHub: [@AbdullahYaseen01](https://github.com/AbdullahYaseen01)
- Repository: [YouTube-Outlier-Score-Calculator](https://github.com/AbdullahYaseen01/YouTube-Outlier-Score-Calculator)

## Acknowledgments

- Built with React, TypeScript, and Vite
- Chrome Extensions Manifest V3

