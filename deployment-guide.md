# YGR Function Hall - Deployment Guide

## ⚠️ DEPLOYMENT SOLUTION FOR REPLIT ERRORS

**This guide solves the following Replit deployment error:**
```
Build creates files in dist/public/ but static deployment expects index.html in dist/
Build configuration generates both server bundle (dist/index.js) and client files (dist/public/) which is incompatible with static deployment
Application is designed as a full-stack Express app but configured for static deployment
```

## Overview

This project supports two deployment types on Replit:

1. **Static Deployment** - For frontend-only hosting (recommended for demo/portfolio)
2. **Autoscale Deployment** - For full-stack hosting with backend functionality

## Quick Deployment

### Option 1: Static Deployment (Recommended for Demo)

**Best for:** Portfolio, demo, or when you don't need backend functionality like booking forms.

#### Method A: Using the Static Build Script (Recommended)

1. **Test the deployment setup** (optional but recommended):
   ```bash
   node test-deployment.js
   ```

2. **Run the static deployment script**:
   ```bash
   node deploy-static.js
   ```

3. **Configure Replit deployment**:
   - Choose **Static** deployment type
   - Build command: `node deploy-static.js`
   - Public directory: `dist`
   - Leave run command empty (not needed for static deployment)

#### Method B: Manual Static Deployment

1. Build with static config:
   ```bash
   vite build --config vite.static.config.ts
   ```

2. If that fails, use the manual approach:
   ```bash
   vite build
   cp -r dist/public/* dist/
   rm -rf dist/public
   echo "/*    /index.html   200" > dist/_redirects
   ```

3. In Replit's deployment settings:
   - Choose **Static** deployment type
   - Build command: (use commands from step 1 or 2)
   - Public directory: `dist`

**What the script does:**
- Builds the React application using optimized static configuration (`vite.static.config.ts`)
- Falls back to moving files from `dist/public/` to `dist/` if static config fails
- Creates `_redirects` file for SPA routing
- Ensures `index.html` is in the correct location (`dist/index.html`)
- Optimizes chunk splitting for better loading performance

**Expected output structure:**
```
dist/
├── index.html          # ✅ Main entry point (REQUIRED)
├── assets/            # ✅ CSS, JS, and image assets
├── _redirects         # ✅ SPA routing rules
└── ...               # Other built files
```

### Option 2: Autoscale Deployment (Full-Stack)

**Best for:** Production use with booking forms, database, and full backend functionality.

1. Run the autoscale deployment script:
   ```bash
   node deploy-autoscale.js
   ```

2. In Replit's deployment settings:
   - Choose **Autoscale** deployment type
   - Build command: `node deploy-autoscale.js`
   - Run command: `node dist/index.js`

3. The script will:
   - Build both client and server code
   - Verify proper file structure
   - Ensure all components are ready

## Current Build Structure

The project uses a hybrid build system:

- **Development**: Vite dev server with Express backend
- **Production**: Express server serving static files from `dist/public/`

## File Structure After Build

### Static Deployment
```
dist/
├── index.html          # Main entry point
├── assets/            # CSS, JS, and other assets
├── _redirects         # SPA routing rules
└── ...               # Other built files
```

### Autoscale Deployment
```
dist/
├── index.js          # Express server bundle
└── public/           # Static client files
    ├── index.html    # React app entry point
    ├── assets/       # CSS, JS, and other assets
    └── ...          # Other client files
```

## Troubleshooting

### Static Deployment Issues

1. **"index.html not found in dist/"**
   - Run `node deploy-static.js` to fix file locations
   - Verify the build completed successfully without errors
   - Check that `dist/index.html` exists after running the script

2. **"Build creates files in dist/public/ but static deployment expects index.html in dist/"**
   - This is exactly what our scripts fix! Run `node deploy-static.js`
   - The script automatically handles moving files from `dist/public/` to `dist/`

3. **Routing not working (404 errors on page refresh)**
   - Verify `_redirects` file was created in `dist/`
   - Ensure your hosting platform supports redirect rules for SPAs
   - Content should be: `/*    /index.html   200`

4. **Assets not loading properly**
   - Check that asset paths are relative in the built files
   - Verify all files were moved correctly from `dist/public/` to `dist/`
   - Clear browser cache and try again

5. **Build fails with "Could not resolve entry module" error**
   - This happens with the optimized static config occasionally
   - The script automatically falls back to the default build method
   - No action needed - the fallback handles this automatically

### Autoscale Deployment Issues

1. **Server not starting**
   - Verify `dist/index.js` exists after build
   - Check that all dependencies are installed
   - Ensure environment variables are set

2. **Client files not loading**
   - Verify `dist/public/index.html` exists
   - Check Express static file serving configuration

## Environment Variables

For full functionality, ensure these environment variables are set:

- `DATABASE_URL` - PostgreSQL connection string
- `PORT` - Server port (defaults to 5000)
- `NODE_ENV` - Set to "production" for production deployments

## Support

If you encounter deployment issues:

1. Check the deployment logs for specific error messages
2. Verify all files are in the expected locations
3. Ensure the correct deployment type is selected
4. Run the appropriate deployment script before deploying