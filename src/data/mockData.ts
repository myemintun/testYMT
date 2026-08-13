import { MarketItem, CommunityIdea, StoryItem, SpaceStory } from '../types';

export const INITIAL_MARKETS: MarketItem[] = [
  {
    symbol: 'S&P 500',
    name: 'S&P 500 Index',
    price: '5,026.61',
    change: '+53.20',
    changePercent: 1.07,
    changeType: 'up',
    category: 'index',
    high: '5,038.10',
    low: '4,980.25',
    volume: '3.42B',
    sparkline: [4980, 4992, 4985, 5010, 5005, 5026.61],
  },
  {
    symbol: 'Nasdaq 100',
    name: 'US Tech 100',
    price: '17,962.40',
    change: '+221.80',
    changePercent: 1.25,
    changeType: 'up',
    category: 'index',
    high: '18,010.50',
    low: '17,800.10',
    volume: '2.18B',
    sparkline: [17800, 17850, 17820, 17900, 17940, 17962.40],
  },
  {
    symbol: 'BTCUSD',
    name: 'Bitcoin / US Dollar',
    price: '64,900.00',
    change: '-293.40',
    changePercent: -0.45,
    changeType: 'down',
    category: 'crypto',
    high: '65,800.00',
    low: '64,200.00',
    volume: '28.4B',
    sparkline: [65800, 65400, 65100, 64800, 65200, 64900.00],
  },
  {
    symbol: 'ETHUSD',
    name: 'Ethereum / US Dollar',
    price: '3,450.20',
    change: '+71.00',
    changePercent: 2.10,
    changeType: 'up',
    category: 'crypto',
    high: '3,490.00',
    low: '3,380.00',
    volume: '14.2B',
    sparkline: [3380, 3395, 3410, 3430, 3420, 3450.20],
  },
  {
    symbol: 'US10Y',
    name: 'US 10-Year Treasury Yield',
    price: '4.125%',
    change: '0.00',
    changePercent: 0.00,
    changeType: 'flat',
    category: 'bonds',
    high: '4.150%',
    low: '4.110%',
    volume: '120K',
    sparkline: [4.12, 4.13, 4.11, 4.12, 4.125],
  },
  {
    symbol: 'Gold',
    name: 'Gold / US Dollar',
    price: '2,034.12',
    change: '+17.15',
    changePercent: 0.85,
    changeType: 'up',
    category: 'commodity',
    high: '2,042.00',
    low: '2,020.50',
    volume: '185K',
    sparkline: [2020, 2024, 2028, 2030, 2034.12],
  },
  {
    symbol: 'AAPL',
    name: 'Apple Inc.',
    price: '182.50',
    change: '-0.22',
    changePercent: -0.12,
    changeType: 'down',
    category: 'index',
    high: '184.10',
    low: '181.80',
    volume: '54.1M',
    sparkline: [183.5, 183.0, 182.8, 182.1, 182.5],
  },
  {
    symbol: 'NVDA',
    name: 'NVIDIA Corporation',
    price: '875.28',
    change: '+28.40',
    changePercent: 3.35,
    changeType: 'up',
    category: 'index',
    high: '880.00',
    low: '850.10',
    volume: '42.8M',
    sparkline: [850, 858, 864, 870, 875.28],
  },
];

