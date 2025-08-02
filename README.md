# OneToOneConnect Backend API

This is the Node.js + TypeScript backend for OneToOneConnect, a dating app for corporate employees. It includes endpoints for authentication, profile management, swiping, notifications, chat, and logout. 

## Features
- Signup/Login with corporate email validation
- Profile creation and editing
- Swipe left/right, view swipe history
- Notifications for right swipes
- Chat on mutual right swipes
- Secure password storage
- JWT authentication
- Centralized error handling and logging

## Development
- ESLint and Prettier for code quality
- Nodemon for development

## Getting Started
1. Install dependencies: `npm install`
2. Run in development: `npm run dev`

## Folder Structure
- `/src` - Source code
- `/src/routes` - API endpoints
- `/src/controllers` - Request handlers
- `/src/models` - Data models
- `/src/middleware` - Auth, error handling, logging
- `/src/utils` - Utility functions

## Environment Variables
Create a `.env` file with:
```
PORT=5000
JWT_SECRET=your_jwt_secret
DB_URL=your_database_url
```

## Scripts
- `npm run dev` - Start server with nodemon
- `npm run build` - Compile TypeScript
- `npm start` - Run compiled code

## License
MIT
