# @worldresources/wri-design-systems

WRI UI Library

## Table of Contents

- [Requirements](#requirements)
- [Installation](#installation)
- [Usage](#usage)
  - [AI tooling](#set-up-ai-tooling)
  - [Available Skills](#available-skills)
  - [Project Theme](#create-the-project-theme)
- [Components](#components)
- [Templates](#templates)
- [Migrations](#migrations)
- [Building the lib](#building-the-lib)
- [Publish new version (manual)](#publish-new-version-manual)
- [PR Label Rules](#pr-label-rules)
- [PR Description With AI Skill](#pr-description-with-ai-skill)

---

## Requirements

Node: `22.14.0`

React: `19.0.1`

---

## Installation

```
yarn add @worldresources/wri-design-systems
```

or

```
npm i @worldresources/wri-design-systems
```

### Other dependencies

```
yarn add @chakra-ui/react @emotion/react
```

or

```
npm i @chakra-ui/react @emotion/react
```

---

## Usage

### Set up AI tooling

Run the DS CLI to set up AI tooling for this design system in your project root (the directory where you run the command).

For the full setup guide see [docs/ai-tooling.md](docs/ai-tooling.md).

```
ds setup-ai
```

This will:

- Configure IDE integrations when detected:
  - Cursor: writes `.cursor/rules` and creates `.cursor/mcp.json` (skips if it already exists)
  - VS Code / GitHub Copilot: writes `.github/copilot-instructions.md`, `.github/instructions/wri-ds.instructions.md` (if available), and creates `.vscode/mcp.json` (skips if it already exists)
  - Windsurf: writes `.windsurfrules`
  - Cline: writes `.clinerules`
- Automatically install helper skills:
  - Copies the `ds-ui-creator` skill into `.gemini/skills/ds-ui-creator` and `.claude/skills/ds-ui-creator`
- Ensure a `.gitignore` block is present (creates `.gitignore` if missing; appends once and never duplicates):
  - `.windsurfrules`
  - `.clinerules`
  - `.github/copilot-instructions.md`
  - `.github/instructions/wri-ds.instructions.md`
  - `.cursor/rules`
  - `.cursor/mcp.json`
  - `.vscode/mcp.json`

Optional: run it against a specific path:

```
ds setup-ai /path/to/your/project
```

### Available Skills

Copy the `SKILL.md` file you want into the matching skills folder in your own project:

- Skills repo path: `agents/skills/<skill-name>/SKILL.md`
- Copy the folder into the agent-specific skills directory your project uses.

| Skill                                                     | What it does                                                                                  |
| --------------------------------------------------------- | --------------------------------------------------------------------------------------------- |
| [`a11y-checker`](agents/skills/a11y-checker/SKILL.md)     | Reviews components, stories, and docs for accessibility issues and suggests or applies fixes. |
| [`ds-ui-creator`](agents/skills/ds-ui-creator/SKILL.md)   | Guides UI creation with the WRI Design System first, Chakra UI second, and custom code last.  |
| [`pr-description`](agents/skills/pr-description/SKILL.md) | Generates a PR description from the branch diff in a consistent markdown format.              |

### Create the Project Theme

With this custom theme you can change the color scheme according to your Project Theme

### Add an EmotionProvider to avoid hydrate errors

```tsx
'use client'

import React, { useState } from 'react'
import { useServerInsertedHTML } from 'next/navigation'
import { CacheProvider } from '@emotion/react'
import createCache from '@emotion/cache'

export default function EmotionProvider({
  children,
}: {
  children: React.ReactNode
}) {
  const [{ cache, flush }] = useState(() => {
    const cache = createCache({ key: 'css-global' })
    cache.compat = true
    const prevInsert = cache.insert
    let inserted: string[] = []
    cache.insert = (...args) => {
      const serialized = args[1]
      if (cache.inserted[serialized.name] === undefined) {
        inserted.push(serialized.name)
      }
      return prevInsert(...args)
    }
    const flush = () => {
      const prevInserted = inserted
      inserted = []
      return prevInserted
    }
    return { cache, flush }
  })

  useServerInsertedHTML(() => {
    const names = flush()
    if (names.length === 0) return null
    let styles = ''
    for (const name of names) {
      styles += cache.inserted[name]
    }
    return (
      <style
        data-emotion={`${cache.key} ${names.join(' ')}`}
        dangerouslySetInnerHTML={{ __html: styles }}
      />
    )
  })

  return <CacheProvider value={cache}>{children}</CacheProvider>
}
```

### Chakra Provider

```tsx
import {
  ChakraProvider as ChakraProviderComponent,
  createSystem,
} from '@chakra-ui/react'
import { designSystemStyles } from '@worldresources/wri-design-systems'
import EmotionProvider from './EmotionProvider'

const customStylesSystem = createSystem(designSystemStyles._config, {
  theme: {
    tokens: {
      colors: {
        neutral: {
          100: { value: '#FFFFFF' },
          200: { value: '#F6F6F6' },
          300: { value: '#E7E6E6' },
          400: { value: '#C9C9C9' },
          500: { value: '#B0B0B0' },
          600: { value: '#A1A1A1' },
          700: { value: '#5C5959' },
          800: { value: '#3D3B3B' },
          900: { value: '#1A1919' },
        },
        primary: {
          100: { value: '#FFFBF2' },
          200: { value: '#FCEFD3' },
          300: { value: '#FADFA7' },
          400: { value: '#F5BF4F' },
          500: { value: '#F0AB00' },
          600: { value: '#DE9E00' },
          700: { value: '#855B00' },
          800: { value: '#5F4205' },
          900: { value: '#332300' },
        },
        secondary: {
          100: { value: '#F2F6FF' },
          200: { value: '#D7E0F7' },
          300: { value: '#B2C3F0' },
          400: { value: '#4F6CBA' },
          500: { value: '#3855A3' },
          600: { value: '#0A4298' },
          700: { value: '#123369' },
          800: { value: '#162241' },
          900: { value: '#0B1121' },
        },
        success: {
          100: { value: '#EBF5F2' },
          200: { value: '#D3EED1' },
          300: { value: '#C2E5DC' },
          500: { value: '#009E77' },
          900: { value: '#00664D' },
        },
        warning: {
          100: { value: '#FBF7EA' },
          200: { value: '#E3CC8F' },
          300: { value: '#EEDDA5' },
          500: { value: '#A88100' },
          900: { value: '#715804' },
        },
        error: {
          100: { value: '#FFEFED' },
          200: { value: '#EDA1A9' },
          300: { value: '#F6C5C1' },
          500: { value: '#C11101' },
          900: { value: '#8D0D01' },
        },
        accessible: {
          'text-on-primary-mids': { value: '#332300' }, // primary 900
          'text-on-secondary-mids': { value: '#F2F6FF' }, // secondary 100
          'controls-on-neutral-lights': { value: '#855B00' }, // primary 700
          'controls-on-neutral-darks': { value: '#F5BF4F' }, // primary 400
        },
      },
      spacing: {
        // Available steps: 0, 50, 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1100, 1200, 1400, 1600, 2000, 2400, 2800
        400: { value: '1rem' },
      },
      radii: {
        // Available steps: 100, 200, 300, 400, 500, 600, 700, 800, 900
        500: { value: '0.5rem' },
      },
      borderWidths: {
        // Available steps: 100, 200, 300, 400
        100: { value: '0.0625rem' },
      },
      fontSizes: {
        // Available steps: 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1100
        500: { value: '1rem' },
      },
      lineHeights: {
        // Available steps: 300, 400, 500, 600, 700, 800, 900, 1000, 1100, 1200
        600: { value: '1.5rem' },
      },
    },
  },
})

const ChakraProvider = ({ children }: { children: React.ReactNode }) => (
  <EmotionProvider>
    <ChakraProviderComponent value={customStylesSystem}>
      {children}
    </ChakraProviderComponent>
  </EmotionProvider>
)

export default ChakraProvider
```

### Wrap ChakraProvider at the root of your app

```tsx
import React from 'react'
import ChakraProvider from './path/to/your/ChakraProvider'

function App() {
  return (
    <ChakraProvider>
      <TheRestOfYourApplication />
    </ChakraProvider>
  )
}
```

### Adding theme to your CSS variables

```css
--color-neutral-100: var(--chakra-colors-neutral-100);
--color-neutral-200: var(--chakra-colors-neutral-200);
--color-neutral-300: var(--chakra-colors-neutral-300);
--color-neutral-400: var(--chakra-colors-neutral-400);
--color-neutral-500: var(--chakra-colors-neutral-500);
--color-neutral-600: var(--chakra-colors-neutral-600);
--color-neutral-700: var(--chakra-colors-neutral-700);
--color-neutral-800: var(--chakra-colors-neutral-800);
--color-neutral-900: var(--chakra-colors-neutral-900);

--color-primary-100: var(--chakra-colors-primary-100);
--color-primary-200: var(--chakra-colors-primary-200);
--color-primary-300: var(--chakra-colors-primary-300);
--color-primary-400: var(--chakra-colors-primary-400);
--color-primary-500: var(--chakra-colors-primary-500);
--color-primary-600: var(--chakra-colors-primary-600);
--color-primary-700: var(--chakra-colors-primary-700);
--color-primary-800: var(--chakra-colors-primary-800);
--color-primary-900: var(--chakra-colors-primary-900);

--color-secondary-100: var(--chakra-colors-secondary-100);
--color-secondary-200: var(--chakra-colors-secondary-200);
--color-secondary-300: var(--chakra-colors-secondary-300);
--color-secondary-400: var(--chakra-colors-secondary-400);
--color-secondary-500: var(--chakra-colors-secondary-500);
--color-secondary-600: var(--chakra-colors-secondary-600);
--color-secondary-700: var(--chakra-colors-secondary-700);
--color-secondary-800: var(--chakra-colors-secondary-800);
--color-secondary-900: var(--chakra-colors-secondary-900);

--color-success-100: var(--chakra-colors-success-100);
--color-success-200: var(--chakra-colors-success-200);
--color-success-300: var(--chakra-colors-success-300);
--color-success-500: var(--chakra-colors-success-500);
--color-success-900: var(--chakra-colors-success-900);

--color-warning-100: var(--chakra-colors-warning-100);
--color-warning-200: var(--chakra-colors-warning-200);
--color-warning-300: var(--chakra-colors-warning-300);
--color-warning-500: var(--chakra-colors-warning-500);
--color-warning-900: var(--chakra-colors-warning-900);

--color-error-100: var(--chakra-colors-error-100);
--color-error-200: var(--chakra-colors-error-200);
--color-error-300: var(--chakra-colors-error-300);
--color-error-500: var(--chakra-colors-error-500);
--color-error-900: var(--chakra-colors-error-900);

--color-accessible-text-on-primary-mids: var(
  --chakra-colors-accessible-text-on-primary-mids
);
--color-accessible-text-on-secondary-mids: var(
  --chakra-colors-accessible-text-on-secondary-mids
);
--color-accessible-controls-on-neutral-lights: var(
  --chakra-colors-accessible-controls-on-neutral-lights
);
--color-accessible-controls-on-neutral-darks: var(
  --chakra-colors-accessible-controls-on-neutral-darks
);

/* Spacing */
--spacing-0: var(--chakra-spacing-0);
--spacing-50: var(--chakra-spacing-50);
--spacing-100: var(--chakra-spacing-100);
--spacing-200: var(--chakra-spacing-200);
--spacing-300: var(--chakra-spacing-300);
--spacing-400: var(--chakra-spacing-400);
--spacing-500: var(--chakra-spacing-500);
--spacing-600: var(--chakra-spacing-600);
--spacing-700: var(--chakra-spacing-700);
--spacing-800: var(--chakra-spacing-800);
--spacing-900: var(--chakra-spacing-900);
--spacing-1000: var(--chakra-spacing-1000);
--spacing-1100: var(--chakra-spacing-1100);
--spacing-1200: var(--chakra-spacing-1200);
--spacing-1400: var(--chakra-spacing-1400);
--spacing-1600: var(--chakra-spacing-1600);
--spacing-2000: var(--chakra-spacing-2000);
--spacing-2400: var(--chakra-spacing-2400);
--spacing-2800: var(--chakra-spacing-2800);

/* Radius */
--radius-100: var(--chakra-radii-100);
--radius-200: var(--chakra-radii-200);
--radius-300: var(--chakra-radii-300);
--radius-400: var(--chakra-radii-400);
--radius-500: var(--chakra-radii-500);
--radius-600: var(--chakra-radii-600);
--radius-700: var(--chakra-radii-700);
--radius-800: var(--chakra-radii-800);
--radius-900: var(--chakra-radii-900);

/* Border Widths */
--border-width-100: var(--chakra-border-widths-100);
--border-width-200: var(--chakra-border-widths-200);
--border-width-300: var(--chakra-border-widths-300);
--border-width-400: var(--chakra-border-widths-400);

/* Font Sizes */
--font-size-200: var(--chakra-font-sizes-200);
--font-size-300: var(--chakra-font-sizes-300);
--font-size-400: var(--chakra-font-sizes-400);
--font-size-500: var(--chakra-font-sizes-500);
--font-size-600: var(--chakra-font-sizes-600);
--font-size-700: var(--chakra-font-sizes-700);
--font-size-800: var(--chakra-font-sizes-800);
--font-size-900: var(--chakra-font-sizes-900);
--font-size-1000: var(--chakra-font-sizes-1000);
--font-size-1100: var(--chakra-font-sizes-1100);

/* Line Heights */
--line-height-300: var(--chakra-line-heights-300);
--line-height-400: var(--chakra-line-heights-400);
--line-height-500: var(--chakra-line-heights-500);
--line-height-600: var(--chakra-line-heights-600);
--line-height-700: var(--chakra-line-heights-700);
--line-height-800: var(--chakra-line-heights-800);
--line-height-900: var(--chakra-line-heights-900);
--line-height-1000: var(--chakra-line-heights-1000);
--line-height-1100: var(--chakra-line-heights-1100);
--line-height-1200: var(--chakra-line-heights-1200);
```

### Theme Token Functions

Use the **getThemed\*** functions to access your design system tokens.

```tsx
import {
  getThemedColor,
  getThemedSpacing,
  getThemedRadius,
  getThemedBorderWidth,
  getThemedFontSize,
  getThemedLineHeight,
} from '@worldresources/wri-design-systems'
```

```css
/* Colors */
border-color: ${getThemedColor('neutral', 400)};

/* Spacing */
margin-bottom: ${getThemedSpacing(200)};

/* Radius */
border-radius: ${getThemedRadius(500)};

/* Border Widths */
border-width: ${getThemedBorderWidth(100)};

/* Typography */
font-size: ${getThemedFontSize(500)};
line-height: ${getThemedLineHeight(600)};
```

---

## Components

### Containers

- [Panel](https://github.com/wri/wri-design-systems/tree/main/src/components/Containers/Panel)
- [Sheet](https://github.com/wri/wri-design-systems/tree/main/src/components/Containers/Sheet)

### Overlays

- [Modal](https://github.com/wri/wri-design-systems/tree/main/src/components/Overlays/Modal)
- [Dialog](https://github.com/wri/wri-design-systems/tree/main/src/components/Overlays/Dialog)
- [Menu](https://github.com/wri/wri-design-systems/tree/main/src/components/Overlays/Menu)
- [Tooltip](https://github.com/wri/wri-design-systems/tree/main/src/components/Overlays/Tooltip)
- [Map Pop Up](https://github.com/wri/wri-design-systems/tree/main/src/components/Overlays/MapPopUp)
- [Guided Tour](https://github.com/wri/wri-design-systems/tree/main/src/components/Overlays/MapPopUp/presets/GuidedTour)
- [Popover](https://github.com/wri/wri-design-systems/tree/main/src/components/Overlays/Popover)

### Data Display

- [Item Count](https://github.com/wri/wri-design-systems/tree/main/src/components/DataDisplay/ItemCount)
- [List](https://github.com/wri/wri-design-systems/tree/main/src/components/DataDisplay/List)
- [Table](https://github.com/wri/wri-design-systems/tree/main/src/components/DataDisplay/Table)
- [Extendable Card](https://github.com/wri/wri-design-systems/tree/main/src/components/DataDisplay/ExtendableCard)
- [Analysis Widget](https://github.com/wri/wri-design-systems/tree/main/src/components/DataDisplay/AnalysisWidget)
- [Blockquote](https://github.com/wri/wri-design-systems/tree/main/src/components/DataDisplay/Blockquote)
- [Data Visualization Card](https://github.com/wri/wri-design-systems/tree/main/src/components/DataDisplay/DataVisualizationCard)

### Forms

#### Actions

- [Button](https://github.com/wri/wri-design-systems/tree/main/src/components/Forms/Actions/Button)
- [Close Button](https://github.com/wri/wri-design-systems/tree/main/src/components/Forms/Actions/CloseButton)
- [Icon Button](https://github.com/wri/wri-design-systems/tree/main/src/components/Forms/Actions/IconButton)
- [Toolbar](https://github.com/wri/wri-design-systems/tree/main/src/components/Forms/Actions/Toolbar)
- [Multi Action Button](https://github.com/wri/wri-design-systems/tree/main/src/components/Forms/Actions/MultiActionButton)

#### Controls

- [Checkbox](https://github.com/wri/wri-design-systems/tree/main/src/components/Forms/Controls/Checkbox)
- [Checkbox Option Card](https://github.com/wri/wri-design-systems/tree/main/src/components/Forms/Controls/CheckboxOptionCard)
- [Option Card](https://github.com/wri/wri-design-systems/tree/main/src/components/Forms/Controls/OptionCard)
- [Radio Button](https://github.com/wri/wri-design-systems/tree/main/src/components/Forms/Controls/Radio)
- [Slider](https://github.com/wri/wri-design-systems/tree/main/src/components/Forms/Controls/Slider)
- [Gradient Slider](https://github.com/wri/wri-design-systems/tree/main/src/components/Forms/Controls/GradientSlider)
- [Switch](https://github.com/wri/wri-design-systems/tree/main/src/components/Forms/Controls/Switch)

#### Inputs

- [Checkbox List](https://github.com/wri/wri-design-systems/tree/main/src/components/Forms/Inputs/CheckboxList)
- [Combobox](https://github.com/wri/wri-design-systems/tree/main/src/components/Forms/Inputs/Combobox)
- [Date Picker](https://github.com/wri/wri-design-systems/tree/main/src/components/Forms/Inputs/DatePicker)
- [Input With Units](https://github.com/wri/wri-design-systems/tree/main/src/components/Forms/Inputs/InputWithUnits)
- [Password](https://github.com/wri/wri-design-systems/tree/main/src/components/Forms/Inputs/Password)
- [Radio List](https://github.com/wri/wri-design-systems/tree/main/src/components/Forms/Inputs/RadioList)
- [Select](https://github.com/wri/wri-design-systems/tree/main/src/components/Forms/Inputs/Select)
- [Slider Input](https://github.com/wri/wri-design-systems/tree/main/src/components/Forms/Inputs/SliderInput)
- [Text Area](https://github.com/wri/wri-design-systems/tree/main/src/components/Forms/Inputs/Textarea)
- [Text Input](https://github.com/wri/wri-design-systems/tree/main/src/components/Forms/Inputs/TextInput)
- [Rich Text Editor](https://github.com/wri/wri-design-systems/tree/main/src/components/Forms/Inputs/RichTextEditor)

#### Tags

- [Tag](https://github.com/wri/wri-design-systems/tree/main/src/components/Forms/Tag)

#### Form Container

- [Form Container](https://github.com/wri/wri-design-systems/tree/main/src/components/Forms/FormContainer)

### Geospatial

- [Base Map](https://github.com/wri/wri-design-systems/tree/main/src/components/Geospatial/BaseMap)
- [Map Marker](https://github.com/wri/wri-design-systems/tree/main/src/components/Geospatial/MapMarker)

#### Layers

- [Layer Group](https://github.com/wri/wri-design-systems/tree/main/src/components/Geospatial/Layers/LayerGroup)
- [Layer Item](https://github.com/wri/wri-design-systems/tree/main/src/components/Geospatial/Layers/LayerItem)
- [Layer Panel](https://github.com/wri/wri-design-systems/tree/main/src/components/Geospatial/Layers/LayerPanel)

#### Legends

- [Layer Parameters](https://github.com/wri/wri-design-systems/tree/main/src/components/Geospatial/Legends/LayerParameters)
- [Legend Item](https://github.com/wri/wri-design-systems/tree/main/src/components/Geospatial/Legends/LegendItem)
- [Legend Panel](https://github.com/wri/wri-design-systems/tree/main/src/components/Geospatial/Legends/LegendPanel)
- [Opacity Control](https://github.com/wri/wri-design-systems/tree/main/src/components/Geospatial/Legends/OpacityControl)
- [Qualitative Attribute](https://github.com/wri/wri-design-systems/tree/main/src/components/Geospatial/Legends/QualitativeAttribute)
- [Scale Bar](https://github.com/wri/wri-design-systems/tree/main/src/components/Geospatial/Legends/ScaleBar)

### Navigation

- [Breadcrumb](https://github.com/wri/wri-design-systems/tree/main/src/components/Navigation/Breadcrumb)
- [Footer](https://github.com/wri/wri-design-systems/tree/main/src/components/Navigation/Footer)
- [Mobile Tab Bar](https://github.com/wri/wri-design-systems/tree/main/src/components/Navigation/MobileTabBar)
- [Navbar](https://github.com/wri/wri-design-systems/tree/main/src/components/Navigation/Navbar)
- [Navigation Rail](https://github.com/wri/wri-design-systems/tree/main/src/components/Navigation/NavigationRail)
- [Pagination](https://github.com/wri/wri-design-systems/tree/main/src/components/Navigation/Pagination)
- [Search](https://github.com/wri/wri-design-systems/tree/main/src/components/Navigation/Search)
- [Tab Bar](https://github.com/wri/wri-design-systems/tree/main/src/components/Navigation/TabBar)
- [Mobile Search](https://github.com/wri/wri-design-systems/tree/main/src/components/Navigation/MobileSearch)

### Status

- [Alert Banner](https://github.com/wri/wri-design-systems/tree/main/src/components/Status/AlertBanner)
- [Avatar](https://github.com/wri/wri-design-systems/tree/main/src/components/Status/Avatar)
- [Badge](https://github.com/wri/wri-design-systems/tree/main/src/components/Status/Badge)
- [Inline Message](https://github.com/wri/wri-design-systems/tree/main/src/components/Status/InlineMessage)
- [Progress Bar](https://github.com/wri/wri-design-systems/tree/main/src/components/Status/ProgressBar)
- [Step Progress Indicator](https://github.com/wri/wri-design-systems/tree/main/src/components/Status/StepProgressIndicator)
- [Toast](https://github.com/wri/wri-design-systems/tree/main/src/components/Status/Toast)

---

## Templates

- [Next.js](https://github.com/wri/next-js-design-system-template)

---

## Migrations

Breaking changes are introduced only in `major` releases (see
[API Changes & Deprecation Policy](#api-changes--deprecation-policy)). Each
major release below summarizes the breaking changes and links to a migration
guide with before/after examples.

### Migrating to v3.0.0

The v3.0.0 release removes every deprecated API with no backward
compatibility. See the [v3.0.0 migration guide](./MIGRATION.md) for detailed
before/after examples.

Summary of removed APIs:

| Component         | Removed               | Replacement                                      |
| ----------------- | --------------------- | ------------------------------------------------ |
| MultiActionButton | `variant='negative'`  | other variants, or `Button` (keeps `negative`)   |
| Combobox          | `initialItems`        | `items`                                          |
| InlineMessage     | `onActionClick`       | `children` with a `<Button />`                   |
| InlineMessage     | `actionLabel`         | `children` with a `<Button />`                   |
| InlineMessage     | `actionButtonVariant` | `<Button variant={…} />` via `children`          |
| InlineMessage     | `isButtonRight`       | `isContentRight`                                 |
| InlineMessage     | `buttonLeftIcon`      | `<Button leftIcon={…} />` via `children`         |
| InlineMessage     | `buttonRightIcon`     | `<Button rightIcon={…} />` via `children`        |
| Toast             | `type: 'info'`        | `type: 'general'`                                |
| Toast             | `closableLabel`       | internal dismiss label (`labels` on `<Toast />`) |
| Toast             | `maxWidth`            | `width`                                          |
| Search            | `onQueryChange`       | `onChange`                                       |

---

## Building the lib

```
yarn lint:fix
```

```
yarn build
```

---

## Publish new version (manual)

```
npm login
```

```
npm publish
```

---

## PR Label Rules

We follow [Semantic Versioning](https://semver.org/) to manage releases and communicate changes to consumers.

Each contributor PR must have **exactly one versioning label**. The label determines the npm version bump when the PR is merged into `main`.

### How It Works

1. Open a PR and assign one versioning label.
2. The **PR Label Guard** workflow ensures exactly one versioning label is present.
3. When merged, the **Release & Publish** workflow creates an automated release PR with:
   - `auto-release`
   - The versioning label from the merged PR (`major`, `minor`, or `patch`).
4. Merging the release PR triggers tag creation, npm publishing, and GitHub release notes.
5. `no-bump` skips versioning and publishing.
6. PR checks (`test`, `lint`, `pr-label-check`) are skipped for `auto-release` PRs.

### Versioning Labels

| Label          | Description                                                                                                                  | Examples                                                                                                |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| `patch`        | Backward-compatible bug fixes, visual adjustments, and internal improvements that do not introduce new public functionality. | Fixing component styles, adjusting padding, correcting alignment, fixing existing behavior.             |
| `minor`        | Backward-compatible features, API additions, enhancements, and deprecations.                                                 | New components, optional props, styling variants, deprecated props with backward compatibility.         |
| `major`        | Backward-incompatible changes that require consumers to update their code or rely on a different documented contract.        | Removing props, incompatible type changes, removing deprecated APIs, incompatible behavior or defaults. |
| `no-bump`      | Changes that do not require publishing a new package version.                                                                | Documentation-only changes, CI configuration, non-distributed Storybook updates.                        |
| `auto-release` | Reserved for automatically generated release PRs.                                                                            | Do not apply manually.                                                                                  |

### API Changes & Deprecation Policy

**Prefer backward-compatible API evolution over immediate breaking changes.**

Changing or renaming a prop does not automatically require a `major` release. Whenever possible, introduce the replacement while keeping the existing API functional.

When replacing an existing public API:

1. Introduce the new API without removing the existing one.
2. Mark the old API as `@deprecated`, including guidance on its replacement.
3. Maintain backward compatibility and add appropriate tests.
4. Update documentation and Storybook examples to use the new API.
5. Document the deprecation in the release notes.
6. Remove the deprecated API only in a future `major` release.

Deprecated APIs should remain supported for at least two minor releases and until the next major version. This period may be extended depending on consumer adoption.

**Example:**

Renaming `isLoading` to `loading`:

- `minor`: Introduce `loading` while keeping `isLoading` functional and deprecated.
- `patch`: Fix issues in either prop while preserving compatibility.
- `major`: Remove `isLoading` after the deprecation period.

For the APIs removed in each major release, see the
[Migrations](#migrations) section above.

### Visual Changes

Visual changes do not automatically require a `major` release.

Changes to spacing, padding, colors, typography, borders, and alignment are generally considered `patch` releases when they improve consistency, fix visual issues, or align components with existing design specifications.

Use the following guidelines:

- **`patch`**: Visual fixes or adjustments that preserve the component's intended behavior and documented contract.
- **`minor`**: New backward-compatible styling options, variants, sizes, or customization capabilities.
- **`major`**: Changes that intentionally break documented visual contracts or require consumer migration.

Visual impact alone does not determine the version bump. Consider whether the change breaks documented behavior, guarantees, or existing consumer expectations.

For example, adjusting a button's padding is typically a `patch`, while removing a supported size variant or changing a guaranteed layout contract may require a `major`.

### General Guidelines

- Versioning is based on **consumer compatibility, not the size of the code change**.
- Public APIs include component props, exported functions, hooks, types, design tokens, and documented behavior.
- Prefer `minor` releases with deprecation over immediate breaking changes whenever backward compatibility can reasonably be maintained.
- Changes to default behavior should be evaluated for compatibility, even when TypeScript interfaces remain unchanged.
- When multiple changes are included in a release, the highest required version bump takes precedence: `major > minor > patch`.
- If the correct label is unclear, explain the expected consumer impact in the PR and request a review before merging.

The goal is to keep the Design System evolving without introducing unnecessary breaking changes while ensuring version numbers accurately communicate upgrade risk.

---

## PR Description With AI Skill

To get a solid PR description quickly, use the [`pr-description`](agents/skills/pr-description/SKILL.md) skill in your AI-enabled editor.

1. Ensure your branch is up to date and run:
   `git diff main...HEAD`
2. Ask the assistant to use `pr-description` and summarize the current PR changes. Or ask "create a PR description for my changes"
3. Paste the generated result into the PR description using this structure:
   `## What`, `## Why`, `## Changes`.
