# 🎨 UI Preview - Simplify Feature

## Visual Layout

```
┌─────────────────────────────────────────────────────────────┐
│  🧠 Neuro-Vibe                          [Connected]         │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  🔑  Enter Gemini API Key...                          │ │
│  ├────────────────────────────────────────────────────────┤ │
│  │  [Connect]                    [Disconnect]            │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │                                                         │ │
│  │     🧠  Simplify This Page                             │ │
│  │                                                         │ │
│  ├────────────────────────────────────────────────────────┤ │
│  │  [  Basic  ]  [  Very Simple  ]                       │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  📌 Summary                                            │ │
│  │  ─────────────────────────────────────────────────────│ │
│  │  This article explains quantum computing in simple    │ │
│  │  terms. It describes how quantum computers work       │ │
│  │  differently from regular computers. The technology   │ │
│  │  is still being developed but shows great promise.    │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  🔹 Key Points                                         │ │
│  │  ─────────────────────────────────────────────────────│ │
│  │  • Quantum computers use qubits instead of bits       │ │
│  │  • They can solve certain problems much faster        │ │
│  │  • The technology faces technical challenges          │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  🧩 Simplified Explanation                             │ │
│  │  ─────────────────────────────────────────────────────│ │
│  │  Regular computers use bits that are either 0 or 1.   │ │
│  │  Quantum computers use special bits called qubits.    │ │
│  │  These qubits can be 0 and 1 at the same time. This  │ │
│  │  lets them do many calculations at once. It's like    │ │
│  │  having many computers working together. This makes   │ │
│  │  them very powerful for certain tasks.                │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │  [🔊 Read Aloud]              [✕ Clear]               │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## State Variations

### 1. Initial State (Before Simplification)
```
┌────────────────────────────────────────┐
│                                         │
│     🧠  Simplify This Page             │
│                                         │
├────────────────────────────────────────┤
│  [  Basic  ]  [  Very Simple  ]       │
└────────────────────────────────────────┘
```

### 2. Loading State
```
┌────────────────────────────────────────┐
│                                         │
│     🧠  Simplify This Page             │
│                                         │
├────────────────────────────────────────┤
│  [  Basic  ]  [  Very Simple  ]       │
├────────────────────────────────────────┤
│                                         │
│      ⟳  Analyzing page content...     │
│                                         │
└────────────────────────────────────────┘
```

### 3. Error State
```
┌────────────────────────────────────────┐
│                                         │
│     🧠  Simplify This Page             │
│                                         │
├────────────────────────────────────────┤
│  [  Basic  ]  [  Very Simple  ]       │
├────────────────────────────────────────┤
│                                         │
│  ⚠️ Could not access page content.    │
│  Try a different page.                 │
│                                         │
└────────────────────────────────────────┘
```

### 4. Success State (With Output)
```
┌────────────────────────────────────────┐
│                                         │
│     🧠  Simplify This Page             │
│                                         │
├────────────────────────────────────────┤
│  [  Basic  ]  [  Very Simple  ]       │
├────────────────────────────────────────┤
│  📌 Summary                            │
│  [Content here...]                     │
├────────────────────────────────────────┤
│  🔹 Key Points                         │
│  • Point 1                             │
│  • Point 2                             │
├────────────────────────────────────────┤
│  🧩 Simplified Explanation             │
│  [Content here...]                     │
├────────────────────────────────────────┤
│  [🔊 Read Aloud]    [✕ Clear]         │
└────────────────────────────────────────┘
```

### 5. Speaking State
```
┌────────────────────────────────────────┐
│  [⏸ Stop]              [✕ Clear]      │
└────────────────────────────────────────┘
     ↑
  (Button changes when speaking)
