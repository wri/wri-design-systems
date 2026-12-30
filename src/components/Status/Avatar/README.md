# Avatar

[Storybook Ref](https://wri.github.io/wri-design-systems/?path=/docs/status-avatar--docs)

[AvatarDemo](https://github.com/wri/wri-design-systems/blob/main/src/components/Status/Avatar/AvatarDemo.tsx)

A graphical element for showing a user's image or initials where one has not
been uploaded. The Avatar itself is not interactive: wrap it in a Button or
Link (with a tooltip for hover context) to make it interactive, applying the
relevant interaction states and accessibility behaviour through that component.
To attach a notification to an Avatar, use the separate `NotificationIndicator`
component.

## Import

```tsx
import { Avatar } from '@worldresources/wri-design-systems'
```

## Usage

```tsx
<Avatar name='John Doe' src='https://example.com/image.jpg' />
```

## Props

| Prop                    | Type                    | Default     | Description                                                                                   |
| ----------------------- | ----------------------- | ----------- | --------------------------------------------------------------------------------------------- |
| `ariaLabel`             | `string`                | —           | Accessible name for the avatar; defaults to the name                                          |
| `customBackgroundColor` | `string`                | `''`        | Custom background color of the avatar circle; defaults to `''`                                |
| `labels`                | `Partial<AvatarLabels>` | —           | Override internal UI labels for internationalization support                                  |
| `name`                  | `string`                | —           | Name used for the initials fallback and the default aria-label                                |
| `size`                  | `'small' \| 'default'`  | `'default'` | Avatar size preset (`small` 32px or `default` 44px); defaults to `'default'`                  |
| `src`                   | `string`                | —           | Image source of the avatar                                                                    |
| `badgeSize`             | `BadgeSize`             | `'large'`   | @deprecated Use the `NotificationIndicator` component to attach a badge to the Avatar instead |
| `customSize`            | `SizeValue`             | —           | @deprecated Favour the predefined sizes from the designs instead of arbitrary custom sizing   |
| `notificationCount`     | `number`                | —           | @deprecated Use the `NotificationIndicator` component to attach a badge to the Avatar instead |

### Supporting types

```ts
type AvatarLabels = {
  unreadMessagesLabel: (count: number) => string
}

type BadgeSize = 'small' | 'large'

type SizeValue = number | string
```

## Sizes

The Avatar has two predefined sizes: `default` (44px) and `small` (32px).

```tsx
<Avatar name='Jane Doe' src='https://example.com/image.jpg' size='small' />
<Avatar name='Jane Doe' size='default' />
```

## Initials fallback

When no image is provided, the initials derived from `name` are displayed.

```tsx
<Avatar name='Fenny Delphine' />
<Avatar name='Fenny Delphine' size='small' />
```

## Custom background

Use `customBackgroundColor` to override the default background color.

```tsx
<Avatar name='Fenny Delphine' customBackgroundColor='#D6EAF8' />
```

## Interactive avatar (recommended)

```tsx
<Button
  variant='secondary'
  onClick={openAccountMenu}
  aria-label='Open account menu'
>
  <Avatar name='Jane Doe' src='https://example.com/image.jpg' />
</Button>
```

## With a notification indicator

```tsx
<NotificationIndicator
  count={3}
  variant='number'
  size='small'
  cornerRadius='full'
>
  <Avatar name='Jane Doe' src='https://example.com/image.jpg' />
</NotificationIndicator>
```
