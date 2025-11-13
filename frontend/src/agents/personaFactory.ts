import { TILE_SIZE } from '../mapData';

const randomFromArray = <T,>(items: readonly T[]): T => {
  return items[Math.floor(Math.random() * items.length)];
};

const randomInt = (min: number, max: number) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const createId = () => {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }

  return `persona-${Math.random().toString(36).slice(2, 10)}`;
};

export type IdentityProfile = {
  originStory: string;
  coreValues: string[];
  defaultTemperament: string;
  speechRegister: string;
};

export type TraitLedgerEntry = {
  statName: string;
  currentValue: number;
  maxValue: number;
  momentum: 'rising' | 'steady' | 'falling';
  lastUpdatedBy: string;
};

export type TraitLedger = TraitLedgerEntry[];

export type AffinityMatrix = {
  trust: number;
  comfort: number;
  chemistry: number;
  resentment: number;
  decayRate: 'slow' | 'moderate' | 'rapid';
};

export type EventCapsule = {
  eventId: string;
  timestamp: string;
  summary: string;
  emotionalTone: string;
  vectorEmbedding: string;
};

export type LifeThemeSynopsis = {
  currentArc: string;
  conflicts: string[];
  aspirations: string[];
  forecast: string;
};

export type MemoryBlocks = {
  identityProfile: IdentityProfile;
  traitLedger: TraitLedger;
  affinityMatrix: AffinityMatrix;
  eventCapsules: EventCapsule[];
  lifeThemeSynopsis: LifeThemeSynopsis;
};

export type PersonaAgent = {
  id: string;
  displayName: string;
  archetype: string;
  preferredMeetupTile: number;
  memoryBlocks: MemoryBlocks;
};

export type ConversationOption = {
  id: string;
  text: string;
  npcFollowUp: string;
  memoryImpact: string;
  resultingEvent: EventCapsule;
  affinityDelta: Partial<Pick<AffinityMatrix, 'trust' | 'comfort' | 'chemistry' | 'resentment'>>;
};

export type ConversationStage = {
  id: string;
  npcLine: string;
  playerResponses: ConversationOption[];
};

const names = ['Aiko', 'Rowan', 'Maris', 'Ezra', 'Soleil', 'Indra', 'Caro', 'Nia'] as const;
const archetypes = [
  'Wandering Mentor',
  'Wayfinding Cartographer',
  'Temporal Archivist',
  'Heartful Strategist',
  'Season Weaver'
] as const;
const originStories = [
  'raised in the floating markets of Lumin City, trading stories for spices',
  'trained in the wind libraries that drift above the Sapphire Steppe',
  'descended from lighthouse keepers who learned to listen to tides as if they were choirs',
  'once a league tactician who retired to sketch the emotional climate of strangers'
] as const;
const coreValuePool = [
  'radical candor',
  'restorative play',
  'ritualized reflection',
  'kinship',
  'curiosity',
  'civic wonder',
  'resonant storytelling'
] as const;
const temperaments = ['reflective', 'spirited', 'methodical', 'buoyant'] as const;
const speechRegisters = [
  'lyrical metaphors',
  'precise bullet points',
  'gentle questions',
  'grand theatrical flourishes'
] as const;
const traitStatPool = ['self_confidence', 'intuition', 'wanderlust', 'resilience', 'community_trust'] as const;
const lastUpdatedByPool = ['mentor aurora', 'own reflection', 'travel partner', 'branch divergence'] as const;
const arcSummaries = [
  'testing whether slow living can coexist with ambitious dreams',
  'mapping how small kindnesses ripple into career pivots',
  'reconciling ritual with the urge to improvise every day',
  'scouting for people who can anchor a nomadic routine'
] as const;
const conflictPool = [
  'keeping promises versus chasing sudden curiosities',
  'managing overstimulation in crowded festivals',
  'balancing solo focus time with requested mentorship',
  'deciding when to reveal their long-term plans'
] as const;
const aspirationPool = [
  'host a night market of alternate futures',
  'translate personal journals into ambient music',
  'plant a mentorship grove in every branch timeline',
  'earn the trust of a rival agent and collaborate'
] as const;
const forecastPool = [
  'anticipates an encounter that reframes their loyalty matrix',
  'expects to trade a treasured item to unlock a new branch hub',
  'foresees a reflective pause that will redefine their travel pace',
  'plans to co-author a timeline charter with the next bold explorer'
] as const;
const emotionalTones = ['hopeful', 'pensive', 'electric', 'cautiously optimistic', 'determined'] as const;

