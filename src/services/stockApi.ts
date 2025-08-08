import axios from 'axios';

export interface StockData {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  recommendation: "short-term" | "long-term";
  astroTag: string;
  confidence: number;
}

// Mock data for Indian stocks - updated to current market prices (Aug 2025)
const MOCK_STOCK_DATA: Record<string, { price: number; change: number; changePercent: number }> = {
  "TCS": { price: 4125.75, change: 32.50, changePercent: 0.79 },
  "INFY": { price: 1785.40, change: -15.60, changePercent: -0.87 },
  "RELIANCE": { price: 2890.25, change: 45.80, changePercent: 1.61 },
  "HDFCBANK": { price: 1712.30, change: 12.45, changePercent: 0.73 },
  "ICICIBANK": { price: 1245.85, change: 18.25, changePercent: 1.49 },
  "ITC": { price: 465.20, change: 5.40, changePercent: 1.17 },
  "LT": { price: 3685.50, change: -28.75, changePercent: -0.77 },
  "SBIN": { price: 825.40, change: 12.60, changePercent: 1.55 },
  "BAJFINANCE": { price: 7245.80, change: 95.25, changePercent: 1.33 },
  "MARUTI": { price: 11250.65, change: -85.40, changePercent: -0.75 },
  "ASIANPAINT": { price: 2875.35, change: 35.70, changePercent: 1.26 },
  "ONGC": { price: 315.80, change: 4.25, changePercent: 1.36 },
  "BHARTIARTL": { price: 1685.25, change: -12.85, changePercent: -0.76 },
  "WIPRO": { price: 565.40, change: 8.90, changePercent: 1.60 },
  "HCLTECH": { price: 1580.75, change: 22.45, changePercent: 1.44 },
  "KOTAKBANK": { price: 1845.60, change: -18.25, changePercent: -0.98 },
  "AXISBANK": { price: 1285.45, change: 25.80, changePercent: 2.05 },
  "ULTRACEMCO": { price: 11485.90, change: -65.30, changePercent: -0.57 },
  "NESTLEIND": { price: 2685.40, change: 42.75, changePercent: 1.62 },
  "HINDUNILVR": { price: 2485.30, change: 38.50, changePercent: 1.57 },
};

function generateRandomPriceVariation(basePrice: number): { price: number; change: number; changePercent: number } {
  // Add some random variation to make it feel more real-time
  const variation = (Math.random() - 0.5) * 0.02; // ±1% variation
  const newPrice = basePrice * (1 + variation);
  const change = newPrice - basePrice;
  const changePercent = (change / basePrice) * 100;
  
  return {
    price: Number(newPrice.toFixed(2)),
    change: Number(change.toFixed(2)),
    changePercent: Number(changePercent.toFixed(2))
  };
}

export async function fetchStockPrices(symbols: string[]): Promise<Record<string, { price: number; change: number; changePercent: number }>> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1500));
  
  const result: Record<string, { price: number; change: number; changePercent: number }> = {};
  
  symbols.forEach(symbol => {
    const baseData = MOCK_STOCK_DATA[symbol];
    if (baseData) {
      result[symbol] = generateRandomPriceVariation(baseData.price);
    } else {
      // Fallback for unknown Indian stocks
      result[symbol] = {
        price: 100 + Math.random() * 5000, // INR range 100-5100 for smaller cap stocks
        change: (Math.random() - 0.5) * 100,
        changePercent: (Math.random() - 0.5) * 5
      };
    }
  });
  
  return result;
}

// For production use with a real API:
/*
export async function fetchStockPricesReal(symbols: string[]): Promise<Record<string, StockPrice>> {
  const API_KEY = "your_api_key_here";
  const promises = symbols.map(async (symbol) => {
    try {
      const response = await axios.get(`https://www.alphavantage.co/query`, {
        params: {
          function: 'GLOBAL_QUOTE',
          symbol: symbol,
          apikey: API_KEY
        }
      });
      
      const quote = response.data['Global Quote'];
      return {
        symbol,
        price: parseFloat(quote['05. price']),
        change: parseFloat(quote['09. change']),
        changePercent: parseFloat(quote['10. change percent'].replace('%', ''))
      };
    } catch (error) {
      console.error(`Error fetching data for ${symbol}:`, error);
      return null;
    }
  });
  
  const results = await Promise.all(promises);
  const stockData: Record<string, StockPrice> = {};
  
  results.forEach((result, index) => {
    if (result) {
      stockData[symbols[index]] = result;
    }
  });
  
  return stockData;
}
*/