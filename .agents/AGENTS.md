# Spin Wheel Application — Agent Rules

## Project Context
This is a React + Vite Spin Wheel application. The design system is based on the "Light Green" theme from tweakcn (shadcn registry).

## Code Style Rules
1. **Language**: All code comments in English. UI text in English (default).
2. **Components**: Use functional components with hooks. No class components.
3. **State**: Use React Context API only (no Redux, no Zustand). Three contexts: WheelContext, ThemeContext, SettingsContext.
4. **Styling**: Use CSS Modules or plain CSS files with CSS Variables. No Tailwind. No inline styles except for dynamic values (e.g., canvas transforms).
5. **File naming**: PascalCase for components (SpinWheel.jsx), camelCase for utilities (wheelUtils.js).
6. **Exports**: Use named exports for utilities, default exports for components.

## Architecture Rules
1. Follow the 4-layer architecture defined in docs/architecture.md:
   - UI Layer → State Layer → Hooks Layer → Utility Layer → Storage Layer
2. UI components must NOT contain business logic. Delegate to context or hooks.
3. Utility functions must be pure (no side effects, no React imports).
4. All localStorage access must go through the useLocalStorage hook.

## Design Rules
1. Always reference CSS variables from docs/design.md. Never hardcode colors.
2. Use the OKLCH color values from the theme. Don't convert to HEX unless necessary for Canvas API.
3. All interactive elements must have hover/focus/active states.
4. All animations must use CSS transitions or keyframes (not JS-based animation loops).
5. Respect the spacing scale (multiples of 0.25rem / 4px).

## Canvas Rules
1. The wheel is rendered using Canvas API.
2. Only re-draw the canvas when items or theme config changes.
3. Spin animation uses CSS transform on the canvas container, not canvas re-drawing.
4. Use requestAnimationFrame only for tick sound timing, not for visual animation.

## File Organization
- Components go in src/components/{ComponentName}/{ComponentName}.jsx
- Each component folder has its own CSS file
- Hooks go in src/hooks/
- Utilities go in src/utils/
- Context providers go in src/contexts/

## Documentation
- Refer to docs/architecture.md for system design
- Refer to docs/design.md for visual design tokens and component specs
- Refer to docs/skills.md for implementation examples
