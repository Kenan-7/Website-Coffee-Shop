# Kenan Coffee Shop - Coffee Shop Website

A beautiful, modern coffee shop website built with React, featuring smooth animations and a green/white color scheme. This project showcases a complete coffee shop experience with an elegant design and excellent user experience.

## 🌟 Features

### Design & Animation
- **Green & White Color Scheme**: Elegant and nature-inspired design
- **Smooth Animations**: Powered by Framer Motion for engaging user interactions
- **Responsive Design**: Fully responsive across all devices
- **Loading Screen**: Animated coffee cup loading screen
- **Interactive Elements**: Hover effects, transitions, and micro-interactions
- **Real Coffee Images**: High-quality coffee shop photos from Unsplash

### Sections
- **Hero Section**: Eye-catching landing with animated coffee cup
- **About Section**: Story and features with floating coffee beans animation
- **Menu Section**: Interactive menu with category filters and popular items
- **Gallery Section**: Real coffee shop images with lightbox modal
- **Contact Section**: Contact form with validation and success feedback
- **Footer**: Comprehensive footer with links and social media

### Technical Features
- **React 18**: Latest React features and hooks
- **Framer Motion**: Advanced animations and transitions
- **React Icons**: Beautiful icon library
- **CSS3**: Modern CSS with gradients, shadows, and animations
- **Responsive Grid**: CSS Grid and Flexbox for layouts
- **Form Handling**: Controlled components with validation
- **Smooth Scrolling**: Navigation with smooth scroll behavior
- **Image Optimization**: High-quality coffee shop imagery

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Website-Coffee-Shop
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the website

### Available Scripts

- `npm start` - Runs the app in development mode
- `npm build` - Builds the app for production
- `npm test` - Launches the test runner
- `npm eject` - Ejects from Create React App (not recommended)

## 📁 Project Structure

```
Website-Coffee-Shop/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Navbar.css
│   │   ├── Hero.js
│   │   ├── Hero.css
│   │   ├── About.js
│   │   ├── About.css
│   │   ├── Menu.js
│   │   ├── Menu.css
│   │   ├── Gallery.js
│   │   ├── Gallery.css
│   │   ├── Contact.js
│   │   ├── Contact.css
│   │   ├── Footer.js
│   │   └── Footer.css
│   ├── App.js
│   ├── App.css
│   ├── index.js
│   └── index.css
├── package.json
└── README.md
```

## 📸 Gallery Images

The gallery features 8 high-quality coffee shop images from Unsplash:
- **Cozy Interior**: Coffee shop ambiance and seating
- **Artisan Coffee**: Coffee cups and brewing
- **Fresh Pastries**: Baked goods and treats
- **Barista at Work**: Coffee preparation
- **Outdoor Seating**: Garden and patio areas
- **Coffee Beans**: Premium quality beans
- **Morning Light**: Coffee shop atmosphere
- **Cappuccino Art**: Latte art and presentation

## 🎨 Design System

### Brand Identity
- **Brand Name**: Kenan Coffee Shop
- **Brand Colors**: Green and white color scheme
- **Brand Voice**: Warm, welcoming, and professional

### Color Palette
- **Primary Green**: `#4a7c59`
- **Dark Green**: `#2d5a27`
- **Light Green**: `#6c757d`
- **White**: `#f8f9fa`
- **Light Gray**: `#e9ecef`

### Typography
- **Font Family**: Poppins (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

### Animations
- **Fade In**: Elements appear with smooth opacity transitions
- **Slide In**: Content slides in from different directions
- **Hover Effects**: Interactive elements respond to user interaction
- **Loading Animations**: Coffee cup with steam animation
- **Floating Elements**: Subtle floating animations for visual interest

## 🛠️ Technologies Used

- **React 18.2.0** - Frontend framework
- **React DOM 18.2.0** - DOM rendering
- **React Scripts 5.0.1** - Build tools
- **Framer Motion 10.16.4** - Animation library
- **React Icons 4.11.0** - Icon library

## 📱 Responsive Design

The website is fully responsive and optimized for:
- **Desktop**: 1200px and above
- **Tablet**: 768px - 1199px
- **Mobile**: 320px - 767px

## 🎯 Key Features

### Navigation
- Fixed navigation bar with smooth scrolling
- Mobile-responsive hamburger menu
- Active state indicators

### Hero Section
- Animated coffee cup with steam
- Call-to-action buttons
- Floating decorative elements

### Menu Section
- Category filtering (All, Coffee, Tea, Pastries, Snacks)
- Popular item badges
- Rating system
- Interactive order buttons

### Gallery
- Real coffee shop images from Unsplash
- Grid layout with hover effects
- Lightbox modal for image viewing
- Navigation controls in modal
- Image counter
- Hover overlay with image details

### Contact Form
- Form validation
- Loading states
- Success feedback
- Contact information display

## 🔧 Customization

### Adding New Menu Items
Edit the `menuItems` array in `src/components/Menu.js`:

```javascript
const menuItems = [
  {
    id: 11,
    name: "New Item",
    category: "coffee",
    price: "$5.00",
    description: "Description of the new item",
    rating: 4.5,
    popular: false
  }
];
```

### Adding New Gallery Images
Edit the `galleryImages` array in `src/components/Gallery.js`:

```javascript
const galleryImages = [
  {
    id: 9,
    title: "New Image",
    description: "Description of the new image",
    category: "coffee",
    image: "https://images.unsplash.com/your-image-url"
  }
];
```

### Changing Colors
Update the CSS variables in `src/index.css`:

```css
:root {
  --primary-green: #4a7c59;
  --dark-green: #2d5a27;
  --light-green: #6c757d;
}
```

### Adding New Sections
1. Create a new component in `src/components/`
2. Add the component to `src/App.js`
3. Style with corresponding CSS file

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Netlify
1. Connect your GitHub repository to Netlify
2. Set build command: `npm run build`
3. Set publish directory: `build`

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- **Framer Motion** for smooth animations
- **React Icons** for beautiful icons
- **Google Fonts** for typography
- **Create React App** for the development environment

## 📞 Support

For questions or support, please contact:
- Email: kenan@gmail.com
- Phone: +1 (999) 999-9999

---

**Kenan Coffee Shop** - Brewing digital experiences with passion and precision ☕ 