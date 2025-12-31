class PhotoGallery {
    constructor() {
        this.photos = [];
        this.currentFilter = 'all';
        this.searchTerm = '';
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.loadDarkMode();
        this.loadPhotos();
    }

    setupEventListeners() {
        // Navigation buttons
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
                e.target.classList.add('active');
                this.currentFilter = e.target.dataset.source;
                this.filterPhotos();
            });
        });

        // Refresh button
        document.getElementById('refresh-btn').addEventListener('click', () => {
            this.refreshPhotos();
        });

        // Search input
        document.getElementById('search-input').addEventListener('input', (e) => {
            this.searchTerm = e.target.value.toLowerCase();
            this.filterPhotos();
        });

        // Dark mode toggle
        document.getElementById('dark-mode-toggle').addEventListener('click', () => {
            this.toggleDarkMode();
        });

        // Modal close
        document.querySelector('.close').addEventListener('click', () => {
            this.closeModal();
        });

        // Modal background click
        document.getElementById('photo-modal').addEventListener('click', (e) => {
            if (e.target === e.currentTarget) {
                this.closeModal();
            }
        });

        // Escape key to close modal
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeModal();
            }
        });
    }

    async refreshPhotos() {
        const refreshBtn = document.getElementById('refresh-btn');
        const originalContent = refreshBtn.innerHTML;
        
        // Add spinning animation to refresh button
        refreshBtn.innerHTML = '<i class="fas fa-sync-alt fa-spin"></i> Refreshing...';
        refreshBtn.disabled = true;
        
        try {
            console.log('Refreshing photos with new content...');
            await this.loadPhotos();
            
            // Show success feedback
            refreshBtn.innerHTML = '<i class="fas fa-check"></i> Updated!';
            setTimeout(() => {
                refreshBtn.innerHTML = originalContent;
                refreshBtn.disabled = false;
            }, 1000);
            
        } catch (error) {
            console.error('Error refreshing photos:', error);
            refreshBtn.innerHTML = '<i class="fas fa-exclamation-triangle"></i> Error';
            setTimeout(() => {
                refreshBtn.innerHTML = originalContent;
                refreshBtn.disabled = false;
            }, 2000);
        }
    }

    async loadPhotos() {
        this.showLoading(true);
        console.log('Starting to load photos from all sources...');
        
        try {
            const [nasaPhotos, bbcPhotos, natgeoPhotos, unsplashPhotos, pexelsPhotos, pixabayPhotos, gettyPhotos] = await Promise.all([
                this.loadNASAPhotos(),
                this.loadBBCPhotos(),
                this.loadNatGeoPhotos(),
                this.loadUnsplashPhotos(),
                this.loadPexelsPhotos(),
                this.loadPixabayPhotos(),
                this.loadGettyPhotos()
            ]);

            console.log('Photos loaded:', {
                nasa: nasaPhotos.length,
                bbc: bbcPhotos.length,
                natgeo: natgeoPhotos.length,
                unsplash: unsplashPhotos.length,
                pexels: pexelsPhotos.length,
                pixabay: pixabayPhotos.length,
                getty: gettyPhotos.length
            });

            this.photos = [
                ...nasaPhotos.map(photo => ({ ...photo, source: 'nasa' })),
                ...bbcPhotos.map(photo => ({ ...photo, source: 'bbc' })),
                ...natgeoPhotos.map(photo => ({ ...photo, source: 'natgeo' })),
                ...unsplashPhotos.map(photo => ({ ...photo, source: 'unsplash' })),
                ...pexelsPhotos.map(photo => ({ ...photo, source: 'pexels' })),
                ...pixabayPhotos.map(photo => ({ ...photo, source: 'pixabay' })),
                ...gettyPhotos.map(photo => ({ ...photo, source: 'getty' }))
            ];

            console.log('Total photos loaded:', this.photos.length);
            this.filterPhotos();
        } catch (error) {
            console.error('Error loading photos:', error);
            this.showError('Failed to load photos. Please try again.');
        } finally {
            this.showLoading(false);
        }
    }

    async loadNASAPhotos() {
        try {
            console.log('Loading NASA photos...');
            const response = await fetch(`https://api.nasa.gov/planetary/apod?api_key=yJJl7B3AhpfJbldcrtBvnvW9ZdAgHQtw67MK72cL&count=50`);
            
            if (!response.ok) {
                console.error('NASA API response not ok:', response.status, response.statusText);
                throw new Error(`NASA API failed: ${response.status}`);
            }
            
            const data = await response.json();
            console.log('NASA API response received, photos:', data.length);
            
            return data.map(item => ({
                id: `nasa-${item.date}`,
                title: item.title,
                description: item.explanation,
                url: item.url,
                date: item.date,
                link: item.hdurl || item.url
            }));
        } catch (error) {
            console.error('NASA API error:', error);
            console.log('Using NASA fallback data');
            return this.getFallbackNASAPhotos();
        }
    }

    async loadBBCPhotos() {
        // Since BBC doesn't have a public API for in-pictures, we'll use fallback data
        // In a real implementation, you might need to use a proxy server or web scraping
        return this.getFallbackBBCPhotos();
    }

    async loadNatGeoPhotos() {
        // National Geographic also doesn't have a public API for photos
        // We'll use fallback data that simulates their content
        return this.getFallbackNatGeoPhotos();
    }

    async loadUnsplashPhotos() {
        try {
            // Using fallback for now to ensure photos display
            console.log('Using Unsplash fallback data');
            return this.getFallbackUnsplashPhotos();
            
            /*
            const response = await fetch('https://api.unsplash.com/photos/random?count=50&client_id=DEMO_KEY');
            if (!response.ok) throw new Error('Unsplash API failed');
            
            const data = await response.json();
            return data.map(item => ({
                id: `unsplash-${item.id}`,
                title: item.alt_description || 'Beautiful Photography',
                description: `${item.description || 'Stunning visual capture from Unsplash community.'} Photographer: ${item.user.name}`,
                url: item.urls.regular,
                date: new Date(item.created_at).toISOString().split('T')[0],
                link: item.links.html
            }));
            */
        } catch (error) {
            console.error('Unsplash API error:', error);
            return this.getFallbackUnsplashPhotos();
        }
    }

    async loadPexelsPhotos() {
        try {
            // Using fallback for now to ensure photos display
            console.log('Using Pexels fallback data');
            return this.getFallbackPexelsPhotos();
            
            /*
            const response = await fetch('https://api.pexels.com/v1/curated?per_page=50', {
                headers: { 'Authorization': 'DEMO_KEY' }
            });
            if (!response.ok) throw new Error('Pexels API failed');
            
            const data = await response.json();
            return data.photos.map(item => ({
                id: `pexels-${item.id}`,
                title: item.alt || 'Professional Photography',
                description: `Professional stock photo by ${item.photographer}. ${item.alt || 'High-quality visual content.'}`,
                url: item.src.large,
                date: new Date().toISOString().split('T')[0],
                link: item.photographer_url
            }));
            */
        } catch (error) {
            console.error('Pexels API error:', error);
            return this.getFallbackPexelsPhotos();
        }
    }

    async loadPixabayPhotos() {
        try {
            // Using fallback for now to ensure photos display
            console.log('Using Pixabay fallback data');
            return this.getFallbackPixabayPhotos();
            
            /*
            const response = await fetch('https://pixabay.com/api/?key=DEMO_KEY&per_page=50&image_type=photo&category=nature');
            if (!response.ok) throw new Error('Pixabay API failed');
            
            const data = await response.json();
            return data.hits.map(item => ({
                id: `pixabay-${item.id}`,
                title: item.tags.split(',')[0].trim() || 'Nature Photography',
                description: `${item.tags}. Beautiful image by ${item.user} from Pixabay community.`,
                url: item.webformatURL,
                date: new Date().toISOString().split('T')[0],
                link: item.pageURL
            }));
            */
        } catch (error) {
            console.error('Pixabay API error:', error);
            return this.getFallbackPixabayPhotos();
        }
    }

    async loadGettyPhotos() {
        try {
            // For now, use fallback data to ensure photos show up
            // Getty Images API seems to have endpoint issues
            console.log('Using Getty fallback data due to API endpoint issues');
            return this.getFallbackGettyPhotos();
            
            // Original API code (commented out for now):
            /*
            const response = await fetch('https://gettyimagesraygorodskijv1.p.rapidapi.com/GetPreviousPurchases', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                    'x-rapidapi-host': 'GettyImagesraygorodskijV1.p.rapidapi.com',
                    'x-rapidapi-key': '4d0479b0bdmshfa873e98a6a59e6p1957edjsn4f4e3d4832cd'
                },
                body: 'test=test'
            });
            
            if (!response.ok) throw new Error('Getty Images API failed');
            
            const data = await response.json();
            console.log('Getty API response:', data);
            
            // Handle response and return photos
            */
        } catch (error) {
            console.error('Getty Images API error:', error);
            return this.getFallbackGettyPhotos();
        }
    }

    getFallbackNASAPhotos() {
        const themes = [
            { title: 'Milky Way Galaxy', description: 'A stunning view of our home galaxy, the Milky Way, showcasing billions of stars in cosmic splendor.' },
            { title: 'Earth from Space', description: 'Beautiful view of Earth from the International Space Station, showing our blue planet in all its glory.' },
            { title: 'Mars Rover Discovery', description: 'The Mars Curiosity rover captures breathtaking landscapes of the red planet during its exploration mission.' },
            { title: 'Nebula Beauty', description: 'The Orion Nebula showcases stellar nursery where new stars are born in cosmic clouds of gas and dust.' },
            { title: 'Solar Flare Activity', description: 'Dramatic solar flare erupts from the sun\'s surface, releasing massive amounts of energy into space.' },
            { title: 'Saturn\'s Rings', description: 'Magnificent view of Saturn\'s iconic ring system, composed of countless ice particles and rock fragments.' },
            { title: 'Aurora Borealis', description: 'Spectacular northern lights dance across the Arctic sky in vibrant colors of green and purple.' },
            { title: 'Black Hole Visualization', description: 'Artist\'s impression of a supermassive black hole warping spacetime around its event horizon.' },
            { title: 'Lunar Eclipse', description: 'The moon turns blood red during a total lunar eclipse, a stunning celestial alignment.' },
            { title: 'International Space Station', description: 'The ISS orbits Earth as a beacon of human achievement in space exploration.' }
        ];
        
        // Select 5 random themes
        const selectedThemes = this.getRandomItems(themes, 5);
        
        return selectedThemes.map((theme, index) => ({
            id: `nasa-fallback-${Date.now()}-${index}`,
            title: theme.title,
            description: theme.description,
            url: `https://picsum.photos/seed/nasa${Date.now()}${index}/400/300`,
            date: new Date().toISOString().split('T')[0],
            link: 'https://www.nasa.gov'
        }));
    }

    getFallbackBBCPhotos() {
        const themes = [
            { title: 'Wildlife Photography', description: 'Captivating wildlife moments from around the world, showcasing animal behavior in natural habitats.' },
            { title: 'Cultural Heritage', description: 'Exploring diverse cultures and traditions globally, preserving humanity\'s rich cultural tapestry.' },
            { title: 'Natural Wonders', description: 'Breathtaking natural landscapes and phenomena that showcase Earth\'s incredible beauty.' },
            { title: 'Urban Life', description: 'Dynamic city life and urban photography capturing the essence of modern metropolitan living.' },
            { title: 'Human Stories', description: 'Powerful human interest photography that tells compelling stories of people\'s lives worldwide.' },
            { title: 'Climate Change', description: 'Documenting the impacts of climate change on ecosystems and communities around the globe.' },
            { title: 'Archaeological Discoveries', description: 'Fascinating archaeological finds revealing ancient civilizations and historical mysteries.' },
            { title: 'Marine Life', description: 'Underwater photography showcasing the incredible diversity of ocean ecosystems and marine creatures.' }
        ];
        
        const selectedThemes = this.getRandomItems(themes, 5);
        
        return selectedThemes.map((theme, index) => ({
            id: `bbc-fallback-${Date.now()}-${index}`,
            title: theme.title,
            description: theme.description,
            url: `https://picsum.photos/seed/bbc${Date.now()}${index}/400/300`,
            date: new Date().toISOString().split('T')[0],
            link: 'https://www.bbc.com/news/in_pictures'
        }));
    }

    getFallbackNatGeoPhotos() {
        const themes = [
            { title: 'Ocean Depths', description: 'Mysterious creatures of the deep ocean captured on camera, revealing the hidden wonders of marine life.' },
            { title: 'Arctic Wildlife', description: 'Survival strategies of animals in extreme cold environments, showcasing nature\'s adaptability.' },
            { title: 'Rainforest Biodiversity', description: 'The incredible variety of life in tropical rainforests, Earth\'s most diverse ecosystems.' },
            { title: 'Desert Landscapes', description: 'Stunning desert photography capturing the stark beauty and resilience of life in arid regions.' },
            { title: 'Mountain Ecosystems', description: 'Majestic mountain landscapes and the unique wildlife that thrives at high altitudes.' },
            { title: 'Safari Adventures', description: 'Exciting wildlife photography from African safaris featuring the Big Five and other iconic animals.' },
            { title: 'Polar Expeditions', description: 'Breathtaking photography from polar regions documenting ice formations and polar wildlife.' },
            { title: 'Coral Reef Wonders', description: 'Vibrant underwater photography showcasing the beauty and diversity of coral reef ecosystems.' }
        ];
        
        const selectedThemes = this.getRandomItems(themes, 5);
        
        return selectedThemes.map((theme, index) => ({
            id: `natgeo-fallback-${Date.now()}-${index}`,
            title: theme.title,
            description: theme.description,
            url: `https://picsum.photos/seed/natgeo${Date.now()}${index}/400/300`,
            date: new Date().toISOString().split('T')[0],
            link: 'https://www.nationalgeographic.com/photography'
        }));
    }

    getFallbackUnsplashPhotos() {
        const themes = [
            { title: 'Urban Architecture', description: 'Modern architectural marvels in urban landscapes. Photography by creative professionals.' },
            { title: 'Natural Landscapes', description: 'Breathtaking natural scenery from around the world. Free high-resolution photos.' },
            { title: 'Portrait Photography', description: 'Compelling human portraits capturing emotion and character.' },
            { title: 'Abstract Art', description: 'Creative abstract compositions and artistic photography.' },
            { title: 'Street Photography', description: 'Candid street moments capturing urban life and human stories.' },
            { title: 'Minimalist Design', description: 'Clean, minimalist compositions showcasing simplicity and elegance.' },
            { title: 'Vintage Aesthetics', description: 'Retro-style photography with nostalgic tones and classic compositions.' },
            { title: 'Tech Innovation', description: 'Cutting-edge technology and modern innovation photography.' }
        ];
        
        const selectedThemes = this.getRandomItems(themes, 4);
        
        return selectedThemes.map((theme, index) => ({
            id: `unsplash-fallback-${Date.now()}-${index}`,
            title: theme.title,
            description: theme.description,
            url: `https://picsum.photos/seed/unsplash${Date.now()}${index}/400/300`,
            date: new Date().toISOString().split('T')[0],
            link: 'https://unsplash.com'
        }));
    }

    getFallbackPexelsPhotos() {
        const themes = [
            { title: 'Business Professional', description: 'Professional business photography for corporate use. High-quality stock images.' },
            { title: 'Technology Innovation', description: 'Cutting-edge technology and innovation photography.' },
            { title: 'Lifestyle Photography', description: 'Modern lifestyle and wellness photography.' },
            { title: 'Food Photography', description: 'Delicious culinary photography and food art.' },
            { title: 'Fitness & Sports', description: 'Dynamic fitness and sports action photography.' },
            { title: 'Travel Destinations', description: 'Beautiful travel photography from exotic destinations worldwide.' },
            { title: 'Office Environment', description: 'Modern office spaces and workplace photography.' },
            { title: 'Nature Backgrounds', description: 'Stunning natural backgrounds for professional use.' }
        ];
        
        const selectedThemes = this.getRandomItems(themes, 4);
        
        return selectedThemes.map((theme, index) => ({
            id: `pexels-fallback-${Date.now()}-${index}`,
            title: theme.title,
            description: theme.description,
            url: `https://picsum.photos/seed/pexels${Date.now()}${index}/400/300`,
            date: new Date().toISOString().split('T')[0],
            link: 'https://www.pexels.com'
        }));
    }

    getFallbackPixabayPhotos() {
        const themes = [
            { title: 'Mountain Sunrise', description: 'Beautiful mountain landscape at sunrise. Nature, mountains, landscape.' },
            { title: 'Ocean Waves', description: 'Powerful ocean waves crashing on shore. Sea, water, nature.' },
            { title: 'Forest Path', description: 'Serene forest pathway through tall trees. Woods, nature, trail.' },
            { title: 'City Lights', description: 'Urban city lights at night. Skyline, buildings, metropolitan.' },
            { title: 'Desert Dunes', description: 'Golden sand dunes in desert landscape. Sahara, sand, nature.' },
            { title: 'Waterfall Paradise', description: 'Tropical waterfall surrounded by lush vegetation. Water, nature, paradise.' },
            { title: 'Autumn Colors', description: 'Vibrant autumn foliage in full seasonal display. Fall, trees, colors.' },
            { title: 'Northern Lights', description: 'Spectacular aurora borealis display in Arctic sky. Lights, nature, phenomenon.' }
        ];
        
        const selectedThemes = this.getRandomItems(themes, 4);
        
        return selectedThemes.map((theme, index) => ({
            id: `pixabay-fallback-${Date.now()}-${index}`,
            title: theme.title,
            description: theme.description,
            url: `https://picsum.photos/seed/pixabay${Date.now()}${index}/400/300`,
            date: new Date().toISOString().split('T')[0],
            link: 'https://pixabay.com'
        }));
    }

    getFallbackGettyPhotos() {
        const themes = [
            { title: 'Celebrity Red Carpet', description: 'Exclusive celebrity photography from major entertainment events.' },
            { title: 'Sports Action', description: 'Dynamic sports photography capturing peak athletic moments.' },
            { title: 'Fashion Week', description: 'High fashion photography from international fashion weeks.' },
            { title: 'News Photography', description: 'Award-winning photojournalism from around the world.' },
            { title: 'Architectural Digest', description: 'Premium architectural and interior design photography.' },
            { title: 'Business Leaders', description: 'Professional portraits of industry leaders and executives.' },
            { title: 'Concert Photography', description: 'Live music performances and concert photography.' },
            { title: 'Fine Art Gallery', description: 'Curated fine art photography from gallery exhibitions.' }
        ];
        
        const selectedThemes = this.getRandomItems(themes, 5);
        
        return selectedThemes.map((theme, index) => ({
            id: `getty-fallback-${Date.now()}-${index}`,
            title: theme.title,
            description: theme.description,
            url: `https://picsum.photos/seed/getty${Date.now()}${index}/400/300`,
            date: new Date().toISOString().split('T')[0],
            link: 'https://www.gettyimages.com'
        }));
    }

    filterPhotos() {
        let filteredPhotos = this.photos;

        // Apply source filter
        if (this.currentFilter !== 'all') {
            filteredPhotos = filteredPhotos.filter(photo => photo.source === this.currentFilter);
        }

        // Apply search filter
        if (this.searchTerm) {
            filteredPhotos = filteredPhotos.filter(photo => 
                photo.title.toLowerCase().includes(this.searchTerm) ||
                photo.description.toLowerCase().includes(this.searchTerm)
            );
        }

        this.renderGallery(filteredPhotos);
    }

    renderGallery(photos) {
        const gallery = document.getElementById('gallery');
        const noResults = document.getElementById('no-results');

        if (photos.length === 0) {
            gallery.innerHTML = '';
            noResults.style.display = 'block';
            return;
        }

        noResults.style.display = 'none';
        
        gallery.innerHTML = photos.map(photo => `
            <div class="photo-card" data-id="${photo.id}">
                <a href="${photo.link}" target="_blank" class="photo-link" rel="noopener noreferrer">
                    <img src="${photo.url}" alt="${photo.title}" loading="lazy">
                </a>
                <div class="photo-info">
                    <h3 class="photo-title">${photo.title}</h3>
                    <p class="photo-description">${photo.description}</p>
                    <div class="photo-meta">
                        <span class="photo-source source-${photo.source}">${photo.source}</span>
                        <span class="photo-date">${this.formatDate(photo.date)}</span>
                    </div>
                </div>
            </div>
        `).join('');

        // Add click handlers to photo cards (for modal, but not when clicking links)
        gallery.querySelectorAll('.photo-card').forEach(card => {
            card.addEventListener('click', (e) => {
                // Don't open modal if clicking on the image link
                if (!e.target.closest('.photo-link')) {
                    const photoId = card.dataset.id;
                    const photo = this.photos.find(p => p.id === photoId);
                    if (photo) {
                        this.openModal(photo);
                    }
                }
            });
        });
    }

    openModal(photo) {
        const modal = document.getElementById('photo-modal');
        document.getElementById('modal-image').src = photo.url;
        document.getElementById('modal-title').textContent = photo.title;
        document.getElementById('modal-description').textContent = photo.description;
        document.getElementById('modal-source').textContent = photo.source.toUpperCase();
        document.getElementById('modal-source').className = `source-${photo.source}`;
        document.getElementById('modal-date').textContent = this.formatDate(photo.date);
        document.getElementById('modal-link').href = photo.link;
        
        modal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    }

    closeModal() {
        const modal = document.getElementById('photo-modal');
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
    }

    showLoading(show) {
        const loading = document.getElementById('loading');
        loading.style.display = show ? 'block' : 'none';
    }

    showError(message) {
        const gallery = document.getElementById('gallery');
        gallery.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 2rem; color: white;">
                <i class="fas fa-exclamation-triangle" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                <h3>Error</h3>
                <p>${message}</p>
            </div>
        `;
    }

    // Helper method to get random items from array
    getRandomItems(array, count) {
        const shuffled = [...array].sort(() => 0.5 - Math.random());
        return shuffled.slice(0, count);
    }

    // Dark Mode Methods
    toggleDarkMode() {
        const body = document.body;
        const darkModeToggle = document.getElementById('dark-mode-toggle');
        const toggleText = darkModeToggle.querySelector('.toggle-text');
        const toggleIcon = darkModeToggle.querySelector('i');
        
        body.classList.toggle('dark-mode');
        
        if (body.classList.contains('dark-mode')) {
            toggleText.textContent = 'Light';
            toggleIcon.classList.remove('fa-moon');
            toggleIcon.classList.add('fa-sun');
            localStorage.setItem('darkMode', 'enabled');
        } else {
            toggleText.textContent = 'Dark';
            toggleIcon.classList.remove('fa-sun');
            toggleIcon.classList.add('fa-moon');
            localStorage.setItem('darkMode', 'disabled');
        }
    }

    loadDarkMode() {
        const darkMode = localStorage.getItem('darkMode');
        const darkModeToggle = document.getElementById('dark-mode-toggle');
        const toggleText = darkModeToggle.querySelector('.toggle-text');
        const toggleIcon = darkModeToggle.querySelector('i');
        
        if (darkMode === 'enabled') {
            document.body.classList.add('dark-mode');
            toggleText.textContent = 'Light';
            toggleIcon.classList.remove('fa-moon');
            toggleIcon.classList.add('fa-sun');
        } else {
            toggleText.textContent = 'Dark';
            toggleIcon.classList.remove('fa-sun');
            toggleIcon.classList.add('fa-moon');
        }
    }
}

// Initialize the gallery when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new PhotoGallery();
});

// Add some additional features
document.addEventListener('DOMContentLoaded', () => {
    // Auto-refresh every hour
    setInterval(() => {
        if (document.visibilityState === 'visible') {
            document.getElementById('refresh-btn').click();
        }
    }, 3600000);

    // Add keyboard navigation
    let currentModalIndex = -1;
    
    document.addEventListener('keydown', (e) => {
        const modal = document.getElementById('photo-modal');
        if (modal.style.display === 'block') {
            if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
                const gallery = document.getElementById('gallery');
                const cards = Array.from(gallery.querySelectorAll('.photo-card'));
                
                if (currentModalIndex === -1) {
                    currentModalIndex = cards.findIndex(card => 
                        card.querySelector('img').src === document.getElementById('modal-image').src
                    );
                }
                
                if (e.key === 'ArrowLeft' && currentModalIndex > 0) {
                    currentModalIndex--;
                } else if (e.key === 'ArrowRight' && currentModalIndex < cards.length - 1) {
                    currentModalIndex++;
                }
                
                if (currentModalIndex >= 0 && currentModalIndex < cards.length) {
                    cards[currentModalIndex].click();
                }
            }
        }
    });
});
