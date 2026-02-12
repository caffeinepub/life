import { useState } from 'react';
import { useCreateCharacterProfile } from '../../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Button } from '../ui/button';
import { Loader2 } from 'lucide-react';

const NATIONALITIES = [
  { value: 'Korea', label: 'Korea' },
  { value: 'USA', label: 'United States' },
  { value: 'Japan', label: 'Japan' },
  { value: 'UK', label: 'United Kingdom' },
  { value: 'France', label: 'France' },
  { value: 'Germany', label: 'Germany' },
];

const HAIRSTYLES = [
  { value: 'Short', label: 'Short' },
  { value: 'Long', label: 'Long' },
  { value: 'Curly', label: 'Curly' },
  { value: 'Straight', label: 'Straight' },
  { value: 'Wavy', label: 'Wavy' },
  { value: 'Bald', label: 'Bald' },
];

const OUTFIT_COLORS = [
  { value: 'Red', label: 'Red' },
  { value: 'Blue', label: 'Blue' },
  { value: 'Green', label: 'Green' },
  { value: 'Yellow', label: 'Yellow' },
  { value: 'Purple', label: 'Purple' },
  { value: 'Black', label: 'Black' },
  { value: 'White', label: 'White' },
];

export default function CharacterCreationForm() {
  const [name, setName] = useState('');
  const [nationality, setNationality] = useState('');
  const [hairstyle, setHairstyle] = useState('');
  const [outfitColor, setOutfitColor] = useState('');

  const createProfile = useCreateCharacterProfile();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && nationality && hairstyle && outfitColor) {
      createProfile.mutate({
        name: name.trim(),
        nationality,
        hairstyle,
        outfitColor,
      });
    }
  };

  const isValid = name.trim() && nationality && hairstyle && outfitColor;

  return (
    <div className="max-w-2xl mx-auto">
      <Card className="shadow-warm">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl storybook-title">Create Your Character</CardTitle>
          <CardDescription className="text-base">
            Begin your journey through life by creating your character
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="name">Character Name</Label>
              <Input
                id="name"
                type="text"
                placeholder="Enter your character's name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                disabled={createProfile.isPending}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="nationality">Nationality</Label>
              <Select value={nationality} onValueChange={setNationality} disabled={createProfile.isPending}>
                <SelectTrigger id="nationality">
                  <SelectValue placeholder="Select nationality" />
                </SelectTrigger>
                <SelectContent>
                  {NATIONALITIES.map((nat) => (
                    <SelectItem key={nat.value} value={nat.value}>
                      {nat.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="hairstyle">Hairstyle</Label>
                <Select value={hairstyle} onValueChange={setHairstyle} disabled={createProfile.isPending}>
                  <SelectTrigger id="hairstyle">
                    <SelectValue placeholder="Select hairstyle" />
                  </SelectTrigger>
                  <SelectContent>
                    {HAIRSTYLES.map((style) => (
                      <SelectItem key={style.value} value={style.value}>
                        {style.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="outfitColor">Outfit Color</Label>
                <Select value={outfitColor} onValueChange={setOutfitColor} disabled={createProfile.isPending}>
                  <SelectTrigger id="outfitColor">
                    <SelectValue placeholder="Select color" />
                  </SelectTrigger>
                  <SelectContent>
                    {OUTFIT_COLORS.map((color) => (
                      <SelectItem key={color.value} value={color.value}>
                        {color.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full" 
              size="lg"
              disabled={!isValid || createProfile.isPending}
            >
              {createProfile.isPending ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Creating Character...
                </>
              ) : (
                'Begin Your Life'
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
