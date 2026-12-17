import type { StorybookConfig } from '@storybook/react-webpack5'

// Specified via a variable so TS does not resolve it statically: the
// package only ships ESM types, incompatible with this repo's
// moduleResolution setting, while the runtime still imports it as ESM.
const TAILWIND_POSTCSS_MODULE = '@tailwindcss/postcss'

const config: StorybookConfig = {
  stories: ['../src/**/*.mdx', '../src/**/*.stories.@(js|jsx|mjs|ts|tsx)'],
  addons: [
    '@storybook/addon-webpack5-compiler-swc',
    '@storybook/addon-onboarding',
    '@storybook/addon-essentials',
    '@storybook/addon-a11y',
    '@chromatic-com/storybook',
    '@storybook/addon-interactions',
  ],
  framework: {
    name: '@storybook/react-webpack5',
    options: {},
  },
  swc: (options: Record<string, any>) => ({
    ...options,
    jsc: {
      ...options.jsc,
      transform: {
        ...options.jsc?.transform,
        react: {
          ...options.jsc?.transform?.react,
          // Compile JSX with the automatic runtime (like tsconfig `jsx: react-jsx`),
          // so components that don't `import React` don't throw "React is not defined".
          runtime: 'automatic',
        },
      },
    },
  }),
  webpackFinal: async (config) => {
    // @tailwindcss/postcss is ESM-only, so load it with a dynamic import
    // (the plugin is the default export of the package).
    const tailwindcssPlugin = (await import(TAILWIND_POSTCSS_MODULE)).default
    // Storybook's implicit CSS rule has no postcss-loader, so Tailwind v4
    // utilities (`.storybook/globals.css`) would never be generated. Inject
    // postcss-loader with the @tailwindcss/postcss plugin into that rule.
    const rules = (config.module?.rules ?? []) as Array<Record<string, any>>
    const cssRule = rules.find(
      (rule) =>
        rule &&
        rule.test instanceof RegExp &&
        rule.test.source === '\\.css$' &&
        Array.isArray(rule.use),
    )

    if (!cssRule) {
      throw new Error(
        'Could not find the implicit CSS rule to inject Tailwind into.',
      )
    }

    cssRule.use = [
      ...cssRule.use,
      {
        loader: 'postcss-loader',
        options: {
          sourceMap: true,
          postcssOptions: {
            plugins: [tailwindcssPlugin],
          },
        },
      },
    ]

    return config
  },
  staticDirs: [{ from: '../public', to: '/' }],
  refs: {
    '@chakra-ui/react': {
      disable: true,
    },
  },
}

export default config
