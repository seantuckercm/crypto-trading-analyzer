# Crypto Trading Signal Analyzer

A comprehensive cryptocurrency trading signal analyzer with advanced strategy backtesting, market scanning, and automated trading capabilities. Built with Next.js 14, TypeScript, and integrated with Kraken Exchange.

## Features

### Core Functionality
- 📊 **Market Scanner Dashboard** - Real-time crypto market analysis and scanning
- 🎯 **Technical Analysis Engine** - Multi-timeframe technical indicators and pattern recognition
- 📈 **Signal Generation** - Automated trading signals based on custom strategies
- 🔍 **Strategy Backtesting** - Historical performance validation for trading strategies
- 📝 **Watchlist Management** - Organize and track your favorite trading pairs
- 📊 **Signal History & Performance Tracking** - Track and analyze signal performance over time
- 🤖 **Scheduled Agent System** - Automated market scanning and signal generation

### Technical Features
- Real-time data integration with Kraken API
- Advanced charting with Recharts
- Secure authentication with Clerk
- PostgreSQL database with Supabase
- Responsive UI with Tailwind CSS and shadcn/ui
- TypeScript for type safety

## Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + shadcn/ui
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Clerk
- **Exchange API**: Kraken (via ccxt)
- **Charts**: Recharts
- **Deployment**: Vercel

## Project Structure

```
crypto-trading-analyzer/
├── src/
│   ├── app/              # Next.js app router pages
│   ├── components/       # React components
│   │   ├── ui/          # shadcn/ui components
│   │   ├── dashboard/   # Dashboard-specific components
│   │   ├── signals/     # Signal display components
│   │   └── trading/     # Trading interface components
│   ├── lib/             # Utility functions and helpers
│   │   ├── kraken/      # Kraken API integration
│   │   ├── strategies/  # Trading strategy implementations
│   │   ├── backtesting/ # Backtesting engine
│   │   └── supabase/    # Database utilities
│   ├── hooks/           # Custom React hooks
│   ├── types/           # TypeScript type definitions
│   └── config/          # Configuration files
├── public/              # Static assets
├── tests/               # Test files
└── docs/                # Documentation
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- Kraken account with API credentials
- Clerk account for authentication
- Supabase project for database

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/seantuckercorn/crypto-trading-analyzer.git
   cd crypto-trading-analyzer
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Edit `.env.local` and fill in your credentials:
   - Kraken API key and secret
   - Clerk publishable and secret keys
   - Supabase URL and keys

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Setting Up External Services

#### Kraken API
1. Log in to your Kraken account
2. Go to Settings → API
3. Create a new API key with required permissions
4. Copy the API key and secret to `.env.local`

#### Clerk Authentication
1. Create a project at [clerk.com](https://clerk.com)
2. Get your publishable and secret keys
3. Add them to `.env.local`
4. Configure sign-in/sign-up pages

#### Supabase Database
1. Create a project at [supabase.com](https://supabase.com)
2. Get your project URL and keys
3. Add them to `.env.local`
4. Run database migrations (coming soon)

## Development

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
npm run test     # Run tests (coming soon)
```

### Adding Components

To add new shadcn/ui components:
```bash
npx shadcn@latest add [component-name]
```

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import the project in Vercel
3. Add environment variables
4. Deploy

## Security Notes

⚠️ **Important Security Considerations**:
- Never commit `.env.local` or `kraken_api_credentials.txt` to version control
- Use environment variables for all sensitive credentials
- Implement proper API key rotation
- Enable 2FA on all connected services
- Review Kraken API key permissions regularly

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Support

For issues, questions, or contributions, please open an issue on GitHub.

## Roadmap

- [ ] Complete Technical Analysis Engine
- [ ] Implement Backtesting System
- [ ] Build Market Scanner Dashboard
- [ ] Add Automated Trading Capabilities
- [ ] Implement Signal Performance Analytics
- [ ] Add Multi-Exchange Support
- [ ] Mobile App Development

---

Built with ❤️ for crypto traders
