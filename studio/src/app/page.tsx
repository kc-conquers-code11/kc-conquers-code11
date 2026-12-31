'use client';

import dynamic from 'next/dynamic';
import { useState } from 'react';
import { DossierItem, ZoneKey } from '@/data/studioData';
import { StudioHud } from '@/components/StudioHud';

const StudioScene = dynamic(() => import('@/components/StudioScene').then((m) => m.StudioScene), {
  ssr: false,
});

export default function HomePage() {
  const [activeZone, setActiveZone] = useState<ZoneKey | null>(null);
  const [lightsOn, setLightsOn] = useState(false);
  const [isStanding, setIsStanding] = useState(false);
  const [selected, setSelected] = useState<DossierItem | null>(null);

  return (
    <main>
      <StudioScene
        activeZone={activeZone}
        onClearGlide={() => setActiveZone(null)}
        lightsOn={lightsOn}
        isStanding={isStanding}
        onSelect={setSelected}
      />
      <StudioHud
        activeZone={activeZone}
        onSelectZone={setActiveZone}
        lightsOn={lightsOn}
        onToggleLights={() => setLightsOn((v) => !v)}
        isStanding={isStanding}
        onToggleDesk={() => setIsStanding((v) => !v)}
        selected={selected}
        onSelectItem={setSelected}
        onCloseModal={() => setSelected(null)}
      />
    </main>
  );
}

