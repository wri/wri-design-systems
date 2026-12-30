# Data Visualization Card

[Storybook Ref](https://wri.github.io/wri-design-systems/?path=/docs/data-display-cards-data-visualization-card--docs)

[DataVisualizationCardDemo](https://github.com/wri/wri-design-systems/blob/main/src/components/DataDisplay/DataVisualizationCard/DataVisualizationCardDemo.tsx)

## Import

```tsx
import { DataVisualizationCard } from '@worldresources/wri-design-systems'
```

## Usage

```tsx
<DataVisualizationCard
  header={<h3>Card title</h3>}
  content={<div>Visualization content</div>}
  footer={<div>Card footer</div>}
/>
```

## Props

| Prop         | Type              | Default | Description                                                      |
| ------------ | ----------------- | ------- | ---------------------------------------------------------------- |
| `content`    | `React.ReactNode` | —       | Main card body content                                           |
| `footer`     | `React.ReactNode` | —       | Optional footer content rendered below the card body             |
| `header`     | `React.ReactNode` | —       | Optional header content rendered above the card body             |
| `noXPadding` | `boolean`         | `false` | Removes the 1rem left/right content padding. Defaults to `false` |

## Horizontal content padding

Remove horizontal padding from the content wrapper:

```tsx
<DataVisualizationCard
  header={<h3>Card title</h3>}
  content={<div>Full-width visualization content</div>}
  noXPadding
/>
```
