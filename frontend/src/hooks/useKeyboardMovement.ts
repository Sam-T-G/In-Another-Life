import { useEffect, useRef } from 'react';

type Direction = 'up' | 'down' | 'left' | 'right' | null;

type MovementState = {
  direction: Direction;
  isSprinting: boolean;
};

const directionKeyMap: Record<string, Direction> = {
  ArrowUp: 'up',
  w: 'up',
  ArrowDown: 'down',
  s: 'down',
  ArrowLeft: 'left',
  a: 'left',
  ArrowRight: 'right',
  d: 'right'
};

export const useKeyboardMovement = (onMove: (state: MovementState) => void) => {
  const heldKeys = useRef<Set<string>>(new Set());

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const key = event.key;
      if (directionKeyMap[key] || key === 'Shift') {
        event.preventDefault();
        heldKeys.current.add(key);
      }
    };

    const handleKeyUp = (event: KeyboardEvent) => {
      const key = event.key;
      if (directionKeyMap[key] || key === 'Shift') {
        heldKeys.current.delete(key);
      }
    };

    const tick = () => {
      let direction: Direction = null;
      const orderedKeys = ['ArrowUp', 'w', 'ArrowDown', 's', 'ArrowLeft', 'a', 'ArrowRight', 'd'];
      for (const key of orderedKeys) {
        if (heldKeys.current.has(key)) {
          direction = directionKeyMap[key]!;
          break;
        }
      }

      const isSprinting = heldKeys.current.has('Shift');

      if (direction) {
        onMove({ direction, isSprinting });
      }

      animationFrame = requestAnimationFrame(tick);
    };

    let animationFrame = requestAnimationFrame(tick);

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [onMove]);
};
