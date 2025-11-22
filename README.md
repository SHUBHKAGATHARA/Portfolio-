# Premium Portfolio Website 🚀

A stunning, modern personal portfolio website built with React, TailwindCSS, Framer Motion, and GSAP. Features a sleek dark theme with neon accents, smooth animations, and a fully responsive design.

## ✨ Features

- **Premium Dark Theme**: Elegant black/dark background with neon cyan, purple, and blue accents
- **Smooth Animations**: Powered by Framer Motion and GSAP for buttery smooth transitions
- **Fully Responsive**: Perfect display on mobile, tablet, and desktop devices
- **Modern UI/UX**: Glassmorphism effects, gradient text, and interactive hover states
- **Optimized Performance**: Fast loading and smooth scrolling experience

## 🎨 Sections

- **Hero**: Eye-catching landing section with animated background and call-to-action buttons
- **About**: Personal introduction with animated timeline and statistics
- **Projects**: Showcase of work with interactive project cards and tech stack tags
- **Skills**: Visual representation of technical skills with progress bars and icons
- **Contact**: Contact form with validation and direct contact information
- **Footer**: Quick links and social media connections

## 🛠️ Technologies Used

- **React 18**: Latest version for optimal performance
- **Vite**: Lightning-fast build tool
- **TailwindCSS**: Utility-first CSS framework
- **Framer Motion**: Production-ready motion library
- **GSAP**: Professional-grade animation platform
- **React Icons**: Beautiful icon library

## 📦 Installation

1. **Install Dependencies**
   ```bash
   npm install
   ```

2. **Run Development Server**
   ```bash
   npm run dev
   ```
   The site will be available at `http://localhost:5173`

3. **Build for Production**
   ```bash
   npm run build
   ```

4. **Preview Production Build**
   ```bash
   npm run preview
   ```

## 🖼️ Adding Your Images

Replace the placeholder images in the `/public/images/` directory:

- `me-hero.jpg` - Your hero section background image (recommended: 1920x1080px)
- `project1.jpg` through `project6.jpg` - Your project screenshots (recommended: 800x600px)

### Image Recommendations:
- Use high-quality images (preferably PNG or JPG)
- Optimize images before uploading (compress to reduce file size)
- Maintain consistent aspect ratios for projects

## ✏️ Customization

### Update Your Information

1. **Name & Branding**: Search for `[YOUR NAME HERE]` throughout the project and replace with your actual name
2. **Contact Details**: Update email, phone, and location in `src/sections/Contact.jsx` and `src/sections/Footer.jsx`
3. **Social Links**: Modify URLs in `src/components/SocialIcons.jsx`
4. **About Section**: Edit your bio and timeline in `src/sections/About.jsx`
5. **Projects**: Update project data in `src/sections/Projects.jsx`
6. **Skills**: Modify skill levels and categories in `src/sections/Skills.jsx`

### Color Customization

Edit `tailwind.config.js` to change color scheme:

```javascript
colors: {
  neon: {
    cyan: '#00f5ff',    // Change these values
    purple: '#b794f6',
    blue: '#4dabf7',
    pink: '#ff6ec7',
  }
}
```

## 📱 Responsive Breakpoints

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Vercel will auto-detect Vite and deploy

### Deploy to Netlify

1. Build the project: `npm run build`
2. Drag and drop the `dist` folder to [Netlify](https://netlify.com)

### Deploy to GitHub Pages

1. Install gh-pages: `npm install --save-dev gh-pages`
2. Add to package.json:
   ```json
   "scripts": {
     "deploy": "gh-pages -d dist"
   }
   ```
3. Run: `npm run build && npm run deploy`

## 📁 Project Structure

```
portfolio/
├── public/
│   └── images/          # Your images go here
├── src/
│   ├── components/      # Reusable components
│   │   ├── Navbar.jsx
│   │   ├── Button.jsx
│   │   ├── Card.jsx
│   │   ├── SocialIcons.jsx
│   │   ├── ScrollProgress.jsx
│   │   ├── BackToTop.jsx
│   │   └── SectionTitle.jsx
│   ├── sections/        # Page sections
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx          # Main app component
│   ├── main.jsx         # Entry point
│   └── index.css        # Global styles
├── index.html
├── package.json
├── tailwind.config.js   # TailwindCSS configuration
├── vite.config.js       # Vite configuration
└── README.md
```

## 🎯 Premium Features

- ✅ Animated scroll progress bar
- ✅ Smooth scroll navigation
- ✅ Back to top button with animation
- ✅ Glassmorphism cards with hover effects
- ✅ Gradient text and backgrounds
- ✅ Custom animated gradient blobs
- ✅ Interactive project cards with 3D tilt effect
- ✅ Animated skill progress bars
- ✅ Form validation with feedback
- ✅ Mobile-responsive hamburger menu
- ✅ Animated counters for statistics
- ✅ Custom scrollbar styling

## 🐛 Troubleshooting

### Issue: Animations not working
- Make sure all dependencies are installed: `npm install`
- Check browser compatibility (use modern browsers)

### Issue: Images not loading
- Verify image paths in `/public/images/`
- Check image file names match the code

### Issue: Tailwind styles not applying
- Run `npm install` to ensure PostCSS and Autoprefixer are installed
- Restart the dev server

## 📝 License

This project is open source and available for personal and commercial use.

## 💡 Tips for Best Results

1. **Use high-quality images** - Your portfolio is your first impression
2. **Keep content concise** - Quality over quantity
3. **Update regularly** - Add new projects as you build them
4. **Test on multiple devices** - Ensure it looks great everywhere
5. **Optimize for performance** - Compress images and minimize bundle size

## 🤝 Support

If you have questions or need help customizing:
- Review the code comments for guidance
- Check component props for customization options
- Refer to official documentation:
  - [React](https://react.dev)
  - [TailwindCSS](https://tailwindcss.com)
  - [Framer Motion](https://www.framer.com/motion/)
  - [GSAP](https://greensock.com/gsap/)

---

**Built with ❤️ using React, TailwindCSS, Framer Motion, and GSAP**

*Now go make it yours! 🚀*
