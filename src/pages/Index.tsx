import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DollarSign, Thermometer, Globe, ArrowRight } from 'lucide-react';
import CurrencyConverter from '@/components/CurrencyConverter';
import TemperatureConverter from '@/components/TemperatureConverter';

type ConverterType = 'currency' | 'temperature' | null;

const Index = () => {
  const [activeConverter, setActiveConverter] = useState<ConverterType>(null);

  const resetToHome = () => {
    setActiveConverter(null);
  };

  if (activeConverter === 'currency') {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-6">
            <Button 
              variant="ghost" 
              onClick={resetToHome}
              className="mb-4"
            >
              ← Back to Home
            </Button>
          </div>
          <CurrencyConverter />
        </div>
      </div>
    );
  }

  if (activeConverter === 'temperature') {
    return (
      <div className="min-h-screen bg-background">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-6">
            <Button 
              variant="ghost" 
              onClick={resetToHome}
              className="mb-4"
            >
              ← Back to Home
            </Button>
          </div>
          <TemperatureConverter />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div className="bg-gradient-hero text-white">
        <div className="container mx-auto px-4 py-16 text-center">
          <div className="animate-fade-in">
            <div className="flex justify-center mb-6">
              <Globe className="h-16 w-16 animate-pulse-glow" />
            </div>
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Ahmed's Exchange Point
            </h1>
            <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto">
              Convert currencies with real-time rates and temperatures instantly. 
              Your gateway to global financial and scientific data.
            </p>
            <Badge variant="secondary" className="text-sm px-4 py-2">
              Real-time data • Country insights • Instant conversion
            </Badge>
          </div>
        </div>
      </div>

      {/* Converter Selection */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Choose Your Converter</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Select the type of conversion you need. Each tool provides detailed information and real-time data.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card 
            className="shadow-elegant hover:shadow-soft transition-all duration-300 cursor-pointer transform hover:scale-[1.02] border-0 bg-gradient-secondary"
            onClick={() => setActiveConverter('currency')}
          >
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-4 p-4 rounded-full bg-primary/10">
                <DollarSign className="h-12 w-12 text-primary" />
              </div>
              <CardTitle className="text-2xl font-bold">Currency Converter</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-muted-foreground">
                Convert between major world currencies with real-time exchange rates
              </p>
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  <span>Live exchange rates</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-blue-500" />
                  <span>Country information & facts</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-purple-500" />
                  <span>6+ major currencies</span>
                </div>
              </div>
              <Button variant="converter" className="w-full group">
                Get Started
                <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>

          <Card 
            className="shadow-elegant hover:shadow-soft transition-all duration-300 cursor-pointer transform hover:scale-[1.02] border-0 bg-gradient-secondary"
            onClick={() => setActiveConverter('temperature')}
          >
            <CardHeader className="text-center pb-4">
              <div className="mx-auto mb-4 p-4 rounded-full bg-accent/10">
                <Thermometer className="h-12 w-12 text-accent" />
              </div>
              <CardTitle className="text-2xl font-bold">Temperature Converter</CardTitle>
            </CardHeader>
            <CardContent className="text-center space-y-4">
              <p className="text-muted-foreground">
                Convert temperatures between Celsius and Fahrenheit instantly
              </p>
              <div className="space-y-2">
                <div className="flex items-center justify-center gap-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-red-500" />
                  <span>Instant conversion</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-orange-500" />
                  <span>Temperature categories</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-sm">
                  <div className="w-2 h-2 rounded-full bg-yellow-500" />
                  <span>Scale information</span>
                </div>
              </div>
              <Button variant="converter" className="w-full group">
                Get Started
                <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Features Section */}
        <div className="mt-20 text-center">
          <h3 className="text-2xl font-bold mb-8">Why Choose Our Converters?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <div className="space-y-3">
              <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Globe className="h-6 w-6 text-primary" />
              </div>
              <h4 className="font-semibold">Real-time Data</h4>
              <p className="text-sm text-muted-foreground">
                Always up-to-date exchange rates and accurate temperature calculations
              </p>
            </div>
            <div className="space-y-3">
              <div className="mx-auto w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                <ArrowRight className="h-6 w-6 text-accent" />
              </div>
              <h4 className="font-semibold">Instant Results</h4>
              <p className="text-sm text-muted-foreground">
                Lightning-fast conversions with immediate results as you type
              </p>
            </div>
            <div className="space-y-3">
              <div className="mx-auto w-12 h-12 rounded-full bg-secondary/50 flex items-center justify-center">
                <DollarSign className="h-6 w-6 text-secondary-foreground" />
              </div>
              <h4 className="font-semibold">Rich Information</h4>
              <p className="text-sm text-muted-foreground">
                Country facts, economic data, and educational content included
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;