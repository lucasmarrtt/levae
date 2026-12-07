import { useState, type ComponentType } from 'react';

import { closeSheet, useUI, type SheetKey } from '@/store/ui';
import { Scrim, Sheet } from './Sheet';

const SHEETS: Partial<
  Record<
    SheetKey,
    {
      C: ComponentType;
      maxHeight: number;
      z?: number;
      radius?: number;
    }
  >
> = {};

export function SheetHost() {
  const active = useUI((s) => s.sheet);

  const [mounted, setMounted] = useState<SheetKey[]>(
    active ? [active] : [],
  );

  if (active && !mounted.includes(active)) {
    setMounted([...mounted, active]);
  }

  return (
    <>
      <Scrim
        visible={!!active}
        onPress={closeSheet}
      />

      {mounted.map((k) => {
        const entry = SHEETS[k];

        if (!entry) return null;

        const { C, maxHeight, z, radius } = entry;

        return (
          <Sheet
            key={k}
            open={active === k}
            maxHeight={maxHeight}
            zIndex={z}
            radius={radius}
            onExited={() =>
              setMounted((m) =>
                m.filter(
                  (x) =>
                    x !== k || useUI.getState().sheet === k,
                ),
              )
            }
          >
            <C />
          </Sheet>
        );
      })}
    </>
  );
}