// Mock astrology logic for stock recommendations
// In a real app, this would be much more sophisticated

interface BirthDetails {
  dateOfBirth: string;
  timeOfBirth: string;
  placeOfBirth: string;
  investmentType: "short-term" | "long-term";
  investmentAmount: string;
}

interface AstroRecommendation {
  symbol: string;
  name: string;
  astroTag: string;
  confidence: number;
  recommendation: "short-term" | "long-term";
}

const STOCK_POOL = [
  { symbol: "TCS", name: "Tata Consultancy Services" },
  { symbol: "INFY", name: "Infosys Limited" },
  { symbol: "RELIANCE", name: "Reliance Industries Ltd" },
  { symbol: "HDFCBANK", name: "HDFC Bank Limited" },
  { symbol: "ICICIBANK", name: "ICICI Bank Limited" },
  { symbol: "ITC", name: "ITC Limited" },
  { symbol: "LT", name: "Larsen & Toubro Ltd" },
  { symbol: "SBIN", name: "State Bank of India" },
  { symbol: "BAJFINANCE", name: "Bajaj Finance Limited" },
  { symbol: "MARUTI", name: "Maruti Suzuki India Ltd" },
  { symbol: "ASIANPAINT", name: "Asian Paints Limited" },
  { symbol: "ONGC", name: "Oil & Natural Gas Corp" },
  { symbol: "BHARTIARTL", name: "Bharti Airtel Limited" },
  { symbol: "WIPRO", name: "Wipro Limited" },
  { symbol: "HCLTECH", name: "HCL Technologies Ltd" },
  { symbol: "KOTAKBANK", name: "Kotak Mahindra Bank" },
  { symbol: "AXISBANK", name: "Axis Bank Limited" },
  { symbol: "ULTRACEMCO", name: "UltraTech Cement Ltd" },
  { symbol: "NESTLEIND", name: "Nestle India Limited" },
  { symbol: "HINDUNILVR", name: "Hindustan Unilever Ltd" },
];

const ASTRO_TAGS = [
  "Rising Sun Stock", "Moonlit Gains", "Mars Energy", "Venus Fortune", 
  "Jupiter Blessing", "Saturn Stability", "Mercury Speed", "Neptune Dreams",
  "Cosmic Alignment", "Stellar Growth", "Galactic Potential", "Astro Boost",
  "Celestial Pick", "Zodiac Winner", "Planet Power", "Star Blessed"
];

function getZodiacSign(dateOfBirth: string): string {
  const date = new Date(dateOfBirth);
  const month = date.getMonth() + 1;
  const day = date.getDate();

  if ((month === 3 && day >= 21) || (month === 4 && day <= 19)) return "Aries";
  if ((month === 4 && day >= 20) || (month === 5 && day <= 20)) return "Taurus";
  if ((month === 5 && day >= 21) || (month === 6 && day <= 20)) return "Gemini";
  if ((month === 6 && day >= 21) || (month === 7 && day <= 22)) return "Cancer";
  if ((month === 7 && day >= 23) || (month === 8 && day <= 22)) return "Leo";
  if ((month === 8 && day >= 23) || (month === 9 && day <= 22)) return "Virgo";
  if ((month === 9 && day >= 23) || (month === 10 && day <= 22)) return "Libra";
  if ((month === 10 && day >= 23) || (month === 11 && day <= 21)) return "Scorpio";
  if ((month === 11 && day >= 22) || (month === 12 && day <= 21)) return "Sagittarius";
  if ((month === 12 && day >= 22) || (month === 1 && day <= 19)) return "Capricorn";
  if ((month === 1 && day >= 20) || (month === 2 && day <= 18)) return "Aquarius";
  return "Pisces";
}

function hashString(str: string): number {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash; // Convert to 32-bit integer
  }
  return Math.abs(hash);
}

export function generateAstroRecommendations(birthDetails: BirthDetails): AstroRecommendation[] {
  const zodiacSign = getZodiacSign(birthDetails.dateOfBirth);
  const combinedString = `${birthDetails.dateOfBirth}-${birthDetails.timeOfBirth}-${birthDetails.placeOfBirth}`;
  const seed = hashString(combinedString);
  
  // Pseudo-random selection based on birth details
  const selectedStocks: AstroRecommendation[] = [];
  const usedIndices = new Set<number>();
  
  for (let i = 0; i < 10; i++) {
    let stockIndex;
    do {
      stockIndex = (seed + i * 17 + zodiacSign.length * 3) % STOCK_POOL.length;
    } while (usedIndices.has(stockIndex));
    
    usedIndices.add(stockIndex);
    const stock = STOCK_POOL[stockIndex];
    
    // Generate confidence based on "cosmic alignment"
    const confidence = 65 + ((seed + i * 7) % 30); // 65-95% confidence
    
    // Select astro tag
    const tagIndex = (seed + i * 13 + stockIndex * 5) % ASTRO_TAGS.length;
    
    selectedStocks.push({
      symbol: stock.symbol,
      name: stock.name,
      astroTag: ASTRO_TAGS[tagIndex],
      confidence,
      recommendation: birthDetails.investmentType,
    });
  }
  
  // Sort by confidence (highest first)
  return selectedStocks.sort((a, b) => b.confidence - a.confidence);
}

export async function fetchAstroStocksFromAI(birthDetails: BirthDetails): Promise<{symbol: string, name: string, reason: string}[]> {
  const apiKey = process.env.API_BEARER_TOKEN;
  if (!apiKey) {
    throw new Error("OpenAI API key not found. Please set VITE_OPENAI_API_KEY environment variable.");
  }
  const prompt = `Given the following birth details and investment preferences, suggest 3 Indian profited stock names from education, technology, healthcare, and energy these firlds (with NSE symbols) that align with the user's astrological profile. For each, return the symbol, full company name, and a short reason.\n\nDetails:\nDate of Birth: ${birthDetails.dateOfBirth}\nTime of Birth: ${birthDetails.timeOfBirth}\nPlace of Birth: ${birthDetails.placeOfBirth}\nInvestment Type: ${birthDetails.investmentType}\nInvestment Amount: ${birthDetails.investmentAmount}\n\nFormat your response as a JSON array like this: [{\"symbol\":\"TCS\",\"name\":\"Tata Consultancy Services\",\"reason\":\"...\"}, ...]`;

  const res = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "gpt-4o",
      messages: [
        { role: "system", content: "You are an expert financial astrologer and stock market analyst for India." },
        { role: "user", content: prompt }
      ],
      max_tokens: 800,
      temperature: 0.7
    })
  });
  const data = await res.json();
  // Try to extract JSON from the response
  let jsonStr = "";
  try {
    const match = data.choices[0].message.content.match(/\[.*\]/s);
    if (match) jsonStr = match[0];
    else jsonStr = data.choices[0].message.content;
    return JSON.parse(jsonStr);
  } catch (e) {
    throw new Error("Failed to parse AI response: " + data.choices[0].message.content);
  }
}