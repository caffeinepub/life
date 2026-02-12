import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { UserProfile, CharacterProfile, PlayerStateView } from '../backend';

// User Profile Queries
export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

// Player State Queries
export function usePlayerState() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<PlayerStateView | null>({
    queryKey: ['playerState'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getPlayerState();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });
}

export function useCreateCharacterProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: CharacterProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createCharacterProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['playerState'] });
    },
  });
}

export function useAddDecision() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ sceneTitle, chosenOption }: { sceneTitle: string; chosenOption: string }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addDecision(sceneTitle, chosenOption);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['playerState'] });
    },
  });
}

export function useAdvanceStage() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (newStage: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.advanceStage(newStage);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['playerState'] });
    },
  });
}

// Occupation Queries
export function useOccupations() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery({
    queryKey: ['occupations'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getAvailableOccupations();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useSelectOccupation() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (occupationName: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.selectOccupation(occupationName);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['playerState'] });
    },
  });
}
