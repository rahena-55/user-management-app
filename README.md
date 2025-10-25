# User Management App

A React application for managing user profiles with features like avatar upload, PDF resume management, and detailed user information.

## Prerequisites

- Node.js 16.x or later
- npm 8.x or later

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd user-management-app
```

2. Install dependencies:
```bash
npm install
```

## Running the Application

To start the development server:
```bash
npm start
```

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

The application will be available at [http://localhost:3000](http://localhost:3000)

To create a production build:
```bash
npm run build
```

The build files will be created in the `build` folder. You can serve these files using any static file server.

## Features

- User profile management with avatar upload
- PDF resume upload and preview
- Detailed user information including:
  - Basic information
  - Education & Skills
  - Work Experience
- Responsive design with Tailwind CSS

## Project Structure

```
src/
  ├── components/     # React components
  ├── data/          # Data files
  ├── hooks/         # Custom React hooks
  ├── styles/        # CSS styles
  └── utils/         # Utility functions
```

## Technology Stack

- React
- Tailwind CSS
- Font Awesome Icons

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Deployment Options

1. **Static Hosting (Recommended)**:
   - Netlify
   - Vercel
   - GitHub Pages
   - AWS S3 + CloudFront

2. **Node.js Hosting**:
   - Heroku
   - DigitalOcean
   - AWS Elastic Beanstalk

## Quick Deploy Methods

### Deploy to Netlify:
1. Create a Netlify account
2. Connect your repository
3. Set build command: `npm run build`
4. Set publish directory: `build`

### Deploy to Vercel:
1. Create a Vercel account
2. Import your repository
3. Vercel will automatically detect React settings
4. Click Deploy

### Serve Locally (Production Build):
1. Install serve globally:
```bash
npm install -g serve
```

2. Build and serve:
```bash
npm run build
serve -s build
```
