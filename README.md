# Daily Photo Gallery

A modern, dynamic website showcasing daily images from NASA's Astronomy Picture of the Day (APOD), BBC News in Pictures, National Geographic, Unsplash, Pexels, Pixabay, Getty Images, and other top photography sources.

## Features

- **Dynamic Image Loading**: Automatically fetches and displays the latest photos from 7+ sources
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **Interactive Gallery**: Click any photo to view it in a beautiful modal with full details
- **Advanced Filtering**: Filter photos by source (NASA, BBC, Nat Geo, Unsplash, Pexels, Pixabay, Getty)
- **Search Functionality**: Search photos by title or description
- **Auto-Refresh**: Content updates automatically every hour
- **Keyboard Navigation**: Use arrow keys to navigate between photos in modal view
- **High Photo Count**: 20+ photos per source for rich content variety

## Image Sources

### NASA (APOD)
- **Real API Integration**: Astronomy Picture of the Day
- **Photos**: 50 recent astronomical images
- **Content**: Space photography, celestial objects, cosmic phenomena
- **API Key**: Integrated with real NASA API key

### Getty Images
- **API**: Getty Images via RapidAPI
- **Photos**: Up to 50 professional images
- **Content**: Premium commercial photography
- **Topics**: Celebrity, sports, fashion, news, architecture
- **API Key**: Integrated with real RapidAPI key

### BBC News in Pictures
- **Content Type**: News and documentary photography
- **Photos**: Curated editorial content
- **Topics**: Current events, wildlife, culture, nature

### National Geographic
- **Content Type**: Premium nature and wildlife photography
- **Photos**: High-quality editorial content
- **Topics**: Animals, landscapes, exploration, science

### Unsplash
- **API**: Unsplash API (requires API key for production)
- **Photos**: 50 random high-quality images
- **Content**: Creative photography by community photographers
- **Topics**: Architecture, nature, portraits, abstract art

### Pexels
- **API**: Pexels API (requires API key for production)
- **Photos**: 50 curated stock photos
- **Content**: Professional stock photography
- **Topics**: Business, technology, lifestyle, food

### Pixabay
- **API**: Pixabay API (requires API key for production)
- **Photos**: 50 nature-focused images
- **Content**: Free stock photography
- **Topics**: Nature, landscapes, cityscapes, travel

## Live Demo

Deploy this project to GitHub Pages to see it in action!

## Getting Started

### Prerequisites

- A GitHub account
- Basic understanding of Git

### Deployment to GitHub Pages

1. **Fork or Clone this Repository**
   ```bash
   git clone https://github.com/yourusername/daily-photo-gallery.git
   cd daily-photo-gallery
   ```

2. **Enable GitHub Pages**
   - Go to your repository settings on GitHub
   - Scroll down to the "GitHub Pages" section
   - Under "Source", select "Deploy from a branch"
   - Choose the "main" branch and "root" directory
   - Click "Save"

3. **Access Your Site**
   - Your site will be available at: `https://yourusername.github.io/daily-photo-gallery`

### Local Development

To run the project locally:

1. Clone the repository
2. Open `index.html` in your web browser
3. Or use a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js (if you have http-server installed)
   npx http-server
   ```

## Project Structure

```
daily-photo-gallery/
├── index.html          # Main HTML file
├── styles.css          # Styling and responsive design
├── script.js           # JavaScript functionality
├── README.md           # This file
└── .gitignore          # Git ignore file
```

## API Integration

### NASA APOD API
The website integrates with NASA's Astronomy Picture of the Day API:
- Uses the demo API key (limited requests)
- Fetches 10 recent images
- Displays title, description, and high-resolution images

### BBC & National Geographic
Since these sources don't provide public APIs, the site uses fallback data that simulates their content style. For production use, you would need to:
- Set up a proxy server for web scraping
- Or use official APIs if available
- Or manually curate content

## Customization

### Adding New Sources
To add a new photo source:

1. Update the navigation in `index.html`:
   ```html
   <button class="nav-btn" data-source="newsource">New Source</button>
   ```

2. Add CSS styles in `styles.css`:
   ```css
   .source-newsource {
       background: #your-color;
       color: white;
   }
   ```

3. Implement the loading function in `script.js`:
   ```javascript
   async loadNewSourcePhotos() {
       // Your implementation here
   }
   ```

### Styling
- Modify `styles.css` to change colors, fonts, and layout
- The design uses CSS Grid for responsive galleries
- CSS variables are used for easy theme customization

### API Keys
For production deployment, replace the demo API keys with your actual keys:

**NASA API** (Free):
```javascript
// In script.js, replace DEMO_KEY with your actual key
const response = await fetch(`https://api.nasa.gov/planetary/apod?api_key=YOUR_API_KEY&count=20`);
```
Get your NASA API key from: https://api.nasa.gov/

**Unsplash API** (Free with registration):
```javascript
// Replace DEMO_KEY in loadUnsplashPhotos()
const response = await fetch('https://api.unsplash.com/photos/random?count=20&client_id=YOUR_UNSPLASH_KEY');
```
Get your Unsplash API key from: https://unsplash.com/developers

**Pexels API** (Free with registration):
```javascript
// Replace DEMO_KEY in loadPexelsPhotos()
const response = await fetch('https://api.pexels.com/v1/curated?per_page=20', {
    headers: { 'Authorization': 'YOUR_PEXELS_KEY' }
});
```
Get your Pexels API key from: https://www.pexels.com/api/

**Pixabay API** (Free with registration):
```javascript
// Replace DEMO_KEY in loadPixabayPhotos()
const response = await fetch('https://pixabay.com/api/?key=YOUR_PIXABAY_KEY&per_page=20&image_type=photo&category=nature');
```
Get your Pixabay API key from: https://pixabay.com/api/docs/

**Getty Images** (Paid API):
Getty Images requires a paid subscription. For demo purposes, the site uses fallback data.

## Browser Support

- Chrome 60+
- Firefox 60+
- Safari 12+
- Edge 79+

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the [MIT License](LICENSE).

## Acknowledgments

- NASA for the APOD API
- BBC News for inspiring the in-pictures concept
- National Geographic for photography inspiration
- Font Awesome for icons
- Google Fonts for typography

## Troubleshooting

### Images Not Loading
- Check if NASA API is accessible
- Verify your internet connection
- Check browser console for errors

### GitHub Pages Issues
- Ensure your repository is public
- Wait a few minutes for GitHub Pages to build
- Check the GitHub Pages build logs

### CORS Issues
If you encounter CORS errors when adding new APIs, you may need to:
- Use a proxy server
- Or implement server-side fetching
- Or use APIs that support CORS

## Future Enhancements

- [ ] Add more photo sources
- [ ] Implement image caching
- [ ] Add social sharing features
- [ ] Create photo collections/bookmarks
- [ ] Add dark mode toggle
- [ ] Implement infinite scroll
- [ ] Add photo download functionality
