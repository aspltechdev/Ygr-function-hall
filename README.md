# YGR Function Hall Website

A luxurious black and gold function hall website for YGR in Coimbatore with comprehensive venue showcase and booking functionality.

## 🚀 Quick Start

### Development
```bash
npm run dev
```

### Deployment

#### Static Deployment (Recommended for Demo)
```bash
node deploy-static.js
```

#### Full-Stack Deployment  
```bash
node deploy-autoscale.js
```

## 📁 Project Structure

```
├── client/                 # React frontend application
├── server/                 # Express.js backend
├── shared/                 # Shared types and schemas
├── attached_assets/        # Static assets (images, etc.)
├── deploy-static.js        # Static deployment script
├── deploy-autoscale.js     # Autoscale deployment script
├── vite.static.config.ts   # Optimized config for static deployment
└── deployment-guide.md     # Comprehensive deployment instructions
```

## 🛠️ Key Features

- **Luxurious Design**: Five-star hotel aesthetic with gold and black color scheme
- **Responsive Layout**: Mobile-first design optimized for all devices
- **Venue Showcase**: Comprehensive gallery of authentic venue photos
- **Booking System**: Contact forms for event inquiries
- **Dual Deployment**: Support for both static and full-stack hosting

## 📖 Documentation

- **[Deployment Guide](deployment-guide.md)** - Complete deployment instructions with troubleshooting
- **[Project Documentation](replit.md)** - Detailed project architecture and development guidelines

## 🔧 Technical Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Backend**: Express.js + TypeScript
- **Styling**: Tailwind CSS + shadcn/ui components
- **Database**: PostgreSQL with Drizzle ORM (configured for future use)
- **Deployment**: Replit Static/Autoscale

## 🚨 Deployment Issues Fixed

This project includes solutions for common Replit deployment errors:

- ✅ "Build creates files in dist/public/ but static deployment expects index.html in dist/"
- ✅ "Build configuration generates both server bundle and client files which is incompatible with static deployment"
- ✅ "Application is designed as a full-stack Express app but configured for static deployment"

## 📞 Support

For deployment issues, run the test script first:
```bash
node test-deployment.js
```

Then refer to the troubleshooting section in `deployment-guide.md`.