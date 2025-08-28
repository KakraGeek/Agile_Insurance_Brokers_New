# /brand — Branding Assets (Generic)

Place your project-agnostic branding assets here so Cursor's agent can theme the UI consistently.

## Expected Files
- `logo.png` — transparent where possible; square or horizontal ok.
- `colour_palette.png` — swatches with HEX labels (agent will read labels).
- *(Optional)* `brand.config.json` — explicit tokens (colors, radius, shadows, typography).

## Optional Conventions
- If `brand.config.json` exists, the agent must prioritize it over image-derived colors.
- If only `colour_palette.png` is present, the agent should extract dominant HEX values from the labels.

## Token Targets (what the agent should generate or update)
- **CSS variables**: `--bg`, `--fg`, `--muted`, `--primary`, `--secondary`, `--accent`, `--destructive`, `--ring`.
- **Tailwind theme**: map above vars to Tailwind via `:root` and `@layer base`.
- **shadcn/ui**: run `npx shadcn@latest init` (if not present) and set the theme using the CSS variables.
- **Favicon/App icons**: derive from `logo.png` (optional).

## Banner Image Guidance (optional)
For hero/parallax banners, prefer:
- Format: `.webp`
- Dimensions: `2400 x 1100`
- Avoid text baked into images; apply overlays via CSS only.