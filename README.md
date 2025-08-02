
# OneToOneConnect Backend API

Node.js + TypeScript backend for OneToOneConnect, a corporate dating app. Provides endpoints for authentication, profile management, swiping, notifications, chat, and logout.

## Features

- Corporate email signup/login
- Profile creation & editing
- Swipe left/right, view history
- Notifications for matches
- Chat for mutual matches
- Secure password storage (bcrypt)
- JWT authentication
- Centralized error handling & logging

## Development Tools

- ESLint & Prettier for code quality
- Nodemon for live development

## Getting Started

1. Install dependencies: `npm install`
2. Start development server: `npm run dev`

## Folder Structure

- `src/` - Source code
- `src/routes/` - API endpoints
- `src/controllers/` - Request handlers
- `src/models/` - Data models
- `src/middleware/` - Auth, error handling, logging
- `src/utils/` - Utility functions

## Environment Variables

Create a `.env` file:

```env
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
