import { useState, useEffect, useMemo } from 'react';
import { useAddDecision, useAdvanceStage, usePlayerState } from './useQueries';
import { SCENES, getSceneForStage, type Scene, type SceneChoice } from '../game/scenes';
import type { PlayerStateView } from '../backend';

export function useGameEngine(playerState: PlayerStateView | null | undefined) {
  const [isProcessing, setIsProcessing] = useState(false);
  const addDecision = useAddDecision();
  const advanceStage = useAdvanceStage();
  const { refetch: refetchPlayerState } = usePlayerState();

  // Extract decision tags from history
  const decisionTags = useMemo(() => {
    if (!playerState?.decisionHistory) return [];
    return playerState.decisionHistory.flatMap((decision) => {
      const choice = decision.chosenOption;
      // Extract tags from the choice text (this is a simplified approach)
      return [choice.toLowerCase()];
    });
  }, [playerState?.decisionHistory]);

  // Get current scene based on stage and history
  const currentScene = useMemo((): Scene => {
    if (!playerState) {
      return SCENES[0]; // Default to first scene
    }

    return getSceneForStage(playerState.currentStage, decisionTags);
  }, [playerState, decisionTags]);

  const chooseOption = async (choice: SceneChoice) => {
    if (!playerState || isProcessing) return;

    setIsProcessing(true);
    try {
      // Add decision to history
      await addDecision.mutateAsync({
        sceneTitle: currentScene.title,
        chosenOption: choice.text,
      });

      // Check if we need to advance to next stage
      if (choice.nextStage) {
        await advanceStage.mutateAsync(choice.nextStage);
      }

      // Refetch to get updated state
      await refetchPlayerState();
    } catch (error) {
      console.error('Error processing choice:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const restart = async () => {
    // This would require a backend method to reset player state
    // For now, we'll just reload the page
    window.location.reload();
  };

  return {
    currentScene,
    chooseOption,
    restart,
    isProcessing,
  };
}
