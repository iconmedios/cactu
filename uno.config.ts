import { defineConfig, presetMini, transformerDirectives, presetWebFonts } from 'unocss'
import { presetDaisy } from '@ameinhardt/unocss-preset-daisy'

export default defineConfig({
  presets: [
    presetMini(),
    presetWebFonts(),
    presetDaisy({
      themes: [
        {
          onelife: {
            "primary": "#1d2640",
            "primary-content": "#ffffff",
            "secondary": "#169b8d",
            "secondary-content": "#ffffff",
            "accent": "#169b8d",
            "accent-content": "#ffffff",
            "neutral": "#1d1d1b",
            "base-100": "#e5e5e3",
            "--rounded-box": "0",
            "--rounded-btn": "0",
            "--rounded-badge": "0",
            "--tab-radius": "0",
          },
        } as any,
      ],
    }),
  ],
  theme: {
    colors: {
      "primary": {
        "DEFAULT": "#1d2640",
        "50": "#c3cce4",
        "100": "#96a5cf",
        "200": "#687ebb",
        "300": "#465c9b",
        "400": "#32416d",
        "500": "#1d2640"
      },
      "accent": {
        "DEFAULT": "#169b8d",
        "500": "#22e0cc",
        "700": "#169b8d"
      }
    },
    spacing: {
      "sm": "1rem",
      "md": "2rem",
      "lg": "4rem",
      "xl": "6rem",
    }
  },
  shortcuts: [
    {
      container: 'mx-auto px-6 sm:px-8 lg:px-16 max-w-[1340px]',
    },
  ],
  preflights: [
    {
      getCSS: () => `
        a {
          color: inherit;
          text-decoration: none;
          transition: color 0.1s ease;
        }
        a:hover {
          color: #169b8d;
        }
        /* Fix for DaisyUI Modal in some environments */
        .modal-box {
          max-width: 90vw;
        }
      `,
    }
  ],
  transformers: [transformerDirectives()],
})