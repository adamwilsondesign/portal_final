import { useState, useRef, useEffect } from 'react';
import { Building2, Zap, Scale, ChevronDown } from 'lucide-react';
import type { EntityId } from '../types';
import { entities } from '../data/entityBranding';
import { useEntity } from '../context/EntityContext';

const entityIcons: Record<EntityId, typeof Building2> = {
  mykingston: Building2,
  utilities: Zap,
  'provincial-offences': Scale,
};

export default function EntitySwitcher() {
  const { currentEntity, branding, setEntity } = useEntity();
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  const CurrentIcon = entityIcons[currentEntity];

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-white/10 transition-colors bg-transparent border-none cursor-pointer text-white"
      >
        <CurrentIcon className="w-4 h-4 text-blue-200" />
        <span className="text-sm font-medium">{branding.name}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-blue-300 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-1 w-64 bg-white rounded-lg shadow-lg border border-gray-200 py-1 z-50 animate-fade-in">
          <div className="px-3 py-2 border-b border-gray-100">
            <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider">
              Switch Portal
            </p>
          </div>
          {entities.map((entity) => {
            const Icon = entityIcons[entity.id];
            const isActive = entity.id === currentEntity;
            return (
              <button
                key={entity.id}
                onClick={() => {
                  setEntity(entity.id);
                  setOpen(false);
                }}
                className={`flex items-center gap-3 w-full px-3 py-2.5 text-left transition-colors bg-transparent border-none cursor-pointer ${
                  isActive
                    ? 'bg-blue-50 text-blue-700'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                  style={{ backgroundColor: entity.primaryColor + '15' }}
                >
                  <Icon
                    className="w-4 h-4"
                    style={{ color: entity.primaryColor }}
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium truncate">{entity.name}</p>
                  <p className="text-[11px] text-gray-400 truncate">{entity.tagline}</p>
                </div>
                {isActive && (
                  <div className="ml-auto w-2 h-2 rounded-full bg-blue-500 shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
