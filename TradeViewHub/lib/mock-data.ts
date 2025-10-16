export interface Asset {
  symbol: string
  name: string
  value: number
  allocation: number
  change24h: number
  icon: string
}

export interface Transaction {
  id: string
  type: "swap" | "transfer" | "receive"
  from: string
  to: string
  amount: string
  token: string
  timestamp: Date
  hash: string
}

export interface Wallet {
  address: string
  ens?: string
  totalValue: number
  pnl24h: number
  pnlPercentage: number
  followers: number
  isFollowing: boolean
  trending?: boolean
  topPerformer?: boolean
  assets: Asset[]
  transactions: Transaction[]
}

export interface Notification {
  id: string
  type: "follow" | "transaction" | "alert"
  title: string
  message: string
  timestamp: Date
  read: boolean
}

export const mockWallets: Wallet[] = [
  {
    address: "0x742d35Cc6634C0532925a3b844Bc9e7595f0bEb",
    ens: "vitalik.eth",
    totalValue: 4250000,
    pnl24h: 125000,
    pnlPercentage: 3.03,
    followers: 15420,
    isFollowing: true,
    trending: true,
    topPerformer: true,
    assets: [
      { symbol: "ETH", name: "Ethereum", value: 2500000, allocation: 58.8, change24h: 2.5, icon: "⟠" },
      { symbol: "USDC", name: "USD Coin", value: 850000, allocation: 20.0, change24h: 0.01, icon: "💵" },
      { symbol: "UNI", name: "Uniswap", value: 450000, allocation: 10.6, change24h: 5.2, icon: "🦄" },
      { symbol: "AAVE", name: "Aave", value: 300000, allocation: 7.1, change24h: -1.8, icon: "👻" },
      { symbol: "MKR", name: "Maker", value: 150000, allocation: 3.5, change24h: 4.1, icon: "🏛️" },
    ],
    transactions: [
      {
        id: "1",
        type: "swap",
        from: "USDC",
        to: "ETH",
        amount: "50,000",
        token: "USDC",
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        hash: "0xabc123def456789abc123def456789abc123def4",
      },
      {
        id: "2",
        type: "receive",
        from: "0x123...456",
        to: "vitalik.eth",
        amount: "25",
        token: "ETH",
        timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
        hash: "0xdef456789abc123def456789abc123def456789a",
      },
      {
        id: "3",
        type: "transfer",
        from: "vitalik.eth",
        to: "0x789...012",
        amount: "10",
        token: "ETH",
        timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
        hash: "0x789abc123def456789abc123def456789abc123d",
      },
      {
        id: "4",
        type: "swap",
        from: "ETH",
        to: "UNI",
        amount: "15",
        token: "ETH",
        timestamp: new Date(Date.now() - 12 * 60 * 60 * 1000),
        hash: "0x456def789abc123def456789abc123def456789a",
      },
    ],
  },
  {
    address: "0x8888887dD1d7e9c7C6cFD8B8B8B8B8B8B8B8B8B8",
    ens: "pranksy.eth",
    totalValue: 8750000,
    pnl24h: -45000,
    pnlPercentage: -0.51,
    followers: 8920,
    isFollowing: true,
    trending: false,
    topPerformer: false,
    assets: [
      { symbol: "ETH", name: "Ethereum", value: 5250000, allocation: 60.0, change24h: -0.8, icon: "⟠" },
      { symbol: "WBTC", name: "Wrapped Bitcoin", value: 2100000, allocation: 24.0, change24h: 1.2, icon: "₿" },
      { symbol: "LINK", name: "Chainlink", value: 875000, allocation: 10.0, change24h: -2.5, icon: "🔗" },
      { symbol: "CRV", name: "Curve", value: 525000, allocation: 6.0, change24h: 3.8, icon: "📈" },
    ],
    transactions: [
      {
        id: "5",
        type: "swap",
        from: "WBTC",
        to: "ETH",
        amount: "2.5",
        token: "WBTC",
        timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
        hash: "0x111222333444555666777888999aaabbbcccddd",
      },
      {
        id: "6",
        type: "receive",
        from: "0xaaa...bbb",
        to: "pranksy.eth",
        amount: "100",
        token: "LINK",
        timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
        hash: "0x222333444555666777888999aaabbbcccdddeee",
      },
      {
        id: "7",
        type: "swap",
        from: "CRV",
        to: "ETH",
        amount: "5,000",
        token: "CRV",
        timestamp: new Date(Date.now() - 10 * 60 * 60 * 1000),
        hash: "0x333444555666777888999aaabbbcccdddeeefff",
      },
    ],
  },
  {
    address: "0x9999999999999999999999999999999999999999",
    ens: "whale.eth",
    totalValue: 15200000,
    pnl24h: 380000,
    pnlPercentage: 2.56,
    followers: 22150,
    isFollowing: false,
    trending: true,
    topPerformer: true,
    assets: [
      { symbol: "ETH", name: "Ethereum", value: 9120000, allocation: 60.0, change24h: 2.8, icon: "⟠" },
      { symbol: "USDT", name: "Tether", value: 3040000, allocation: 20.0, change24h: 0.0, icon: "💲" },
      { symbol: "BNB", name: "Binance Coin", value: 1520000, allocation: 10.0, change24h: 1.5, icon: "🔶" },
      { symbol: "MATIC", name: "Polygon", value: 1520000, allocation: 10.0, change24h: 4.2, icon: "🟣" },
    ],
    transactions: [
      {
        id: "8",
        type: "receive",
        from: "0xccc...ddd",
        to: "whale.eth",
        amount: "500",
        token: "ETH",
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
        hash: "0x444555666777888999aaabbbcccdddeeefffaaa",
      },
      {
        id: "9",
        type: "swap",
        from: "USDT",
        to: "ETH",
        amount: "250,000",
        token: "USDT",
        timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
        hash: "0x555666777888999aaabbbcccdddeeefffaaabbb",
      },
      {
        id: "10",
        type: "transfer",
        from: "whale.eth",
        to: "0xeee...fff",
        amount: "50",
        token: "BNB",
        timestamp: new Date(Date.now() - 7 * 60 * 60 * 1000),
        hash: "0x666777888999aaabbbcccdddeeefffaaabbbccc",
      },
      {
        id: "11",
        type: "swap",
        from: "MATIC",
        to: "ETH",
        amount: "10,000",
        token: "MATIC",
        timestamp: new Date(Date.now() - 14 * 60 * 60 * 1000),
        hash: "0x777888999aaabbbcccdddeeefffaaabbbcccddd",
      },
    ],
  },
]

export const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "transaction",
    title: "Large Transaction Detected",
    message: "vitalik.eth swapped 50,000 USDC for ETH",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    read: false,
  },
  {
    id: "2",
    type: "alert",
    title: "Price Alert",
    message: "ETH reached your target price of $3,500",
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000),
    read: false,
  },
  {
    id: "3",
    type: "follow",
    title: "New Follower",
    message: "whale.eth started following your wallet",
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000),
    read: true,
  },
  {
    id: "4",
    type: "transaction",
    title: "Portfolio Update",
    message: "Your portfolio value increased by 3.2%",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    read: true,
  },
]

export const chartData = [
  { time: "00:00", value: 4100000 },
  { time: "04:00", value: 4050000 },
  { time: "08:00", value: 4180000 },
  { time: "12:00", value: 4220000 },
  { time: "16:00", value: 4150000 },
  { time: "20:00", value: 4250000 },
]
