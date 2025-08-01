import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { ArrowUpDown, TrendingUp, Globe, MapPin } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import axios from 'axios';

interface ExchangeRates {
  [key: string]: number;
}

interface CountryInfo {
  name: string;
  capital: string;
  population: string;
  currency: string;
  flag: string;
  region: string;
  facts: string[];
}

const CURRENCY_DATA: { [key: string]: CountryInfo } = {
  USD: {
    name: "United States",
    capital: "Washington, D.C.",
    population: "331 million",
    currency: "US Dollar",
    flag: "🇺🇸",
    region: "North America",
    facts: [
      "World's largest economy by GDP",
      "The dollar is the world's primary reserve currency",
      "Home to the Federal Reserve System"
    ]
  },
  EUR: {
    name: "European Union",
    capital: "Brussels",
    population: "447 million",
    currency: "Euro",
    flag: "🇪🇺",
    region: "Europe",
    facts: [
      "Used by 19 EU member countries",
      "Second most traded currency globally",
      "Managed by the European Central Bank"
    ]
  },
  GBP: {
    name: "United Kingdom",
    capital: "London",
    population: "67 million",
    currency: "British Pound",
    flag: "🇬🇧",
    region: "Europe",
    facts: [
      "One of the oldest currencies still in use",
      "London is a major financial center",
      "The pound predates the euro by over 1,200 years"
    ]
  },
  JPY: {
    name: "Japan",
    capital: "Tokyo",
    population: "125 million",
    currency: "Japanese Yen",
    flag: "🇯🇵",
    region: "Asia",
    facts: [
      "Third most traded currency",
      "World's third-largest economy",
      "Known for technological innovation"
    ]
  },
  CAD: {
    name: "Canada",
    capital: "Ottawa",
    population: "38 million",
    currency: "Canadian Dollar",
    flag: "🇨🇦",
    region: "North America",
    facts: [
      "Resource-rich economy",
      "Uses colorful polymer banknotes",
      "Major oil and natural gas exporter"
    ]
  },
  AUD: {
    name: "Australia",
    capital: "Canberra",
    population: "26 million",
    currency: "Australian Dollar",
    flag: "🇦🇺",
    region: "Oceania",
    facts: [
      "First country to use polymer banknotes",
      "Major mining economy",
      "Closely tied to Asian markets"
    ]
  },
  NGN: {
    name: "Nigeria",
    capital: "Abuja",
    population: "220 million",
    currency: "Nigerian Naira",
    flag: "🇳🇬",
    region: "Africa",
    facts: [
      "Africa's largest economy by GDP",
      "Most populous country in Africa",
      "Major oil exporter and film industry (Nollywood)"
    ]
  },
  GHS: {
    name: "Ghana",
    capital: "Accra",
    population: "33 million",
    currency: "Ghanaian Cedi",
    flag: "🇬🇭",
    region: "Africa",
    facts: [
      "Major gold and cocoa producer",
      "Stable democratic government",
      "Growing tech hub in West Africa"
    ]
  },
  KES: {
    name: "Kenya",
    capital: "Nairobi",
    population: "55 million",
    currency: "Kenyan Shilling",
    flag: "🇰🇪",
    region: "Africa",
    facts: [
      "Leading economy in East Africa",
      "Major tea and coffee exporter",
      "Pioneer in mobile money (M-Pesa)"
    ]
  },
  MAD: {
    name: "Morocco",
    capital: "Rabat",
    population: "37 million",
    currency: "Moroccan Dirham",
    flag: "🇲🇦",
    region: "Africa",
    facts: [
      "Gateway between Africa and Europe",
      "Major phosphate producer",
      "Growing renewable energy sector"
    ]
  },
  XOF: {
    name: "Senegal",
    capital: "Dakar",
    population: "17 million",
    currency: "West African CFA Franc",
    flag: "🇸🇳",
    region: "Africa",
    facts: [
      "Uses CFA Franc pegged to the Euro",
      "Major peanut and fish exporter",
      "Strategic location for West African trade"
    ]
  }
};

