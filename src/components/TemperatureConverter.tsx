import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Thermometer, ArrowUpDown, Snowflake, Sun } from 'lucide-react';

type TemperatureUnit = 'celsius' | 'fahrenheit';

interface TemperatureInfo {
  unit: TemperatureUnit;
  symbol: string;
  name: string;
  icon: any;
  color: string;
  description: string;
  facts: string[];
}

const TEMPERATURE_DATA: { [key in TemperatureUnit]: TemperatureInfo } = {
  celsius: {
    unit: 'celsius',
    symbol: '°C',
    name: 'Celsius',
    icon: Snowflake,
    color: 'text-blue-500',
    description: 'Based on the freezing and boiling points of water',
    facts: [
      "0°C is the freezing point of water",
      "100°C is the boiling point of water",
      "Used worldwide except in the USA",
      "Created by Anders Celsius in 1742"
    ]
  },
  fahrenheit: {
    unit: 'fahrenheit',
    symbol: '°F',
    name: 'Fahrenheit',
    icon: Sun,
    color: 'text-orange-500',
    description: 'Traditional scale used primarily in the United States',
    facts: [
      "32°F is the freezing point of water",
      "212°F is the boiling point of water",
      "Normal human body temperature is 98.6°F",
      "Created by Daniel Fahrenheit in 1724"
    ]
  }
};

const TemperatureConverter = () => {
  const [inputValue, setInputValue] = useState<string>('');
  const [inputUnit, setInputUnit] = useState<TemperatureUnit>('celsius');
  const [outputUnit, setOutputUnit] = useState<TemperatureUnit>('fahrenheit');
  const [result, setResult] = useState<string>('');

  useEffect(() => {
    if (inputValue) {
      convertTemperature();
    } else {
      setResult('');
    }
  }, [inputValue, inputUnit, outputUnit]);

  const convertTemperature = () => {
    const value = parseFloat(inputValue);
    if (isNaN(value)) {
      setResult('');
      return;
    }

    let convertedValue: number;

    if (inputUnit === outputUnit) {
      convertedValue = value;
    } else if (inputUnit === 'celsius' && outputUnit === 'fahrenheit') {
      convertedValue = (value * 9/5) + 32;
    } else if (inputUnit === 'fahrenheit' && outputUnit === 'celsius') {
      convertedValue = (value - 32) * 5/9;
    } else {
      convertedValue = value;
    }

    setResult(convertedValue.toFixed(2));
  };

  const swapUnits = () => {
    setInputUnit(outputUnit);
    setOutputUnit(inputUnit);
  };

  const getTemperatureCategory = (temp: number, unit: TemperatureUnit) => {
    // Convert to Celsius for comparison
    const celsius = unit === 'celsius' ? temp : (temp - 32) * 5/9;
    
    if (celsius < 0) return { label: 'Freezing', color: 'bg-blue-500' };
    if (celsius < 10) return { label: 'Cold', color: 'bg-blue-400' };
    if (celsius < 25) return { label: 'Moderate', color: 'bg-green-500' };
    if (celsius < 35) return { label: 'Warm', color: 'bg-yellow-500' };
    return { label: 'Hot', color: 'bg-red-500' };
  };

  const inputInfo = TEMPERATURE_DATA[inputUnit];
  const outputInfo = TEMPERATURE_DATA[outputUnit];
  const InputIcon = inputInfo.icon;
  const OutputIcon = outputInfo.icon;

  const inputTemp = parseFloat(inputValue);
  const outputTemp = parseFloat(result);
  const inputCategory = !isNaN(inputTemp) ? getTemperatureCategory(inputTemp, inputUnit) : null;
  const outputCategory = !isNaN(outputTemp) ? getTemperatureCategory(outputTemp, outputUnit) : null;

  return (
    <div className="space-y-6">
      <Card className="shadow-elegant border-0 bg-gradient-secondary">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent flex items-center justify-center gap-2">
            <Thermometer className="h-6 w-6 text-primary" />
            Temperature Converter
          </CardTitle>
          <p className="text-muted-foreground">
            Convert between Celsius and Fahrenheit instantly
          </p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <InputIcon className={`h-5 w-5 ${inputInfo.color}`} />
                <label className="text-sm font-medium text-foreground">
                  From {inputInfo.name}
                </label>
              </div>
              <div className="space-y-2">
                <div className="flex gap-2">
                  <Input
                    type="number"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={`Enter temperature in ${inputInfo.symbol}`}
                    className="flex-1"
                  />
                  <Select 
                    value={inputUnit} 
                    onValueChange={(value: TemperatureUnit) => setInputUnit(value)}
                  >
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="celsius">°C</SelectItem>
                      <SelectItem value="fahrenheit">°F</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {inputCategory && (
                  <Badge className={`${inputCategory.color} text-white`}>
                    {inputCategory.label}
                  </Badge>
                )}
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2">
                <OutputIcon className={`h-5 w-5 ${outputInfo.color}`} />
                <label className="text-sm font-medium text-foreground">
                  To {outputInfo.name}
                </label>
              </div>
              <div className="space-y-2">
                <div className="flex gap-2">
                  <Input
                    type="text"
                    value={result}
                    readOnly
                    placeholder={`Result in ${outputInfo.symbol}`}
                    className="flex-1 bg-muted"
                  />
                  <Select 
                    value={outputUnit} 
                    onValueChange={(value: TemperatureUnit) => setOutputUnit(value)}
                  >
                    <SelectTrigger className="w-24">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="celsius">°C</SelectItem>
                      <SelectItem value="fahrenheit">°F</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                {outputCategory && (
                  <Badge className={`${outputCategory.color} text-white`}>
                    {outputCategory.label}
                  </Badge>
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <Button
              variant="outline"
              size="icon"
              onClick={swapUnits}
              className="rounded-full"
            >
              <ArrowUpDown className="h-4 w-4" />
            </Button>
          </div>

          {inputValue && result && (
            <div className="text-center p-4 bg-primary/5 rounded-lg border">
              <p className="text-lg font-semibold">
                {inputValue}{inputInfo.symbol} = {result}{outputInfo.symbol}
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card className="shadow-soft border-0 animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <InputIcon className={`h-5 w-5 ${inputInfo.color}`} />
              {inputInfo.name} Scale
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              {inputInfo.description}
            </p>
            <div className="space-y-2">
              <h4 className="font-medium">Key Facts:</h4>
              {inputInfo.facts.map((fact, index) => (
                <div key={index} className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span className="text-sm">{fact}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-soft border-0 animate-fade-in">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <OutputIcon className={`h-5 w-5 ${outputInfo.color}`} />
              {outputInfo.name} Scale
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground mb-4">
              {outputInfo.description}
            </p>
            <div className="space-y-2">
              <h4 className="font-medium">Key Facts:</h4>
              {outputInfo.facts.map((fact, index) => (
                <div key={index} className="flex items-start gap-2">
                  <div className="w-2 h-2 rounded-full bg-primary mt-2 flex-shrink-0" />
                  <span className="text-sm">{fact}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default TemperatureConverter;