export const COMMUNITY_IDEAS: CommunityIdea[] = [
  {
    id: 'idea-1',
    author: 'TradingView',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_jXHw4DyBjO6EIaMOivhdjU_a7y2L_eBjMmUiX9_ndNQ0Pa3y2HqvkATDzpDQxeu4k3pB4NiXhlBDHCQJ8YT0OeqsvWOMVrlQjWZRIXDl3TyXtwqDuhmN40rgR8_yvqY43F1p6KMd4WgrDinXEu4sF_hNkOHREGzIfkqiS9iJq5iPyxtbFcMANvHgIN46rbO0Lk8cQrky-6YnS2IbcwPiwJQvbbqTkkW9mb20s21NH1orzsdLsxH9',
    authorBadge: 'Official Editorial',
    symbol: 'BRK.A',
    title: 'Berkshire Turns Buyer: What’s Buffett’s Successor Shopping For?',
    summary: 'So... bottom’s in? Berkshire Hathaway NYSE:BRK.A is probably about as far from the average retail trade as you can get. Warren Buffett resisted splitting its Class A shares largely because he wanted long-term owners...',
    fullText: `So... bottom’s in? Berkshire Hathaway NYSE:BRK.A is probably about as far from the average retail trade as you can get. Warren Buffett resisted splitting its Class A shares largely because he wanted long-term value investors rather than short-term speculators.

In Berkshire's recent 13F filing and quarterly report, cash reserves reached a record $167.6 billion, yet Greg Abel and team have quietly accelerated selective purchases in energy infrastructure, Japanese trading houses, and high-yielding defensive financials.

Key Takeaways for Investors:
1. Capital Allocation Shift: Increased exposure to capital-intensive businesses with inflation-indexed revenue.
2. Share Repurchase Pacing: Repurchase activity moderated as valuations neared historical P/B upper bands.
3. Market Implication: Buffett's cash pile acts as both a dry powder reserve for distressed opportunities and an anchor during market volatility.`,
    date: 'Aug 12, 2026',
    timeAgo: '3 hours ago',
    isEditorsPick: true,
    likesCount: 1420,
    commentsCount: 384,
  },
  {
    id: 'idea-2',
    author: 'tohaitrieu',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_t_YLsGEe8IUbqqDKAyZnDUN2x7eI73b5GVAZmA-EavTrDpGhWliIyNOcJSkwqj6ojyLs-Foyezi0F5V86LryKwo3vhbf75GZIpB_szBSmS2ElLO0nQy3Zw_1pdy02nBIy4baYXhovpLbUSIHh51yWmpKN5ryaRKXhqBk1RiyANNBSvnXecExM7HdO74gEMQpG4P0oDmuGIwQkum8ggB5RLkoQ1zbcdbcXQmn3qyhOOkFv9WpNKD9',
    symbol: 'XAUUSD',
    direction: 'Long',
    title: 'Gold Week 33/2026: A $330 Rally and the Trap Above',
    summary: 'My short from last week survived exactly two sessions. On Monday, price tagged the 4,070-4,083 zone I had marked in the week 32 article. The order filled, price slipped toward 4,042, and I closed part of it...',
    fullText: `My short from last week survived exactly two sessions. On Monday, price tagged the 4,070-4,083 zone I had marked in the week 32 article. The order filled, price slipped toward 4,042, and I closed part of it before momentum violently flipped upward.

Technically, Gold (XAUUSD) has completed a clean 5-wave Elliott Impulse on the 4-hour timeframe. Central bank reserve accumulation combined with falling real yields has pushed bullion to retest resistance near $2,035-$2,050.

Trading Plan:
- Entry: Re-entry on pullback to $2,022 - $2,028
- Stop Loss: Below $2,008
- Take Profit 1: $2,045
- Take Profit 2: $2,068

Watch out for upcoming US CPI data which could trigger rapid spikes in interest rate expectations!`,
    date: 'Aug 11, 2026',
    timeAgo: '5 hours ago',
    isEditorsPick: true,
    likesCount: 890,
    commentsCount: 192,
  },
  {
    id: 'idea-3',
    author: 'MMBTtrader',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD8ST2-skX4cQ6fqT8RqEn9f31nzs8W145Re-GWGWvtOsJkGgu3LOZT1BkDOyLSDcu8UwNYVDRqfUG7ztHfvbW8bEqlqjr76tGwELiqDIdNnvqkmEhZxGVT646jXr45YhPKYpfW6dDBL-O-NfdLMGpie4HxvmoVJldzlRT15O9vV6nbBUVzZy0tjKa_CBekk9FE-TQYR4a059uiHZKAY3-Ktm15G1LFQi0TKtD9a7CdIjE1g5NnAg-R',
    symbol: 'BTCUSDT',
    direction: 'Long',
    title: 'Bitcoin this week will pump above 67K or strong dump will cook',
    summary: 'This week, Bitcoin will either pump above 67K or experience a strong dump. The reason is that 67K is a major resistance zone and also aligns with the neckline of an inverse Head and Shoulders pattern...',
    fullText: `This week, Bitcoin will either pump above 67K or experience a strong dump. The reason is that 67K is a major resistance zone and also aligns with the neckline of an inverse Head and Shoulders pattern on the daily chart.

Key Metrics to Monitor:
- On-chain exchange inflows have dropped 18% week-over-week.
- Funding rates across perpetual markets remain healthy at +0.008%.
- CME Futures open interest reached a fresh monthly high.

If buyers break $67,200 with heavy spot volume, the next liquidity target sits at $71,500. Conversely, failing to hold $63,800 opens a retest of the $60,500 support block. Trade with proper risk management!`,
    date: 'Aug 12, 2026',
    timeAgo: '7 hours ago',
    isEditorsPick: true,
    likesCount: 2310,
    commentsCount: 512,
  },
  {
    id: 'idea-4',
    author: 'CryptoQuant_Official',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB_jXHw4DyBjO6EIaMOivhdjU_a7y2L_eBjMmUiX9_ndNQ0Pa3y2HqvkATDzpDQxeu4k3pB4NiXhlBDHCQJ8YT0OeqsvWOMVrlQjWZRIXDl3TyXtwqDuhmN40rgR8_yvqY43F1p6KMd4WgrDinXEu4sF_hNkOHREGzIfkqiS9iJq5iPyxtbFcMANvHgIN46rbO0Lk8cQrky-6YnS2IbcwPiwJQvbbqTkkW9mb20s21NH1orzsdLsxH9',
    symbol: 'ETHUSD',
    direction: 'Long',
    title: 'Ethereum Layer 2 Gas Consumption Reaches All-Time High',
    summary: 'Arbitrum, Base, and Optimism rollups now process over 85% of total Ethereum transactions, resulting in record staking yields for validators...',
    fullText: `With the rollout of proto-danksharding blobs, Layer 2 transaction costs have plummeted while throughput has scaled exponentially. Ethereum network revenue is stabilizing around fee burns.

Target range: $3,600 to $3,850 over the coming quarter.`,
    date: 'Aug 10, 2026',
    timeAgo: '1 day ago',
    isEditorsPick: false,
    likesCount: 654,
    commentsCount: 98,
  },
  {
    id: 'idea-5',
    author: 'MacroVision_Research',
    avatarUrl: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_t_YLsGEe8IUbqqDKAyZnDUN2x7eI73b5GVAZmA-EavTrDpGhWliIyNOcJSkwqj6ojyLs-Foyezi0F5V86LryKwo3vhbf75GZIpB_szBSmS2ElLO0nQy3Zw_1pdy02nBIy4baYXhovpLbUSIHh51yWmpKN5ryaRKXhqBk1RiyANNBSvnXecExM7HdO74gEMQpG4P0oDmuGIwQkum8ggB5RLkoQ1zbcdbcXQmn3qyhOOkFv9WpNKD9',
    symbol: 'US10Y',
    direction: 'Short',
    title: '10-Year Yield Peak Signal: Bond Duration Analysis',
    summary: 'Treasury auctions demonstrate robust foreign appetite as disinflationary trends solidify across global core indexes...',
    fullText: `The 10-Year Yield is forming a classic double-top near 4.35%. Expect yields to drift toward 3.85% over the next 6 months as central bank easing cycles kick off globally.`,
    date: 'Aug 09, 2026',
    timeAgo: '2 days ago',
    isEditorsPick: false,
    likesCount: 420,
    commentsCount: 61,
  },
];

