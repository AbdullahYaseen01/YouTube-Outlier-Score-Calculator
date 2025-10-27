# YouTube Outlier Extension - Usage Guide

## ⚠️ Important: Where to Use This Extension

The extension only works on pages where **multiple videos are displayed** at once.

### ✅ WORKS ON THESE PAGES:

1. **Channel Videos Page** (Best option)
   - URL format: `https://www.youtube.com/@channelname/videos`
   - Example: `https://www.youtube.com/@MrBeast/videos`
   - Shows all videos in a grid

2. **YouTube Home Page**
   - URL: `https://www.youtube.com`
   - Shows recommended videos

3. **Search Results Page**
   - URL format: `https://www.youtube.com/results?search_query=...`
   - Shows search results in a grid

### ❌ DOES NOT WORK ON THESE PAGES:

1. **Video Watch Page**
   - URL format: `https://www.youtube.com/watch?v=...`
   - Only shows ONE video being played

2. **Channel Home/About Page**
   - URL format: `https://www.youtube.com/@channelname`
   - Not enough videos visible

---

## 📋 Step-by-Step Instructions

### Step 1: Go to a Channel's Videos Page
1. Open YouTube in your browser
2. Search for a YouTuber (e.g., "MrBeast")
3. Click on their channel
4. Click on the **"Videos" tab** at the top

### Step 2: Reload the Extension
1. Go to `chrome://extensions/`
2. Find "YouTube Outlier Score Calculator"
3. Click the **refresh icon** 🔄

### Step 3: Check Console for Messages
1. Press `F12` to open Developer Tools
2. Click the **Console** tab
3. You should see:
   ```
   [YouTube Outlier] Found X video elements
   [YouTube Outlier] Calculated scores for X videos
   [YouTube Outlier] ✅ Badges inserted successfully!
   ```

### Step 4: Look for Blue Badges
Blue badges (like "2.1x", "1.8x") should appear at the beginning of each video title

### Step 5: Test Filters
1. Click the extension icon
2. Try different filter buttons (2x, 5x, 10x)
3. Click "Reset Filter" to show all videos again

---

## 🔍 Debugging

If badges don't appear:

1. **Check the console** - What messages do you see?
2. **What page are you on?** - Make sure it's a channel videos page
3. **How many videos are visible?** - You need at least 10 videos for the calculation to work properly
4. **Is the extension enabled?** - Check `chrome://extensions/`

---

## 🎯 Quick Test

Try this specific page:
**https://www.youtube.com/@MrBeast/videos**

This is MrBeast's videos page and should have lots of videos with badges!

