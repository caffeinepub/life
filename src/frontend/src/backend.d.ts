import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface SceneDecision {
    sceneTitle: string;
    chosenOption: string;
}
export interface PlayerStateView {
    occupation?: Occupation;
    characterProfile: CharacterProfile;
    currentStage: string;
    decisionHistory: Array<SceneDecision>;
}
export interface Occupation {
    salary: bigint;
    name: string;
    description: string;
}
export interface CharacterProfile {
    name: string;
    nationality: string;
    outfitColor: string;
    hairstyle: string;
}
export interface UserProfile {
    name: string;
    email?: string;
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    addDecision(sceneTitle: string, chosenOption: string): Promise<void>;
    advanceStage(newStage: string): Promise<void>;
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createCharacterProfile(profile: CharacterProfile): Promise<void>;
    getAvailableOccupations(): Promise<Array<Occupation>>;
    getCallerUserProfile(): Promise<UserProfile | null>;
    getCallerUserRole(): Promise<UserRole>;
    getDecisionHistory(): Promise<Array<SceneDecision>>;
    getPlayerState(): Promise<PlayerStateView | null>;
    getUserProfile(user: Principal): Promise<UserProfile | null>;
    isCallerAdmin(): Promise<boolean>;
    saveCallerUserProfile(profile: UserProfile): Promise<void>;
    selectOccupation(occupationName: string): Promise<void>;
}
