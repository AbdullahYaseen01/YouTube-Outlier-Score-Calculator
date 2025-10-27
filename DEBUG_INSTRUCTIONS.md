# Extension Debugging Instructions

## Step-by-Step Troubleshooting

### Step 1: Reload the Extension in Chrome
1. Go to `chrome://extensions/`
2. Find "YouTube Outlier Score Calculator"
3. Click the **refresh/reload icon** (circular arrow) on the extension card
4. You should see it reload

### Step 2: Open Browser Console
1. Navigate to a **YouTube channel page** (e.g., go to any YouTuber's channel)
2. **Right-click** anywhere on the page
3. Click **"Inspect"** or press `F12`
4. Click the **"Console"** tab at the top

### Step 3: Check Console Messages
You should see messages like:
```
[YouTube Outlier] Content script loaded
[YouTube Outlier] DOM already loaded, calculating scores...
[YouTube Outlier] Starting score calculation...
[YouTube Outlier] Found X video elements
[YouTube Outlier] Video 0: "...title..." Views: XXXXX
[YouTube Outlier] Calculated scores for X videos
[YouTube Outlier] Badges inserted successfully
```

### Step 4: What to Look For
- **If you see "No videos found"**: The selectors might not match YouTube's current layout
- **If you see "Views: 0"**: The view extraction needs adjustment
- **If you see errors**: Check the red error messages in console

### Step 5: Test on Different Page Types
The extension should work on:
- **Channel "Videos" tab**: Should show badges on all videos
- **Home page**: Should show badges on video grid
- **Search results**: Should show badges on search results

### Common Issues

#### Issue: No badges appear on videos
**Solution**: Check console for messages. If "Found 0 video elements", YouTube may have changed their HTML structure.

#### Issue: Views showing as 0
**Solution**: The view extraction logic may need to be adjusted for your YouTube language.

#### Issue: Extension not loading
**Solution**: 
1. Check `chrome://extensions/` for errors
2. Click "Errors" under the extension card
3. Make sure extension is enabled (toggle is blue)

### Quick Fix: Manually Trigger
Open the browser console and type:
```javascript
// Check if content script loaded
console.log('Testing extension...');

// Manually trigger calculation
window.dispatchEvent(new Event('DOMContentLoaded'));
```

## Need More Help?
If the extension still doesn't work, please share:
1. Screenshot of the browser console
2. Any error messages
3. URL of the YouTube page you're testing on
4. Which YouTube page type (channel, home, search, etc.)

