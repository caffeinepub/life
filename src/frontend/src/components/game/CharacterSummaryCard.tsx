import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Badge } from '../ui/badge';
import { Separator } from '../ui/separator';
import { User, Globe, Scissors, Palette, Briefcase } from 'lucide-react';
import type { PlayerStateView } from '../../backend';

interface CharacterSummaryCardProps {
  playerState: PlayerStateView;
}

export default function CharacterSummaryCard({ playerState }: CharacterSummaryCardProps) {
  const { characterProfile, currentStage, occupation } = playerState;

  return (
    <Card className="shadow-warm sticky top-4">
      <CardHeader>
        <CardTitle className="text-lg storybook-title flex items-center gap-2">
          <User className="h-5 w-5" />
          Character
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="text-2xl font-bold text-foreground">{characterProfile.name}</p>
          <Badge variant="secondary" className="mt-2">
            {currentStage}
          </Badge>
        </div>

        <Separator />

        <div className="space-y-3 text-sm">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Globe className="h-4 w-4" />
            <span className="font-medium">Nationality:</span>
            <span>{characterProfile.nationality}</span>
          </div>

          <div className="flex items-center gap-2 text-muted-foreground">
            <Scissors className="h-4 w-4" />
            <span className="font-medium">Hairstyle:</span>
            <span>{characterProfile.hairstyle}</span>
          </div>

          <div className="flex items-center gap-2 text-muted-foreground">
            <Palette className="h-4 w-4" />
            <span className="font-medium">Outfit:</span>
            <span>{characterProfile.outfitColor}</span>
          </div>

          {occupation && (
            <>
              <Separator />
              <div className="flex items-start gap-2 text-muted-foreground">
                <Briefcase className="h-4 w-4 mt-0.5" />
                <div className="flex-1">
                  <p className="font-medium text-foreground">{occupation.name}</p>
                  <p className="text-xs mt-1">{occupation.description}</p>
                </div>
              </div>
            </>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
