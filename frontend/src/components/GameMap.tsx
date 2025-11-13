import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  TILE_SIZE,
  WALKABLE_TILES,
  overworldMap,
  tileCatalog,
  TileKey
} from '../mapData';
import { useKeyboardMovement } from '../hooks/useKeyboardMovement';
import ConversationOverlay, { ConversationMessage } from './ConversationOverlay';
import {
  ConversationOption,
  ConversationStage,
  PersonaAgent,
  applyAffinityDelta,
  buildConversationStages,
  createPersonaAgent
} from '../agents/personaFactory';

type Direction = 'up' | 'down' | 'left' | 'right';

type SpriteFrameMap = Record<Direction, number[]>;

const TILESET_URL =
  'https://raw.githubusercontent.com/0x72/gbjam4/master/raw/tileset.png';
const PLAYER_URL =
  'https://raw.githubusercontent.com/kevzettler/pokemon-day-night/master/assets/trainers/trainer-idle.png';
const NPC_URL =
  'https://raw.githubusercontent.com/kevzettler/pokemon-day-night/master/assets/trainers/trainer-02.png';

const TILESET_TILE_SIZE = 16; // source asset tile dimensions
const PLAYER_TILE_SIZE = 32; // sprite size in source sheet
const NPC_TILE_SIZE = 32;

const directionRow: Record<Direction, number> = {
  down: 0,
  left: 1,
  right: 2,
  up: 3
};

const animationFrames: SpriteFrameMap = {
  down: [0, 1, 0, 2],
  left: [0, 1, 0, 2],
  right: [0, 1, 0, 2],
  up: [0, 1, 0, 2]
};

const sprintMultiplier = 1.5;
const baseSpeed = 2.25; // pixels per frame

const mapHeight = overworldMap.length;
const mapWidth = overworldMap[0]?.length ?? 0;

const npcTilePosition = { col: 9, row: 5 };
const npcPosition = {
  x: npcTilePosition.col * TILE_SIZE,
  y: npcTilePosition.row * TILE_SIZE
};
const interactionRadius = TILE_SIZE * 0.75;

type ConversationState = {
  agent: PersonaAgent;
  stages: ConversationStage[];
  currentStage: number;
  messages: ConversationMessage[];
};

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

const resolveTileFromPosition = (x: number, y: number): TileKey => {
  const col = Math.floor(x / TILE_SIZE);
  const row = Math.floor(y / TILE_SIZE);
  const safeRow = clamp(row, 0, mapHeight - 1);
  const safeCol = clamp(col, 0, mapWidth - 1);
  return overworldMap[safeRow][safeCol];
};

const spriteSheetFrameCount = 3;

