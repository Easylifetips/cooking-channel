# Easy Life Cooking - YouTube Channel Website

A professional website for your cooking YouTube channel built with HTML, CSS, and JavaScript.

## Features

✨ **Responsive Design** - Works perfectly on mobile, tablet, and desktop
🎥 **YouTube Integration** - Embedded video player for your videos
🎨 **Modern UI** - Beautiful gradient design with smooth animations
📱 **Mobile Friendly** - Optimized for all screen sizes
⚡ **Fast Loading** - Lightweight and optimized for performance
🔗 **Social Links** - Links to your YouTube and social media channels

## How to Use

### 1. **Update Your YouTube Channel Links**

Open `index.html` and replace `YOUR_CHANNEL_ID` with your actual YouTube channel ID:
- Find the Subscribe button section
- Replace `YOUR_CHANNEL_ID` with your channel ID

### 2. **Add Your Videos**

Edit `script.js` and replace the video IDs in the `videos` array:

```javascript
const videos = [
    {
        id: 'YOUR_VIDEO_ID_1',  // Replace with actual video ID
        title: 'Your Video Title',
        description: 'Your video description'
    },
    // Add more videos here
];
```

To get a YouTube video ID:
- Go to your video on YouTube
- Look at the URL: `youtube.com/watch?v=VIDEO_ID_HERE`
- Copy the `VIDEO_ID_HERE` part

### 3. **Enable GitHub Pages**

1. Go to your repository Settings → Pages
2. Under "Build and deployment"
3. Source: Select "Deploy from a branch"
4. Branch: Select **main** from the dropdown
5. Click Save
6. Your site will be live at: `https://Easylifetips.github.io/cooking-channel`

## File Structure

```
cooking-channel/
├── index.html       # Main website file
├── styles.css       # Website styling
├── script.js        # JavaScript for video loading
└── README.md        # This file
```

## Customization

### Change Colors

Edit the color values in `styles.css`:
- Orange/Red gradient: `#ff6b6b`, `#ee5a6f`
- Purple gradient: `#667eea`, `#764ba2`
- Pink/Red gradient: `#f093fb`, `#f5576c`

### Add More Sections

You can add more sections to `index.html` and style them in `styles.css`.

### Add Social Media Links

Update the social links in the Contact section of `index.html`.

## Tips

- Keep your video descriptions under 200 characters for best display
- Use high-quality thumbnail images (videos will use YouTube's thumbnails)
- Update the About section with your channel information
- Add links to your other social media platforms

## Support

For issues or questions:
1. Check the [GitHub Pages documentation](https://pages.github.com/)
2. Make sure your video IDs are correct
3. Ensure all files are properly uploaded to your repository

---

Made with ❤️ for cooking lovers everywhere!