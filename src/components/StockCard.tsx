import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Star, DollarSign, ExternalLink } from "lucide-react";

interface Stock {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePercent: number;
  recommendation: "short-term" | "long-term";
  astroTag: string;
  confidence: number;
}

interface Props {
  stock: Stock;
  reason?: string;
}

export const StockCard = ({ stock, reason }: Props) => {
  const isPositive = stock.change >= 0;
  const confidenceStars = Math.round(stock.confidence / 20);
  
  // Format the reason text
  let mainReason = reason || stock.astroTag;
  let firstSentence = mainReason;
  let rest = '';
  if (mainReason && mainReason.includes('.')) {
    const idx = mainReason.indexOf('.') + 1;
    firstSentence = mainReason.slice(0, idx);
    rest = mainReason.slice(idx).trim();
  }

  const handleStockClick = () => {
    // Open Google Finance for the stock in a new tab
    const googleFinanceUrl = `https://www.google.com/finance/quote/${stock.symbol}:NSE`;
    window.open(googleFinanceUrl, '_blank');
  };

  return (
    <Card className="astro-card group h-full">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between">
          <div>
            <CardTitle 
              className="text-lg font-bold text-gray-900 cursor-pointer hover:text-blue-600 transition-colors flex items-center gap-1"
              onClick={handleStockClick}
            >
              {stock.symbol}
              <ExternalLink className="h-4 w-4" />
            </CardTitle>
            <p className="text-sm text-gray-600">{stock.name}</p>
          </div>
          <Badge className="bg-green-100 text-green-700 font-medium px-2 py-1 rounded text-xs">
            {stock.recommendation === 'short-term' ? 'Short-Term' : 'Long-Term'}
          </Badge>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {/* Price Section */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-blue-600">
              ₹ {stock.price.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
            {isPositive ? (
              <TrendingUp className="h-5 w-5 text-green-600" />
            ) : (
              <TrendingDown className="h-5 w-5 text-red-600" />
            )}
          </div>
          <div className={`font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
            {isPositive ? '+' : ''}₹{stock.change.toFixed(2)} ({stock.changePercent.toFixed(2)}%)
          </div>
        </div>

        {/* Astro Insight Section */}
        <div className="space-y-2">
          <div className="text-xs text-gray-500">Astro Insight</div>
          <div className="text-sm text-gray-700">
            <strong>{firstSentence}</strong>
            {rest && (
              <>
                <br />
                <span className="italic">{rest}</span>
              </>
            )}
          </div>
        </div>

        {/* Cosmic Confidence */}
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-700">Cosmic Confidence:</span>
          <div className="flex items-center gap-1">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`h-4 w-4 ${i < confidenceStars ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'}`} 
              />
            ))}
            <span className="text-sm text-gray-500 ml-1">({stock.confidence})</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};