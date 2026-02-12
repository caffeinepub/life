import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { ScrollArea } from '../ui/scroll-area';
import { Separator } from '../ui/separator';
import { History } from 'lucide-react';
import type { SceneDecision } from '../../backend';

interface DecisionHistoryPanelProps {
  decisions: SceneDecision[];
}

export default function DecisionHistoryPanel({ decisions }: DecisionHistoryPanelProps) {
  return (
    <Card className="shadow-warm sticky top-4">
      <CardHeader>
        <CardTitle className="text-lg storybook-title flex items-center gap-2">
          <History className="h-5 w-5" />
          Your Journey
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea className="h-[500px] pr-4">
          {decisions.length === 0 ? (
            <p className="text-sm text-muted-foreground text-center py-8">
              Your decisions will appear here as you progress through life.
            </p>
          ) : (
            <div className="space-y-4">
              {decisions.map((decision, index) => (
                <div key={index} className="space-y-2">
                  <div className="space-y-1">
                    <p className="text-xs font-medium text-muted-foreground">
                      {decision.sceneTitle}
                    </p>
                    <p className="text-sm text-foreground">
                      → {decision.chosenOption}
                    </p>
                  </div>
                  {index < decisions.length - 1 && <Separator className="mt-3" />}
                </div>
              ))}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
