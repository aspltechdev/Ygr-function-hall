# YGR Function Hall - Deployment Guide

## Quick Fix Summary

Your deployment error occurred because this is a **full-stack Express application** but was configured for **static deployment**. Here are the solutions:

## 🚀 Recommended Solution: Use Autoscale Deployment

Since YGR Function Hall is a full-stack application with backend functionality, **Autoscale** is the recommended deployment type.

### Steps to Deploy with Autoscale:

1. **Prepare the build:**
   ```bash
   node deploy-autoscale.js
   ```

2. **Change Replit deployment settings:**
   - Go to your Replit project settings
   - Change deployment type from "Static" to "Autoscale"
   - Set the start command to: `node dist/index.js`
   - Set the build command to: `node deploy-autoscale.js`

3. **Deploy:**
   - Click the "Deploy" button in Replit
   - The app will be available at your `.replit.app` domain

## 🌐 Alternative: Static-Only Deployment

If you only want to deploy the frontend (without booking functionality):

### Steps for Static Deployment:

1. **Prepare the build:**
   ```bash
   node deploy-static.js
   ```

2. **Configure Replit for static:**
   - Keep deployment type as "Static"
   - Set build command to: `node deploy-static.js`
   - Public directory: `dist`

3. **Deploy:**
   - Click the "Deploy" button in Replit

## 📁 File Structure After Build

### Autoscale Deployment Structure:
```
dist/
├── index.js          # Server bundle (Express app)
├── public/           # Client files
│   ├── index.html    # Main HTML file
│   └── assets/       # JS, CSS, images
```

### Static Deployment Structure:
```
dist/
├── index.html        # Main HTML file
├── assets/           # JS, CSS, images
└── _redirects        # SPA routing rules
```

## 🔧 Available Scripts

| Script | Purpose | Output |
|--------|---------|--------|
| `node deploy-autoscale.js` | Full-stack build | Server + Client |
| `node deploy-static.js` | Frontend-only build | Client only |
| `node test-deployment.js` | Test configurations | Validation report |

## ⚠️ Important Notes

1. **Autoscale vs Static:**
   - **Autoscale**: Full functionality including booking system
   - **Static**: Frontend only, no booking submissions

2. **Environment Variables:**
   - Ensure all required environment variables are set in Replit
   - Database connections work only with Autoscale deployment

3. **Domain & SSL:**
   - Both deployment types get automatic HTTPS
   - Custom domains can be configured in Replit settings

## 🐛 Troubleshooting

### Common Issues:

1. **"index.html not found in dist/"**
   - Run: `node deploy-static.js`
   - Verify files are in correct location

2. **"Server bundle not found"**
   - Run: `node deploy-autoscale.js`
   - Check that `dist/index.js` exists

3. **"Build creates files in dist/public/ but expects in dist/"**
   - This is fixed by the deployment scripts
   - Use the appropriate script for your deployment type

## 📞 Support

If you encounter issues:
1. Run `node test-deployment.js` to diagnose problems
2. Check the Replit console for detailed error messages
3. Ensure your deployment type matches your build script

---

**Recommendation**: Use **Autoscale deployment** with `node deploy-autoscale.js` for the full YGR Function Hall experience.