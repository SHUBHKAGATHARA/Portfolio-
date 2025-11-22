# 🚀 INSTALLATION & RUN INSTRUCTIONS

## Prerequisites

Make sure you have Node.js installed on your system:
- **Node.js**: version 16.x or higher
- **npm**: version 7.x or higher (comes with Node.js)

Check your versions:
```bash
node --version
npm --version
```

If you don't have Node.js, download it from: https://nodejs.org/

---

## 📦 STEP 1: Install Dependencies

Open PowerShell or Command Prompt in this project folder and run:

```bash
npm install
```

**What this does:**
- Installs React, TailwindCSS, Framer Motion, GSAP, and all dependencies
- Creates `node_modules` folder
- May take 1-3 minutes depending on your internet speed

**Expected output:**
```
added XXX packages in XXs
```

---

## 🎯 STEP 2: Start Development Server

After installation completes, run:

```bash
npm run dev
```

**What this does:**
- Starts Vite development server
- Compiles your React app
- Watches for file changes
- Hot-reloads when you edit files

**Expected output:**
```
VITE vX.X.X  ready in XXX ms

➜  Local:   http://localhost:5173/
➜  Network: use --host to expose
➜  press h to show help
```

**Open your browser to:** `http://localhost:5173`

Your portfolio is now running! 🎉

---

## ✏️ STEP 3: Customize Your Portfolio

While the dev server is running, you can edit files and see changes instantly.

### Quick Wins:

1. **Change your name:**
   - Open `src/sections/Hero.jsx`
   - Find `[YOUR NAME HERE]` (around line 62)
   - Replace with your actual name
   - Save - see instant update in browser!

2. **Update contact email:**
   - Open `src/sections/Contact.jsx`
   - Find `your.email@example.com` (around line 17)
   - Replace with your email
   - Save and see the change!

3. **Modify colors:**
   - Open `tailwind.config.js`
   - Change neon colors to your preference
   - Save and watch the theme update!

**Pro Tip:** Keep the browser and editor side-by-side to see changes instantly!

---

## 🛑 Stop Development Server

When you're done:
- Press `Ctrl + C` in the terminal
- Or simply close the terminal window

---

## 🏗️ Build for Production

When ready to deploy:

```bash
npm run build
```

**What this does:**
- Creates optimized production build
- Minifies code
- Optimizes assets
- Outputs to `dist/` folder

**Expected output:**
```
vite vX.X.X building for production...
✓ XXX modules transformed.
dist/index.html                   X.XX kB
dist/assets/index-XXXXX.css      XX.XX kB │ gzip: XX.XX kB
dist/assets/index-XXXXX.js      XXX.XX kB │ gzip: XX.XX kB
✓ built in XXs
```

---

## 👀 Preview Production Build

Test your production build locally:

```bash
npm run preview
```

Opens at: `http://localhost:4173`

---

## 🚀 Deploy to Vercel (Recommended)

### Option 1: Quick Deploy

1. Create account at https://vercel.com
2. Install Vercel CLI:
   ```bash
   npm install -g vercel
   ```
3. Deploy:
   ```bash
   vercel
   ```
4. Follow the prompts
5. Done! You'll get a live URL

### Option 2: GitHub Deploy

1. Push your code to GitHub
2. Go to https://vercel.com
3. Click "New Project"
4. Import your GitHub repository
5. Vercel auto-detects Vite
6. Click "Deploy"
7. Done in ~60 seconds!

---

## 🌐 Deploy to Netlify

### Option 1: Drag & Drop

1. Run `npm run build`
2. Go to https://netlify.com
3. Drag the `dist/` folder to Netlify
4. Done! Get instant URL

### Option 2: CLI Deploy

1. Install Netlify CLI:
   ```bash
   npm install -g netlify-cli
   ```
2. Build and deploy:
   ```bash
   npm run build
   netlify deploy --prod --dir=dist
   ```

---

## ❓ Troubleshooting

### Issue: `npm install` fails

**Solution:**
```bash
# Clear npm cache
npm cache clean --force

# Try again
npm install
```

### Issue: Port 5173 already in use

**Solution:**
```bash
# Kill the process or specify different port
npm run dev -- --port 3000
```

### Issue: Changes not reflecting

**Solution:**
- Hard refresh browser: `Ctrl + Shift + R`
- Or restart dev server: Stop with `Ctrl+C`, then `npm run dev`

### Issue: Build errors

**Solution:**
```bash
# Delete node_modules and reinstall
Remove-Item -Recurse -Force node_modules
npm install
npm run build
```

---

## 📁 Important Files to NOT Delete

- `node_modules/` - Dependencies (git-ignored, safe to delete and reinstall)
- `package.json` - Project configuration
- `package-lock.json` - Dependency versions
- `src/` - All your source code
- `public/` - Static assets
- Config files: `vite.config.js`, `tailwind.config.js`, etc.

---

## 🎨 Recommended Edit Order

1. ✅ Install & run first
2. ✅ Replace `[YOUR NAME HERE]` everywhere
3. ✅ Update contact info
4. ✅ Add your images
5. ✅ Customize projects
6. ✅ Update skills
7. ✅ Modify about section
8. ✅ Test responsiveness
9. ✅ Build for production
10. ✅ Deploy!

---

## 💡 Pro Tips

### Faster Development
- Use `Ctrl + K, Ctrl + P` in VS Code to quickly find files
- Use `Ctrl + F` to find `[YOUR NAME HERE]` in files
- Keep browser DevTools open (F12) to check for errors

### Better Performance
- Optimize images before adding (use tinypng.com)
- Keep image file sizes under 500KB
- Test on mobile devices

### Best Practices
- Commit changes regularly to git
- Test on multiple browsers
- Ask friends for feedback
- Keep content concise and impactful

---

## 🆘 Need More Help?

1. Check `README.md` for detailed docs
2. Review `CUSTOMIZATION-CHECKLIST.md` for step-by-step guide
3. Read `QUICKSTART.md` for quick reference
4. Check component files - they have helpful comments

---

## ✅ Quick Command Reference

| Command | Purpose |
|---------|---------|
| `npm install` | Install all dependencies |
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `Ctrl + C` | Stop dev server |

---

**That's it! You're all set to create an amazing portfolio! 🎉**

**Start with:** `npm install` → `npm run dev` → Open browser → Start customizing!

Happy coding! 💻✨
