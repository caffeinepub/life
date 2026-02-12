import { useEffect, useState } from 'react';
import { usePlayerState } from '../hooks/useQueries';
import { useGameEngine } from '../hooks/useGameEngine';
import CharacterCreationForm from '../components/game/CharacterCreationForm';
import CharacterSummaryCard from '../components/game/CharacterSummaryCard';
import DecisionHistoryPanel from '../components/game/DecisionHistoryPanel';
import OccupationSelector from '../components/game/OccupationSelector';
import RestartPlaythroughDialog from '../components/game/RestartPlaythroughDialog';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Separator } from '../components/ui/separator';
import { Badge } from '../components/ui/badge';
import { Loader2, RotateCcw } from 'lucide-react';
import LoginButton from '../components/LoginButton';

export default function LifeGame() {
  const { data: playerState, isLoading: stateLoading } = usePlayerState();
  const { currentScene, chooseOption, restart, isProcessing } = useGameEngine(playerState);
  const [showRestartDialog, setShowRestartDialog] = useState(false);

  const hasCharacter = !!playerState?.characterProfile;
  const needsOccupation = playerState?.currentStage === 'Adult' && !playerState?.occupation;

  if (stateLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  // Show character creation if no character exists
  if (!hasCharacter) {
    return (
      <div 
        className="min-h-screen bg-background relative overflow-hidden"
        style={{
          backgroundImage: 'url(/assets/generated/life-background.dim_1920x1080.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-background/85 backdrop-blur-sm" />
        <div className="relative z-10">
          <header className="border-b border-border bg-card/50 backdrop-blur-sm">
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img 
                  src="/assets/generated/life-logo.dim_512x512.png" 
                  alt="Life" 
                  className="h-12 w-auto"
                />
                <h1 className="text-2xl font-bold storybook-title">Life</h1>
              </div>
              <LoginButton />
            </div>
          </header>
          <main className="container mx-auto px-4 py-8">
            <CharacterCreationForm />
          </main>
        </div>
      </div>
    );
  }

  // Show occupation selector if needed
  if (needsOccupation) {
    return (
      <div 
        className="min-h-screen bg-background relative overflow-hidden"
        style={{
          backgroundImage: 'url(/assets/generated/life-background.dim_1920x1080.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        <div className="absolute inset-0 bg-background/85 backdrop-blur-sm" />
        <div className="relative z-10">
          <header className="border-b border-border bg-card/50 backdrop-blur-sm">
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img 
                  src="/assets/generated/life-logo.dim_512x512.png" 
                  alt="Life" 
                  className="h-12 w-auto"
                />
                <h1 className="text-2xl font-bold storybook-title">Life</h1>
              </div>
              <LoginButton />
            </div>
          </header>
          <main className="container mx-auto px-4 py-8">
            <div className="max-w-4xl mx-auto space-y-6">
              <CharacterSummaryCard playerState={playerState} />
              <OccupationSelector nationality={playerState.characterProfile.nationality} />
            </div>
          </main>
        </div>
      </div>
    );
  }

  // Main gameplay view
  return (
    <div 
      className="min-h-screen bg-background relative overflow-hidden"
      style={{
        backgroundImage: 'url(/assets/generated/life-background.dim_1920x1080.png)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
    >
      <div className="absolute inset-0 bg-background/85 backdrop-blur-sm" />
      <div className="relative z-10 min-h-screen flex flex-col">
        <header className="border-b border-border bg-card/50 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <img 
                src="/assets/generated/life-logo.dim_512x512.png" 
                alt="Life" 
                className="h-12 w-auto"
              />
              <h1 className="text-2xl font-bold storybook-title">Life</h1>
            </div>
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowRestartDialog(true)}
              >
                <RotateCcw className="h-4 w-4 mr-2" />
                Restart
              </Button>
              <LoginButton />
            </div>
          </div>
        </header>

        <main className="flex-1 container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 max-w-7xl mx-auto">
            {/* Left sidebar - Character Summary */}
            <div className="lg:col-span-3">
              <CharacterSummaryCard playerState={playerState} />
            </div>

            {/* Main content - Scene and Choices */}
            <div className="lg:col-span-6 space-y-6">
              {/* Stage indicator with icons */}
              <div className="flex items-center justify-center gap-4">
                <img 
                  src="/assets/generated/life-stage-icons.dim_1024x256.png" 
                  alt="Life stages" 
                  className="h-12 w-auto opacity-60"
                />
              </div>

              <Card className="shadow-warm animate-fade-in">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl storybook-title">
                      {currentScene.title}
                    </CardTitle>
                    <Badge variant="secondary" className="text-sm">
                      {playerState.currentStage}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <p className="scene-text text-muted-foreground leading-relaxed">
                    {currentScene.text}
                  </p>

                  <Separator />

                  <div className="space-y-3">
                    <p className="text-sm font-medium text-foreground">What will you do?</p>
                    <div className="grid gap-3">
                      {currentScene.choices.map((choice, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          className="w-full justify-start text-left h-auto py-4 px-4 hover:bg-accent hover:border-primary transition-all"
                          onClick={() => chooseOption(choice)}
                          disabled={isProcessing}
                        >
                          <span className="text-base">{choice.text}</span>
                        </Button>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Right sidebar - Decision History */}
            <div className="lg:col-span-3">
              <DecisionHistoryPanel decisions={playerState.decisionHistory} />
            </div>
          </div>
        </main>

        <footer className="border-t border-border bg-card/50 backdrop-blur-sm py-6 mt-auto">
          <div className="container mx-auto px-4 text-center text-sm text-muted-foreground">
            <p>
              © {new Date().getFullYear()} · Built with ❤️ using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </footer>
      </div>

      <RestartPlaythroughDialog
        open={showRestartDialog}
        onOpenChange={setShowRestartDialog}
        onConfirm={() => {
          restart();
          setShowRestartDialog(false);
        }}
      />
    </div>
  );
}
