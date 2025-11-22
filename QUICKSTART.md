# 🚀 Quick Start Guide

## Getting Started in 3 Steps

### Step 1: Install Dependencies
Open your terminal in this project folder and run:
```bash
npm install
```

This will install all necessary packages:
- React 18
- TailwindCSS
- Framer Motion
- GSAP
- React Icons
- and more...

### Step 2: Start Development Server
```bash
npm run dev
```

Your portfolio will be running at: `http://localhost:5173`

The page will automatically reload when you make changes!

### Step 3: Customize Your Portfolio

#### Essential Customizations:

1. **Replace Your Name** (Search for: `[YOUR NAME HERE]`)
   - `src/components/Navbar.jsx` - Line 51
   - `src/sections/Hero.jsx` - Line 62
   - `src/sections/Footer.jsx` - Lines 44, 82

2. **Update Contact Information**
   - `src/sections/Contact.jsx` - Lines 16-30
   - `src/sections/Footer.jsx` - Lines 68-81

3. **Change Social Media Links**
   - `src/components/SocialIcons.jsx` - Lines 6-9

4. **Add Your Projects**
   - `src/sections/Projects.jsx` - Lines 11-68
   - Update project titles, descriptions, tech stacks, and links

5. **Customize Skills**
   - `src/sections/Skills.jsx` - Lines 25-69
   - Adjust skill levels and add/remove technologies

6. **Modify About Section**
   - `src/sections/About.jsx` - Lines 48-70
   - Update your bio, timeline, and stats

7. **Add Your Images**
   - Place images in `/public/images/` folder
   - See `/public/images/README.md` for requirements

## 📝 Quick Customization Tips

### Change Theme Colors
Edit `tailwind.config.js`:
```javascript
neon: {
  cyan: '#00f5ff',    // Your color here
  purple: '#b794f6',  // Your color here
  blue: '#4dabf7',    // Your color here
}
```

### Modify Animations
- Hero animations: `src/sections/Hero.jsx`
- Scroll animations: All section files
- Hover effects: Component files

### Update Meta Information
Edit `index.html`:
- Change page title (Line 9)
- Add meta descriptions
- Update favicon

## 🎨 Design Philosophy

This portfolio uses:
- **Dark theme** as default (pure black backgrounds)
- **Neon accents** for highlights and CTAs
- **Glassmorphism** for cards and UI elements
- **Smooth animations** for premium feel
- **Mobile-first** responsive design

## 📦 Build for Production

When ready to deploy:
```bash
npm run build
```

This creates an optimized build in the `dist/` folder.

## 🚀 Deploy

### Vercel (Recommended)
1. Push to GitHub
2. Import on [vercel.com](https://vercel.com)
3. Deploy automatically

### Netlify
1. Drag `dist/` folder to [netlify.com](https://netlify.com)
2. Or connect your GitHub repo

## ❓ Need Help?

- Check the main README.md for detailed documentation
- Review component files for inline comments
- All components are well-structured and documented

---

**That's it! You're ready to create an amazing portfolio! 🎉**

Happy coding! 💻✨
