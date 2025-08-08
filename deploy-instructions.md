# Deployment Instructions for Render

## Prerequisites
1. GitHub account with this repository
2. Render account (https://render.com)
3. Neon Database account (https://neon.tech)

## Step 1: Set up Neon Database

1. Go to https://neon.tech and create a new project
2. Create a new database named `ai_learning_platform`
3. Copy the connection string (DATABASE_URL) from the dashboard
4. The connection string should look like: `postgresql://username:password@host/database?sslmode=require`

## Step 2: Deploy on Render

### Option A: Manual Web Service Setup (Recommended)
1. Go to Render dashboard and click "New +"
2. Select "Web Service"
3. Connect your GitHub repository
4. Configure the service:
   - **Name**: ai-learning-platform
   - **Environment**: Node
   - **Region**: Oregon (US West)
   - **Branch**: main
   - **Build Command**: `npm ci && npm run build`
   - **Start Command**: `npm start`

5. Add Environment Variables:
   - `NODE_ENV`: `production`
   - `DATABASE_URL`: `[Your Neon Database Connection String]`

6. Click "Create Web Service"

### Option B: Using render.yaml
1. Push your code to GitHub
2. Go to Render dashboard and click "New +"
3. Select "Blueprint" 
4. Connect your GitHub repository
5. Render will automatically detect the `render.yaml` file
6. The DATABASE_URL will be automatically configured
7. Click "Apply"

## Step 3: Database Migration

After deployment, the database tables will be automatically created when the application starts thanks to the Drizzle ORM configuration.

## Environment Variables Needed

- `DATABASE_URL`: Your Neon database connection string
- `NODE_ENV`: Set to `production`

## Build Configuration

The application builds both frontend and backend:
- Frontend: Built with Vite to `/dist/client`
- Backend: Built with esbuild to `/dist/index.js`

## Health Check

Once deployed, your app will be available at `https://your-app-name.onrender.com`

The application includes:
- 30-second loading screen with Eshan Ali branding
- AI voice narration for educational content
- Interactive timeline and chapter navigation
- PostgreSQL database integration for user progress tracking

## Troubleshooting

1. **Build fails**: Check that all dependencies are properly installed
2. **Database connection issues**: Verify your DATABASE_URL is correct and includes `?sslmode=require`
3. **App crashes on startup**: Check the logs in Render dashboard for specific error messages

## Performance Notes

- The app uses Neon's serverless PostgreSQL for optimal performance
- WebSocket connections are configured for the speech synthesis features
- Static assets are served efficiently through Render's CDN