const createIdentityProfile = (): IdentityProfile => {
  const values = new Set<string>();
  while (values.size < 3) {
    values.add(randomFromArray(coreValuePool));
  }

  return {
    originStory: randomFromArray(originStories),
    coreValues: Array.from(values),
    defaultTemperament: randomFromArray(temperaments),
    speechRegister: randomFromArray(speechRegisters)
  };
};

const createTraitLedger = (): TraitLedger => {
  const traitSamples = new Set<(typeof traitStatPool)[number]>();
  while (traitSamples.size < 3) {
    traitSamples.add(randomFromArray(traitStatPool));
  }

  return Array.from(traitSamples).map((stat) => {
    const maxValue = randomInt(80, 100);
    const currentValue = randomInt(40, maxValue);
    const momentum: TraitLedgerEntry['momentum'] = randomFromArray(['rising', 'steady', 'falling']);

    return {
      statName: stat,
      currentValue,
      maxValue,
      momentum,
      lastUpdatedBy: randomFromArray(lastUpdatedByPool)
    } satisfies TraitLedgerEntry;
  });
};

const createAffinityMatrix = (): AffinityMatrix => {
  return {
    trust: randomInt(45, 70),
    comfort: randomInt(55, 80),
    chemistry: randomInt(35, 75),
    resentment: randomInt(5, 25),
    decayRate: randomFromArray(['slow', 'moderate'])
  };
};

const createEventCapsule = (summary: string, tone?: string): EventCapsule => {
  return {
    eventId: createId(),
    timestamp: new Date().toISOString(),
    summary,
    emotionalTone: tone ?? randomFromArray(emotionalTones),
    vectorEmbedding: 'prototype-simulated'
  };
};

const createLifeThemeSynopsis = (): LifeThemeSynopsis => {
  const conflicts = new Set<string>();
  while (conflicts.size < 2) {
    conflicts.add(randomFromArray(conflictPool));
  }

  const aspirations = new Set<string>();
  while (aspirations.size < 2) {
    aspirations.add(randomFromArray(aspirationPool));
  }

  return {
    currentArc: randomFromArray(arcSummaries),
    conflicts: Array.from(conflicts),
    aspirations: Array.from(aspirations),
    forecast: randomFromArray(forecastPool)
  };
};

export const createPersonaAgent = (): PersonaAgent => {
  const identityProfile = createIdentityProfile();
  const traitLedger = createTraitLedger();
  const affinityMatrix = createAffinityMatrix();
  const lifeThemeSynopsis = createLifeThemeSynopsis();

  const initialEvents = [
    createEventCapsule('Recorded a memory of sketching the plaza for passing travelers.'),
    createEventCapsule('Shared tea rituals with a visiting rival agent to ease tensions.'),
    createEventCapsule('Catalogued star paths that align with the overworld sprint routes.')
  ];

  return {
    id: createId(),
    displayName: randomFromArray(names),
    archetype: randomFromArray(archetypes),
    preferredMeetupTile: TILE_SIZE,
    memoryBlocks: {
      identityProfile,
      traitLedger,
      affinityMatrix,
      eventCapsules: initialEvents,
      lifeThemeSynopsis
    }
  };
};

const toSentence = (values: string[]): string => {
  if (values.length === 0) {
    return '';
  }

  if (values.length === 1) {
    return values[0]!;
  }

  return `${values.slice(0, -1).join(', ')} and ${values.at(-1)}`;
};

const clampAffinity = (value: number) => {
  return Math.max(0, Math.min(100, value));
};

const formatStatName = (value: string) => value.replace(/_/g, ' ');