const CurrencyConverter = () => {
  const [amount, setAmount] = useState<string>('1');
  const [fromCurrency, setFromCurrency] = useState<string>('USD');
  const [toCurrency, setToCurrency] = useState<string>('EUR');
  const [result, setResult] = useState<string>('');
  const [rates, setRates] = useState<ExchangeRates>({});
  const [loading, setLoading] = useState<boolean>(false);
  const [lastUpdated, setLastUpdated] = useState<string>('');
  const { toast } = useToast();

  const currencies = Object.keys(CURRENCY_DATA);

  useEffect(() => {
    fetchExchangeRates();
  }, []);

  useEffect(() => {
    if (rates && amount) {
      convertCurrency();
    }
  }, [amount, fromCurrency, toCurrency, rates]);

  const fetchExchangeRates = async () => {
    setLoading(true);
    try {
      // Using a free API - Exchange Rates API
      const response = await axios.get(`https://api.exchangerate-api.com/v4/latest/USD`);
      setRates(response.data.rates);
      setLastUpdated(new Date().toLocaleTimeString());
      
      toast({
        title: "Exchange rates updated",
        description: "Latest rates fetched successfully",
      });
    } catch (error) {
      // Fallback rates for demo purposes
      const fallbackRates = {
        USD: 1,
        EUR: 0.85,
        GBP: 0.73,
        JPY: 110.0,
        CAD: 1.25,
        AUD: 1.35
      };
      setRates(fallbackRates);
      setLastUpdated(new Date().toLocaleTimeString());
      
      toast({
        title: "Using demo rates",
        description: "Could not fetch live rates, using sample data",
        variant: "destructive"
      });
    }
    setLoading(false);
  };

  const convertCurrency = () => {
    if (!amount || !rates[fromCurrency] || !rates[toCurrency]) return;

    const amountNum = parseFloat(amount);
    if (isNaN(amountNum)) return;

    // Convert to USD first, then to target currency
    const usdAmount = fromCurrency === 'USD' ? amountNum : amountNum / rates[fromCurrency];
    const convertedAmount = toCurrency === 'USD' ? usdAmount : usdAmount * rates[toCurrency];
    
    setResult(convertedAmount.toFixed(2));
  };

  const swapCurrencies = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  };

  const getExchangeRate = () => {
    if (!rates[fromCurrency] || !rates[toCurrency]) return 0;
    const usdAmount = fromCurrency === 'USD' ? 1 : 1 / rates[fromCurrency];
    return toCurrency === 'USD' ? usdAmount : usdAmount * rates[toCurrency];
  };

  const currentCountry = CURRENCY_DATA[toCurrency];

  return (
    <div className="space-y-6">
      <Card className="shadow-elegant border-0 bg-gradient-secondary">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Currency Converter
          </CardTitle>
          <p className="text-muted-foreground">
            Convert between major world currencies with real-time rates
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">From</label>
              <div className="flex gap-2">
                <Input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Enter amount"
                  className="flex-1"
                />
                <Select value={fromCurrency} onValueChange={setFromCurrency}>
                  <SelectTrigger className="w-24">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {currencies.map((currency) => (
                      <SelectItem key={currency} value={currency}>
                        {CURRENCY_DATA[currency].flag} {currency}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">To</label>
              <div className="flex gap-2">
                <Input
                  type="text"
                  value={result}
                  readOnly
                  placeholder="Converted amount"
                  className="flex-1 bg-muted"
                />
                <Select value={toCurrency} onValueChange={setToCurrency}>
                  <SelectTrigger className="w-24">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {currencies.map((currency) => (
                      <SelectItem key={currency} value={currency}>
                        {CURRENCY_DATA[currency].flag} {currency}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <Button
              variant="outline"
              size="icon"
              onClick={swapCurrencies}
              className="rounded-full"
            >
              <ArrowUpDown className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex flex-wrap gap-2 justify-center items-center text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <TrendingUp className="h-4 w-4" />
              <span>Rate: 1 {fromCurrency} = {getExchangeRate().toFixed(4)} {toCurrency}</span>
            </div>
            {lastUpdated && (
              <Badge variant="secondary" className="text-xs">
                Updated: {lastUpdated}
              </Badge>
            )}
          </div>

          <Button
            onClick={fetchExchangeRates}
            disabled={loading}
            variant="gradient"
            className="w-full"
          >
            {loading ? "Updating..." : "Refresh Rates"}
          </Button>
        </CardContent>
      </Card>

      {currentCountry && (
        <Card className="shadow-elegant border-0 animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Globe className="h-5 w-5 text-primary" />
              Country Information: {currentCountry.name}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div className="text-center">
                  <div className="text-6xl mb-2">{currentCountry.flag}</div>
                  <h3 className="text-lg font-semibold">{currentCountry.name}</h3>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4 text-primary" />
                    <span className="font-medium">Capital:</span>
                    <span>{currentCountry.capital}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Globe className="h-4 w-4 text-primary" />
                    <span className="font-medium">Region:</span>
                    <span>{currentCountry.region}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">Population:</span>
                    <span>{currentCountry.population}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold text-lg">Economic Facts</h4>
                <div className="space-y-2">
                  {currentCountry.facts.map((fact, index) => (
                    <div key={index} className="flex items-start gap-2">
                      <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                      <span className="text-sm">{fact}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default CurrencyConverter;