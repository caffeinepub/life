import { useState } from 'react';
import { useOccupations, useSelectOccupation } from '../../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { RadioGroup, RadioGroupItem } from '../ui/radio-group';
import { Label } from '../ui/label';
import { Button } from '../ui/button';
import { Loader2, Briefcase } from 'lucide-react';
import { Alert, AlertDescription } from '../ui/alert';

interface OccupationSelectorProps {
  nationality: string;
}

export default function OccupationSelector({ nationality }: OccupationSelectorProps) {
  const { data: occupations, isLoading } = useOccupations();
  const selectOccupation = useSelectOccupation();
  const [selectedOccupation, setSelectedOccupation] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (selectedOccupation) {
      selectOccupation.mutate(selectedOccupation);
    }
  };

  if (isLoading) {
    return (
      <Card className="shadow-warm">
        <CardContent className="py-12 flex justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </CardContent>
      </Card>
    );
  }

  const hasOccupations = occupations && occupations.length > 0;

  return (
    <Card className="shadow-warm animate-fade-in">
      <CardHeader className="text-center">
        <div className="flex justify-center mb-4">
          <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
            <Briefcase className="h-8 w-8 text-primary" />
          </div>
        </div>
        <CardTitle className="text-2xl storybook-title">Choose Your Career Path</CardTitle>
        <CardDescription className="text-base">
          You've reached adulthood. It's time to choose your occupation.
        </CardDescription>
      </CardHeader>
      <CardContent>
        {!hasOccupations ? (
          <Alert>
            <AlertDescription>
              No occupations are currently available for {nationality}. Please contact support or try a different nationality.
            </AlertDescription>
          </Alert>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <RadioGroup value={selectedOccupation} onValueChange={setSelectedOccupation}>
              <div className="space-y-3">
                {occupations.map((occupation) => (
                  <div
                    key={occupation.name}
                    className="flex items-start space-x-3 border border-border rounded-lg p-4 hover:bg-accent/50 transition-colors cursor-pointer"
                    onClick={() => setSelectedOccupation(occupation.name)}
                  >
                    <RadioGroupItem value={occupation.name} id={occupation.name} className="mt-1" />
                    <Label htmlFor={occupation.name} className="flex-1 cursor-pointer">
                      <div className="space-y-1">
                        <p className="font-semibold text-base">{occupation.name}</p>
                        <p className="text-sm text-muted-foreground">{occupation.description}</p>
                        <p className="text-xs text-primary font-medium">
                          Salary: ${occupation.salary.toLocaleString()}/year
                        </p>
                      </div>
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>

            <Button
              type="submit"
              className="w-full"
              size="lg"
              disabled={!selectedOccupation || selectOccupation.isPending}
            >
              {selectOccupation.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Selecting...
                </>
              ) : (
                'Confirm Career Choice'
              )}
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
