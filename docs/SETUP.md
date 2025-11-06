
# Setup Guide

## Prerequisites
- Node.js 18 or higher
- npm or yarn package manager
- Git

## Step-by-Step Setup

### 1. Clone Repository
```bash
git clone https://github.com/seantuckercorn/crypto-trading-analyzer.git
cd crypto-trading-analyzer
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Environment Variables
Copy `.env.local.example` to `.env.local` and fill in your credentials.

### 4. Kraken API Setup
1. Log in to Kraken
2. Navigate to Settings → API
3. Create new API key
4. Add key to `.env.local`

### 5. Clerk Setup
1. Create account at clerk.com
2. Create new application
3. Copy keys to `.env.local`

### 6. Supabase Setup
1. Create account at supabase.com
2. Create new project
3. Copy URL and keys to `.env.local`

### 7. Run Development Server
```bash
npm run dev
```

Navigate to http://localhost:3000

## Troubleshooting

### Common Issues
- **Module not found**: Run `npm install`
- **API errors**: Check environment variables
- **Build errors**: Clear `.next` folder and rebuild

More documentation coming soon...