const loadImage = (url: string) => {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${url}`));
    img.src = url;
  });
};

const GameMap = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [direction, setDirection] = useState<Direction>('down');
  const [frame, setFrame] = useState(0);
  const [assetsLoaded, setAssetsLoaded] = useState(false);
  const [position, setPosition] = useState({
    x: 5 * TILE_SIZE,
    y: 5 * TILE_SIZE
  });
  const [conversation, setConversation] = useState<ConversationState | null>(null);
  const [isNearNpc, setIsNearNpc] = useState(false);

  const assets = useRef<{
    tileset: HTMLImageElement | null;
    player: HTMLImageElement | null;
    npc: HTMLImageElement | null;
  }>({ tileset: null, player: null, npc: null });

  const tileEntries = useMemo(
    () => Object.entries(tileCatalog) as [TileKey, (typeof tileCatalog)[TileKey]][],
    []
  );

  useEffect(() => {
    Promise.all([loadImage(TILESET_URL), loadImage(PLAYER_URL), loadImage(NPC_URL)])
      .then(([tileset, player, npc]) => {
        assets.current = { tileset, player, npc };
        setAssetsLoaded(true);
      })
      .catch((error) => {
        console.error(error);
      });
  }, []);

  const attemptMove = useCallback(
    ({ direction: nextDirection, isSprinting }: { direction: Direction; isSprinting: boolean }) => {
      setDirection(nextDirection);

      if (conversation) {
        return;
      }

      setFrame((prev) => (prev + 1) % animationFrames[nextDirection].length);

      setPosition((prev) => {
        if (conversation) {
          return prev;
        }

        const speed = baseSpeed * (isSprinting ? sprintMultiplier : 1);
        let nextX = prev.x;
        let nextY = prev.y;

        if (nextDirection === 'up') {
          nextY -= speed;
        } else if (nextDirection === 'down') {
          nextY += speed;
        } else if (nextDirection === 'left') {
          nextX -= speed;
        } else if (nextDirection === 'right') {
          nextX += speed;
        }

        const tileX = clamp(Math.floor((nextX + TILE_SIZE / 2) / TILE_SIZE), 0, mapWidth - 1);
        const tileY = clamp(Math.floor((nextY + TILE_SIZE / 2) / TILE_SIZE), 0, mapHeight - 1);
        const tileKey = overworldMap[tileY][tileX];

        if (!WALKABLE_TILES.has(tileKey)) {
          return prev;
        }

        const clampedX = clamp(nextX, TILE_SIZE, (mapWidth - 2) * TILE_SIZE);
        const clampedY = clamp(nextY, TILE_SIZE, (mapHeight - 2) * TILE_SIZE);

        return { x: clampedX, y: clampedY };
      });
    },
    [conversation]
  );

  useKeyboardMovement(attemptMove);

  const startConversation = useCallback(() => {
    const agent = createPersonaAgent();
    const stages = buildConversationStages(agent);

    if (!stages.length) {
      return;
    }

    const initialMessages: ConversationMessage[] = [{ speaker: 'npc', text: stages[0]!.npcLine }];

    setConversation({
      agent,
      stages,
      currentStage: 0,
      messages: initialMessages
    });
  }, []);

  const handleSelectOption = useCallback((option: ConversationOption) => {
    setConversation((prev) => {
      if (!prev) {
        return prev;
      }

      const stage = prev.stages[prev.currentStage];
      if (!stage) {
        return prev;
      }

      const updatedAffinity = applyAffinityDelta(prev.agent.memoryBlocks.affinityMatrix, option.affinityDelta);
      const updatedEvents = [option.resultingEvent, ...prev.agent.memoryBlocks.eventCapsules].slice(0, 5);

      const updatedAgent: PersonaAgent = {
        ...prev.agent,
        memoryBlocks: {
          ...prev.agent.memoryBlocks,
          affinityMatrix: updatedAffinity,
          eventCapsules: updatedEvents
        }
      };

      const newMessages: ConversationMessage[] = [
        ...prev.messages,
        { speaker: 'player', text: option.text },
        { speaker: 'npc', text: option.npcFollowUp }
      ];

      const nextStageIndex = prev.currentStage + 1;

      if (nextStageIndex < prev.stages.length) {
        const nextStage = prev.stages[nextStageIndex];
        newMessages.push({ speaker: 'npc', text: nextStage.npcLine });
      }

      return {
        agent: updatedAgent,
        stages: prev.stages,
        currentStage: nextStageIndex,
        messages: newMessages
      } satisfies ConversationState;
    });
  }, []);

  const handleCloseConversation = useCallback(() => {
    setConversation(null);
  }, []);

  useEffect(() => {
    const handleInteract = (event: KeyboardEvent) => {
      if (conversation || !isNearNpc) {
        return;
      }

      if (event.key === ' ' || event.key === 'Enter' || event.key === 'e' || event.key === 'E') {
        event.preventDefault();
        startConversation();
      }
    };

    window.addEventListener('keydown', handleInteract);

    return () => {
      window.removeEventListener('keydown', handleInteract);
    };
  }, [conversation, isNearNpc, startConversation]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (!conversation) {
        return;
      }

      if (event.key === 'Escape') {
        event.preventDefault();
        handleCloseConversation();
      }
    };

    window.addEventListener('keydown', handleEscape);

    return () => {
      window.removeEventListener('keydown', handleEscape);
    };
  }, [conversation, handleCloseConversation]);

  useEffect(() => {
    const playerCenter = {
      x: position.x + TILE_SIZE / 2,
      y: position.y + TILE_SIZE / 2
    };
    const npcCenter = {
      x: npcPosition.x + TILE_SIZE / 2,
      y: npcPosition.y + TILE_SIZE / 2
    };

    const distance = Math.hypot(playerCenter.x - npcCenter.x, playerCenter.y - npcCenter.y);
    setIsNearNpc(distance <= interactionRadius);
  }, [position]);

  useEffect(() => {
    if (
      !assetsLoaded ||
      !canvasRef.current ||
      !assets.current.tileset ||
      !assets.current.player ||
      !assets.current.npc
    ) {
      return;
    }

    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) {
      return;
    }

    ctx.imageSmoothingEnabled = false;
    ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);

    for (let row = 0; row < mapHeight; row += 1) {
      for (let col = 0; col < mapWidth; col += 1) {
        const tileKey = overworldMap[row][col];
        const tile = tileCatalog[tileKey];
        const sx = tile.sx;
        const sy = tile.sy;
        ctx.drawImage(
          assets.current.tileset,
          sx,
          sy,
          TILESET_TILE_SIZE,
          TILESET_TILE_SIZE,
          col * TILE_SIZE,
          row * TILE_SIZE,
          TILE_SIZE,
          TILE_SIZE
        );
      }
    }

    ctx.drawImage(
      assets.current.npc,
      0,
      0,
      NPC_TILE_SIZE,
      NPC_TILE_SIZE,
      npcPosition.x,
      npcPosition.y,
      TILE_SIZE,
      TILE_SIZE
    );

    if (isNearNpc) {
      ctx.save();
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = 2;
      ctx.strokeRect(npcPosition.x - 2, npcPosition.y - 2, TILE_SIZE + 4, TILE_SIZE + 4);
      ctx.restore();
    }

    const spriteRow = directionRow[direction];
    const spriteFrame = animationFrames[direction][frame % spriteSheetFrameCount];

    ctx.drawImage(
      assets.current.player,
      spriteFrame * PLAYER_TILE_SIZE,
      spriteRow * PLAYER_TILE_SIZE,
      PLAYER_TILE_SIZE,
      PLAYER_TILE_SIZE,
      position.x,
      position.y,
      TILE_SIZE,
      TILE_SIZE
    );
  }, [assetsLoaded, direction, frame, isNearNpc, position]);

  const hoveredTile = resolveTileFromPosition(position.x + TILE_SIZE / 2, position.y + TILE_SIZE / 2);

  return (
    <div className="game-wrapper">
      <canvas
        ref={canvasRef}
        width={mapWidth * TILE_SIZE}
        height={mapHeight * TILE_SIZE}
        className="game-canvas"
        role="presentation"
      />
      {isNearNpc && !conversation && (
        <div className="interaction-prompt" role="status">
          Press Space, Enter, or E to connect with the stationed agent.
        </div>
      )}
      {conversation && (
        <ConversationOverlay
          conversation={conversation}
          onSelectOption={handleSelectOption}
          onClose={handleCloseConversation}
        />
      )}
      <div className="hud">
        <p>
          Position: ({Math.round(position.x)}, {Math.round(position.y)}) · Terrain:{' '}
          <span className="hud-terrain">{hoveredTile}</span>
        </p>
        <p>Facing: {direction}</p>
        <div className="legend">
          <h3>Legend</h3>
          <ul>
            {tileEntries.map(([key, data]) => (
              <li key={key}>
                <span className={`legend-swatch ${data.walkable ? 'walkable' : 'blocked'}`}></span>
                <span>{key}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default GameMap;
