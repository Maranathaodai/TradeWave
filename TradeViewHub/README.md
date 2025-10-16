# TradeWave

TradeWave is a professional, institutional-grade Web3 social trading platform built with Next.js, TypeScript, and the Zerion API. Track top-performing crypto wallets, view real-time portfolio data, PnL, and transaction history.

## Features

- **Real-time Portfolio Tracking**: Live wallet balances, positions, and PnL data via Zerion API
- **Transaction History**: Decoded transaction data with automatic refresh
- **Social Following**: Follow and track multiple wallets simultaneously
- **Advanced Search**: Search and discover trending wallets
- **Dark/Light Mode**: Professional fintech-grade theming
- **Real-time Updates**: Automatic data refresh every 30-60 seconds

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Data Fetching**: SWR for real-time updates
- **API**: Zerion API for onchain data
- **Charts**: Recharts

## Getting Started

### Prerequisites

- Node.js 18+ installed
- Zerion API key ([Get one here](https://developers.zerion.io/))

### Installation

1. Clone the repository:
\`\`\`bash
git clone <your-repo-url>
cd web3-copytrade-hub
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Set up environment variables:

Create a `.env.local` file in the root directory:

\`\`\`env
ZERION_API_KEY=your_zerion_api_key_here
\`\`\`

4. Run the development server:
\`\`\`bash
npm run dev
\`\`\`

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `ZERION_API_KEY` | Your Zerion API key for accessing onchain data | Yes |

## Project Structure

\`\`\`
├── app/                    # Next.js app directory
│   ├── page.tsx           # Dashboard page
│   ├── follow/            # Followed wallets page
│   ├── explore/           # Explore wallets page
│   ├── settings/          # Settings page
│   └── api/               # API routes
│       └── wallet/        # Wallet data endpoints
├── components/            # React components
│   ├── layout.tsx         # Main layout with sidebar
│   ├── wallet-card.tsx    # Wallet display card
│   └── ...
├── lib/                   # Utilities and helpers
│   ├── zerion-client.ts   # Zerion API client
│   ├── use-wallet-data.ts # SWR hooks for data fetching
│   └── mock-data.ts       # Mock data for demo
└── public/                # Static assets
\`\`\`

## API Routes

- `GET /api/wallet/[address]/portfolio` - Get wallet portfolio data
- `GET /api/wallet/[address]/transactions` - Get wallet transaction history
- `GET /api/wallet/[address]/positions` - Get wallet DeFi positions

## Features in Detail

### Real-time Portfolio Tracking
Uses Zerion API to fetch live wallet data including:
- Total portfolio value
- 24h PnL and percentage change
- Asset breakdown with allocations
- DeFi positions

### Transaction History
Displays decoded transaction data with:
- Transaction type (send, receive, swap, etc.)
- Timestamps
- Links to block explorers
- Auto-refresh every 60 seconds

### Social Following
- Follow multiple wallets
- Track combined portfolio value
- View average PnL across followed wallets
- Persistent storage using localStorage

### Search & Discovery
- Search wallets by address or ENS name
- Filter by trending or top performers
- Featured wallet spotlight

## Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add your `ZERION_API_KEY` environment variable
4. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this project for your own purposes.

## Acknowledgments

- Built with [Zerion API](https://developers.zerion.io/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Inspired by professional fintech platforms like Bloomberg Terminal and Zerion Web

## Support

For issues or questions, please open an issue on GitHub or contact the maintainers.