export const TOP_STORIES: StoryItem[] = [
  {
    id: 'story-1',
    timeAgo: '10 mins ago',
    title: 'CPI Data Release Prompts Massive Swings in Tech Sector',
    summary: 'Headline consumer price index cooled slightly below consensus estimates, sparking sudden volatility across major semiconductor and cloud enterprise equities.',
    source: 'Bloomberg Financial',
    category: 'Economy',
    readTime: '3 min read',
    impact: 'High',
  },
  {
    id: 'story-2',
    timeAgo: '1 hour ago',
    title: 'Federal Reserve Hints at Possible Rate Cut by Year-End',
    summary: 'FOMC minutes indicate growing confidence among monetary policy committee members that labor market normalization reduces inflationary pressure.',
    source: 'Wall Street Journal',
    category: 'Central Banking',
    readTime: '4 min read',
    impact: 'High',
  },
  {
    id: 'story-3',
    timeAgo: '2 hours ago',
    title: 'Palantir Secures New $1B Defense Contract, Shares Surge',
    summary: 'Artificial intelligence software suite selected for multi-branch military logistics and decision intelligence modernization across NATO defense networks.',
    source: 'Reuters',
    category: 'Earnings & Contracts',
    readTime: '2 min read',
    impact: 'Medium',
  },
  {
    id: 'story-4',
    timeAgo: '4 hours ago',
    title: 'Oil Futures Drop Below $80 Amid Supply Glut Concerns',
    summary: 'WTI Crude benchmarks decline as non-OPEC output increases faster than expected while seasonal refining maintenance dampens spot demand.',
    source: 'Financial Times',
    category: 'Commodities',
    readTime: '3 min read',
    impact: 'Medium',
  },
  {
    id: 'story-5',
    timeAgo: '5 hours ago',
    title: 'Bitcoin Dominance Hits 54% as Altcoins Bleed Against Major Pair',
    summary: 'Capital flows concentrate into Bitcoin and top-tier liquid digital assets while speculative altcoin pairs experience liquidity contraction.',
    source: 'CoinDesk',
    category: 'Crypto',
    readTime: '2 min read',
    impact: 'High',
  },
  {
    id: 'story-6',
    timeAgo: '7 hours ago',
    title: 'Global Semiconductor Sales Jump 18.5% Year-Over-Year',
    summary: 'Semiconductor Industry Association reports record demand for high-bandwidth memory chips and advanced foundry wafers.',
    source: 'MarketWatch',
    category: 'Technology',
    readTime: '3 min read',
    impact: 'Low',
  },
];

