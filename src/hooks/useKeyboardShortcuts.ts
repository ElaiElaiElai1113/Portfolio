import { useEffect } from 'react';

interface Shortcut {
  key: string;
  ctrlKey?: boolean;
  shiftKey?: boolean;
  altKey?: boolean;
  metaKey?: boolean;
  action: () => void;
  description: string;
}

export function useKeyboardShortcuts(shortcuts: Shortcut[]) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.isComposing || e.repeat) return;
      if (e.target instanceof HTMLElement &&
          (e.target.isContentEditable || e.target.closest('input, textarea, select, [role="textbox"], [role="combobox"], [role="dialog"]'))) return;

      for (const shortcut of shortcuts) {
        const keyMatch = e.key.toLowerCase() === shortcut.key.toLowerCase();
        const ctrlMatch = e.ctrlKey === (shortcut.ctrlKey ?? false);
        const shiftMatch = shortcut.shiftKey === undefined || e.shiftKey === shortcut.shiftKey;
        const altMatch = e.altKey === (shortcut.altKey ?? false);
        const metaMatch = e.metaKey === (shortcut.metaKey ?? false);

        if (keyMatch && ctrlMatch && shiftMatch && altMatch && metaMatch) {
          e.preventDefault();
          shortcut.action();
          return;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [shortcuts]);
}

export const shortcuts = {
  home: { key: 'h', description: 'Go to home' },
  about: { key: 'a', description: 'Go to about' },
  projects: { key: 'p', description: 'View projects' },
  automation: { key: 'u', description: 'View automation' },
  experience: { key: 'e', description: 'View experience' },
  certifications: { key: 'r', description: 'View certifications' },
  contact: { key: 'c', description: 'Contact' },
  theme: { key: 'b', description: 'Toggle theme' },
};
