# Devtool Noir — Mobile & Native

Apply the same language on native apps while respecting each platform's conventions. Tokens stay identical; only implementation and a few patterns change.

## Universal mobile rules

- Dark theme default, follow system appearance if the app supports light.
- Canvas `#000` (OLED friendly) or `#0a0a0a`; lists/cards on `surface-2`; grouped sections on `surface-1`.
- Touch targets ≥ 44pt (iOS) / 48dp (Android). Primary button full-width at bottom of forms/sheets, height 48–52, radius full or 12.
- Display type scaled: screen titles 28–34, section titles 20–22, body 16–17, captions 13.
- Mono for IDs, logs, tokens, metrics. Status badges same recipe as web.
- No hover states — use pressed states (opacity 0.7 or surface step) and haptics for confirmations.
- Reduced motion → no ambient effects.

## React Native / Expo

- Put tokens in a `theme.ts` object (`colors`, `radius`, `space`, `font`) and consume via `StyleSheet` or NativeWind classes mapped to the same names.
- Borders: `borderWidth: StyleSheet.hairlineWidth`, `borderColor: 'rgba(255,255,255,0.10)'`.
- Fonts via `expo-font` (display + sans + mono). Use `Pressable` with pressed style; `expo-haptics` on success.
- Sheets: `@gorhom/bottom-sheet` or native modal presentation; background `surface-3`, top radius 20, grabber 36×4 `border-strong`.

## Flutter

- Define a `ThemeData` with `ColorScheme.dark(surface: surface2, onSurface: text, primary: textStrong, onPrimary: canvas, secondary: accent, outline: border)`, `scaffoldBackgroundColor: canvas`.
- Register tokens as a `ThemeExtension<DevtoolNoirTokens>` (surfaces 1–4, text-muted/subtle, status colours, radius).
- Cards: `Container` with `BoxDecoration(color: surface2, borderRadius: 20, border: Border.all(color: border, width: 1))` — no `elevation`.
- Text: `TextTheme` with display/headline/title/body/label mapped to the scale; `GoogleFonts` for the three families.

## SwiftUI (iOS)

- Colors in an Asset Catalog or a `Color` extension (`.canvas`, `.surface2`, `.textMuted`…); support light/dark variants.
- Respect HIG: large navigation titles in display font are allowed (`.toolbarTitleDisplayMode(.large)` with custom font sparingly), standard tab bar, sheets with `.presentationDetents`.
- Cards: `RoundedRectangle(cornerRadius: 20, style: .continuous).fill(.surface2).overlay(RoundedRectangle(...).stroke(.border, lineWidth: 1))`.
- Use SF Symbols (outline, `.regular` weight) instead of a web icon set; mono via `.monospaced()` design.
- Dynamic Type must work: use `relativeTo:` custom fonts.

## Jetpack Compose (Android)

- `darkColorScheme(background = canvas, surface = surface2, surfaceVariant = surface3, onSurface = text, onSurfaceVariant = textMuted, primary = textStrong, onPrimary = canvas, tertiary = accent, outline = border, outlineVariant = borderSubtle)`.
- Keep Material 3 components and behaviours (ripple, edge-to-edge, predictive back) but restyle: `CardDefaults.outlinedCardColors`, `BorderStroke(1.dp, border)`, tonal elevation 0.
- Shapes: `Shapes(small = 10.dp, medium = 14.dp, large = 20.dp, extraLarge = 28.dp)`.
- Material Symbols Outlined for icons.

## Mobile patterns

- **Onboarding**: one screen per idea, display headline + muted line + a product mockup (terminal, status card); progress as small dots; primary CTA bottom.
- **Home/dashboard**: header with title + avatar, summary row of mono metrics, list of rows with status badges and relative time.
- **Detail**: large title, mono ID with copy action, key/value section on `surface-2`, activity timeline with status icons on a 1px vertical line.
