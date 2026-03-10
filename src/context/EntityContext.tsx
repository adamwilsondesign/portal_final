import { createContext, useContext, useState, useEffect, useMemo } from 'react';
import type { ReactNode } from 'react';
import type { EntityId, EntityBranding } from '../types';
import { getEntityBranding } from '../data/entityBranding';

interface EntityContextType {
  currentEntity: EntityId;
  branding: EntityBranding;
  setEntity: (id: EntityId) => void;
  isGuestMode: boolean;
  setGuestMode: (val: boolean) => void;
}

const EntityContext = createContext<EntityContextType | undefined>(undefined);

function getInitialEntity(): EntityId {
  try {
    const params = new URLSearchParams(window.location.search);
    const entityParam = params.get('entity');
    if (
      entityParam === 'mykingston' ||
      entityParam === 'utilities' ||
      entityParam === 'provincial-offences'
    ) {
      return entityParam;
    }
  } catch {
    // Ignore errors (e.g., SSR or test environments)
  }
  return 'mykingston';
}

export function EntityProvider({ children }: { children: ReactNode }) {
  const [currentEntity, setCurrentEntity] = useState<EntityId>(getInitialEntity);
  const [isGuestMode, setGuestMode] = useState(false);

  // Re-read URL param on mount (handles router-managed navigation)
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const entityParam = params.get('entity');
      if (
        entityParam === 'mykingston' ||
        entityParam === 'utilities' ||
        entityParam === 'provincial-offences'
      ) {
        setCurrentEntity(entityParam);
      }
    } catch {
      // Ignore
    }
  }, []);

  const branding = useMemo(() => getEntityBranding(currentEntity), [currentEntity]);

  const setEntity = (id: EntityId) => {
    setCurrentEntity(id);
  };

  return (
    <EntityContext.Provider
      value={{
        currentEntity,
        branding,
        setEntity,
        isGuestMode,
        setGuestMode,
      }}
    >
      {children}
    </EntityContext.Provider>
  );
}

export function useEntity() {
  const context = useContext(EntityContext);
  if (!context) throw new Error('useEntity must be used within EntityProvider');
  return context;
}