export const applyAffinityDelta = (
  matrix: AffinityMatrix,
  delta: ConversationOption['affinityDelta']
): AffinityMatrix => {
  const updated: AffinityMatrix = { ...matrix };

  (['trust', 'comfort', 'chemistry', 'resentment'] as const).forEach((key) => {
    const adjustment = delta?.[key];
    if (typeof adjustment === 'number') {
      updated[key] = clampAffinity(updated[key] + adjustment);
    }
  });

  return updated;
};

export const buildConversationStages = (agent: PersonaAgent): ConversationStage[] => {
  const { identityProfile, traitLedger, lifeThemeSynopsis } = agent.memoryBlocks;
  const focusTrait = randomFromArray(traitLedger);
  const alternativeTraits = traitLedger.filter((trait) => trait !== focusTrait);
  const secondTrait = alternativeTraits.length > 0 ? randomFromArray(alternativeTraits) : focusTrait;
  const chosenAspiration = randomFromArray(lifeThemeSynopsis.aspirations);

  const greetingStage: ConversationStage = {
    id: 'greeting',
    npcLine: `Hey traveler, I'm ${agent.displayName}, a ${agent.archetype} ${
      identityProfile.defaultTemperament
    } enough to greet you with ${identityProfile.speechRegister}. I grew up ${identityProfile.originStory}. What brings you through this timeline pocket?`,
    playerResponses: [
      {
        id: 'resonant-ally',
        text: "I'm chasing kindred spirits who value " + toSentence(identityProfile.coreValues) + '.',
        npcFollowUp: `Ah, a seeker of ${toSentence(identityProfile.coreValues)}. That chorus always steadies my compass. Let me log this moment as a collaborative spark.`,
        memoryImpact: 'Logged as a collaborative spark that reinforces shared values.',
        resultingEvent: createEventCapsule(
          'Met the player who echoed my core values; scheduled a shared scouting session.',
          'warm'
        ),
        affinityDelta: { trust: 6, comfort: 4, chemistry: 3, resentment: -2 }
      },
      {
        id: 'curious-stranger',
        text: 'Honestly? Curiosity dragged me here faster than my plans.',
        npcFollowUp: `Curiosity is the best kind of stowaway. I will annotate this encounter as a spontaneous divergence to savor.`,
        memoryImpact: 'Catalogued as a serendipitous divergence worth monitoring.',
        resultingEvent: createEventCapsule(
          'Documented a spontaneous meeting with the player; flagged curiosity as a key motif.',
          'curious'
        ),
        affinityDelta: { trust: 2, comfort: 1, chemistry: 5, resentment: -1 }
      }
    ]
  };

  const reflectionStage: ConversationStage = {
    id: 'reflection',
    npcLine: `I'm calibrating my ${formatStatName(focusTrait.statName)} right now—currently ${
      focusTrait.currentValue
    }/${focusTrait.maxValue} and ${focusTrait.momentum}. How do you keep your horizons aligned when ${formatStatName(
      secondTrait.statName
    )} pulls you sideways?`,
    playerResponses: [
      {
        id: 'share-ritual',
        text: 'I journal at dawn to let competing instincts harmonize before I move.',
        npcFollowUp: `Grounded rituals—love that. I'll weave that into my ${chosenAspiration} prep list.`,
        memoryImpact: 'Added a dawn journaling technique to their mentorship ledger.',
        resultingEvent: createEventCapsule(
          'Player shared a dawn journaling ritual; integrating it into aspirational planning.',
          'reflective'
        ),
        affinityDelta: { trust: 5, comfort: 6, chemistry: 2 }
      },
      {
        id: 'embrace-chaos',
        text: 'I let the pull win sometimes—chaos keeps the narrative alive.',
        npcFollowUp: `A bold embrace! I will note that flare inside my ${chosenAspiration} plans.`,
        memoryImpact: 'Logged the player as a chaos-friendly collaborator.',
        resultingEvent: createEventCapsule(
          'Player encouraged leaning into chaos; adjusting plans to allow improvisation.',
          'electric'
        ),
        affinityDelta: { trust: 1, comfort: 2, chemistry: 6 }
      }
    ]
  };

  return [greetingStage, reflectionStage];
};

