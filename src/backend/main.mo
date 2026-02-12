import Array "mo:core/Array";
import Text "mo:core/Text";
import Map "mo:core/Map";
import List "mo:core/List";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Iter "mo:core/Iter";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  type Occupation = {
    name : Text;
    description : Text;
    salary : Nat;
  };

  type CharacterProfile = {
    name : Text;
    nationality : Text;
    hairstyle : Text;
    outfitColor : Text;
  };

  type SceneDecision = {
    sceneTitle : Text;
    chosenOption : Text;
  };

  public type PlayerStateView = {
    characterProfile : CharacterProfile;
    currentStage : Text;
    decisionHistory : [SceneDecision];
    occupation : ?Occupation;
  };

  type PlayerState = {
    characterProfile : CharacterProfile;
    currentStage : Text;
    decisionHistory : List.List<SceneDecision>;
    occupation : ?Occupation;
  };

  public type UserProfile = {
    name : Text;
    email : ?Text;
  };

  // Initialize the user system state
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  let states = Map.empty<Principal, PlayerState>();
  let userProfiles = Map.empty<Principal, UserProfile>();

  let koreaKpopIdol : Occupation = {
    name = "K-pop Idol";
    description = "A popular music artist in South Korea";
    salary = 50000;
  };

  let koreaMochiMaker : Occupation = {
    name = "Mochi Maker";
    description = "A traditional Korean dessert chef";
    salary = 30000;
  };

  let usEngineer : Occupation = {
    name = "Software Engineer";
    description = "Develops software applications";
    salary = 80000;
  };

  let usMarketing : Occupation = {
    name = "Marketing Specialist";
    description = "Promotes products and brands";
    salary = 60000;
  };

  let koreaOccupations = [koreaKpopIdol, koreaMochiMaker];
  let usOccupations = [usEngineer, usMarketing];

  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Game State Management Functions

  public shared ({ caller }) func createCharacterProfile(profile : CharacterProfile) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can create a character profile.");
    };
    let newState : PlayerState = {
      characterProfile = profile;
      currentStage = "Childhood";
      decisionHistory = List.empty<SceneDecision>();
      occupation = null;
    };
    states.add(caller, newState);
  };

  func toPlayerStateView(state : PlayerState) : PlayerStateView {
    {
      characterProfile = state.characterProfile;
      currentStage = state.currentStage;
      decisionHistory = state.decisionHistory.values().toArray();
      occupation = state.occupation;
    };
  };

  public query ({ caller }) func getPlayerState() : async ?PlayerStateView {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only matching user can access their own state");
    };
    switch (states.get(caller)) {
      case (null) { null };
      case (?state) { ?toPlayerStateView(state) };
    };
  };

  public shared ({ caller }) func advanceStage(newStage : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can advance stages.");
    };

    let currentState = switch (states.get(caller)) {
      case (null) { Runtime.trap("Player state not found") };
      case (?state) { state };
    };

    let updatedState : PlayerState = {
      characterProfile = currentState.characterProfile;
      currentStage = newStage;
      decisionHistory = currentState.decisionHistory;
      occupation = currentState.occupation;
    };

    states.add(caller, updatedState);
  };

  public shared ({ caller }) func addDecision(sceneTitle : Text, chosenOption : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can add decisions.");
    };

    let currentState = switch (states.get(caller)) {
      case (null) { Runtime.trap("Player state not found") };
      case (?state) { state };
    };

    let newDecision : SceneDecision = {
      sceneTitle;
      chosenOption;
    };

    currentState.decisionHistory.add(newDecision);

    let updatedState : PlayerState = {
      characterProfile = currentState.characterProfile;
      currentStage = currentState.currentStage;
      decisionHistory = currentState.decisionHistory;
      occupation = currentState.occupation;
    };

    states.add(caller, updatedState);
  };

  public shared ({ caller }) func selectOccupation(occupationName : Text) : async () {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can select an occupation.");
    };

    let currentState = switch (states.get(caller)) {
      case (null) { Runtime.trap("Player state not found") };
      case (?state) { state };
    };

    let occupations = switch (currentState.characterProfile.nationality) {
      case ("Korea") { koreaOccupations };
      case ("USA") { usOccupations };
      case (_) { [] };
    };

    let selectedOccupation = switch (
      occupations.find(
        func(occupation) { occupation.name == occupationName }
      )
    ) {
      case (null) { Runtime.trap("Occupation not found") };
      case (?occupation) { occupation };
    };

    let updatedState : PlayerState = {
      characterProfile = currentState.characterProfile;
      currentStage = currentState.currentStage;
      decisionHistory = currentState.decisionHistory;
      occupation = ?selectedOccupation;
    };

    states.add(caller, updatedState);
  };

  public query ({ caller }) func getAvailableOccupations() : async [Occupation] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can get available occupations.");
    };

    let currentState = switch (states.get(caller)) {
      case (null) { Runtime.trap("Player state not found") };
      case (?state) { state };
    };

    switch (currentState.characterProfile.nationality) {
      case ("Korea") { koreaOccupations };
      case ("USA") { usOccupations };
      case (_) { [] };
    };
  };

  public query ({ caller }) func getDecisionHistory() : async [SceneDecision] {
    if (not AccessControl.hasPermission(accessControlState, caller, #user)) {
      Runtime.trap("Unauthorized: Only users can get decision history.");
    };

    let currentState = switch (states.get(caller)) {
      case (null) { Runtime.trap("Player state not found") };
      case (?state) { state };
    };

    currentState.decisionHistory.values().toArray();
  };
};