```

## Color Scheme

### Primary Colors
```
Background:     #0d1117 (Dark)
Card:           rgba(22, 33, 50, 0.85) (Semi-transparent dark)
Border:         rgba(255, 255, 255, 0.08) (Subtle)
Text:           #f1f5f9 (Light)
Accent:         #8b5cf6 → #6366f1 (Purple gradient)
```

### State Colors
```
Success:        #10b981 (Green)
Error:          #ef4444 (Red)
Loading:        #8b5cf6 (Purple)
Muted:          #64748b (Gray)
```

### Button Colors
```
Primary:        Purple gradient (#8b5cf6 → #6366f1)
Speak:          Green tint (rgba(16, 185, 129, 0.1))
Clear:          Red tint (rgba(239, 68, 68, 0.1))
Level Toggle:   Transparent → Purple gradient (active)
```

## Typography

### Font Families
```
Main:           'Inter', sans-serif
Headings:       'Outfit', sans-serif
Code:           'Courier New', monospace
```

### Font Sizes
```
Button:         0.9rem (14.4px)
Level Toggle:   0.75rem (12px)
Section Header: 0.85rem (13.6px)
Content:        0.9rem (14.4px)
Key Points:     0.85rem (13.6px)
```

### Line Heights
```
Content:        1.7 (Optimal for readability)
Key Points:     1.6
Headers:        1.4
```

## Spacing

### Padding
```
Card:           12px
Sections:       12px
Buttons:        10px 14px (vertical horizontal)
Level Toggle:   6px 12px
```

### Gaps
```
Between sections:   12px
Between buttons:    8px
Level toggle:       6px
```

### Border Radius
```
Card:           12px
Buttons:        8px
Sections:       8px
Level Toggle:   6px
```

## Animations

### Loading Spinner
```css
@keyframes spin {
    to { transform: rotate(360deg); }
}
Duration: 0.8s
Timing: linear infinite
```

### Button Hover
```css
transform: translateY(-1px);
box-shadow: 0 0 20px rgba(139, 92, 246, 0.4);
Duration: 0.2s
```

### Speaking Pulse
```css
@keyframes pulse-speak {
    0%, 100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.4); }
    50% { box-shadow: 0 0 0 6px rgba(16, 185, 129, 0); }
}
Duration: 1.5s infinite
```

## Responsive Behavior

### Container Width
```
Fixed width: Matches side panel width (~400px)
Scrollable: Vertical scroll for long content
```

### Text Wrapping
```
word-break: break-word
overflow-wrap: break-word
```

## Accessibility Features

### Visual
```
✓ High contrast (4.5:1 minimum)
✓ Large touch targets (42px buttons)
✓ Clear focus indicators (2px outline)
✓ Readable fonts (0.9rem+)
✓ Adequate spacing (1.7 line-height)
```

### Interactive
```
✓ Keyboard navigation
✓ Focus visible on all interactive elements
✓ Clear button states (hover, active, disabled)
✓ Descriptive labels
```

### Motion
```
✓ Respects prefers-reduced-motion
✓ Optional animations
✓ No auto-play
```

## Component Hierarchy

```
.simplify-section
  └── .simplify-card
      ├── .simplify-header
      │   ├── .simplify-trigger-btn
      │   │   ├── .btn-icon (🧠)
      │   │   └── .btn-text
      │   └── .simplify-level-toggle
      │       ├── .level-btn (Basic)
      │       └── .level-btn (Very Simple)
      │
      ├── .simplify-loading (conditional)
      │   ├── .spinner
      │   └── text
      │
      ├── .simplify-error (conditional)
      │   └── error message
      │
      └── .simplify-output (conditional)
          ├── .output-section.summary-section
          │   ├── .section-header
          │   │   ├── .section-icon (📌)
          │   │   └── h3
          │   └── .section-content
          │
          ├── .output-section.keypoints-section
          │   ├── .section-header
          │   │   ├── .section-icon (🔹)
          │   │   └── h3
          │   └── .keypoints-list
          │       └── li (multiple)
          │
          ├── .output-section.explanation-section
          │   ├── .section-header
          │   │   ├── .section-icon (🧩)
          │   │   └── h3
          │   └── .section-content
          │
          └── .output-actions
              ├── .action-btn.speak-btn
              └── .action-btn.clear-btn
```

## Icon Usage

```
🧠  Main feature icon (brain)
📌  Summary section
🔹  Key points section
🧩  Explanation section
🔊  Read aloud (not speaking)
⏸  Stop (while speaking)
✕  Clear button
⟳  Loading spinner
⚠️  Error indicator
```

## Interaction States

### Button States
```
Default:    Normal appearance
Hover:      Slight lift + glow
Active:     Pressed appearance
Disabled:   40% opacity, no pointer
Focus:      2px purple outline
```

### Level Toggle States
```
Inactive:   Transparent background, muted text
Active:     Purple gradient, white text
Hover:      Slight background tint
```

### Output States
```
Hidden:     display: none
Loading:    Spinner visible
Error:      Red background, error text
Success:    Full output visible
```

## Mobile Considerations

While primarily designed for desktop side panel:
- Touch-friendly button sizes (42px+)
- Adequate spacing for touch targets
- Readable text sizes
- Scrollable content areas

## Dark Mode

The feature uses the extension's dark theme:
- Dark backgrounds (#0d1117)
- Light text (#f1f5f9)
- Subtle borders (rgba white)
- High contrast maintained

---

**This UI is designed to be:**
- Clean and uncluttered
- Easy to understand
- Accessible to all users
- Consistent with extension design
- Optimized for neurodivergent users