export const SPACE_STORY_DATA: SpaceStory = {
  title: 'See our space story',
  subtitle: 'With astronaut Scott "Kidd" Poteet',
  astronautName: 'Scott "Kidd" Poteet',
  astronautRole: 'Polaris Dawn Mission Pilot & Experienced Aviator',
  description: 'TradingView partnered with the Polaris Dawn mission to send our symbolic trading flag and mission payload into high Earth orbit. Just as precision charting guides trading decisions down on Earth, advanced navigation and discipline guide space exploration into the cosmos.',
  missionDetails: [
    'Reached an orbital altitude of over 1,400 km — the highest Earth orbit since the Apollo program.',
    'Executed the first commercial spacewalk (EVA) testing next-generation suit telemetry.',
    'Carried TradingView data visualization tools to test orbital display interfaces in zero gravity.',
  ],
  imageUrl: 'https://lh3.googleusercontent.com/aida/AP1WRLuueV0cQfqmIKqN2QeMq-N0B_F19CWSxCYe4wj-ZOu-jQAtEf_nm6HbQFMem9jUtqO7tEEKAtofE3cSIqhLtzAcgD9Mjkt1nJPztlqD6jwVl0Kp3zsz8d5EdRuJhxIZRHtxBHd2DebzaXheoNdY_KE2AlEUgUOBzzpuG12gNGoTdbSx4ZrmwHg7xmvRG75vV_4NUFYRM08e0_peWgfYdYsGuAMmq66498auikujo-zn-dvkvnYRYX1GPiE',
  videoPoster: 'https://lh3.googleusercontent.com/aida/AP1WRLuueV0cQfqmIKqN2QeMq-N0B_F19CWSxCYe4wj-ZOu-jQAtEf_nm6HbQFMem9jUtqO7tEEKAtofE3cSIqhLtzAcgD9Mjkt1nJPztlqD6jwVl0Kp3zsz8d5EdRuJhxIZRHtxBHd2DebzaXheoNdY_KE2AlEUgUOBzzpuG12gNGoTdbSx4ZrmwHg7xmvRG75vV_4NUFYRM08e0_peWgfYdYsGuAMmq66498auikujo-zn-dvkvnYRYX1GPiE',
};
