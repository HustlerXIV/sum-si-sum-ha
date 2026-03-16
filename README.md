# Sum-Si-Sum-Ha — Next.js App Spec

## Product direction

A bilingual Thai/English web app for random drawing and playful group activities with a polished, modern UI and rich motion.

Core tone:

- Fun
- Clean
- Premium
- Party-friendly
- Mobile-first

Suggested brand line:

- TH: แอปสุ่มสุดสนุก ใช้ง่าย สวย และลื่น
- EN: A beautiful random picker for fun, events, and parties

---

## Supported languages

- Thai (default if target audience is mostly Thai)
- English

Suggested language switch:

- Top-right navbar toggle: TH | EN
- Persist selected locale in localStorage / cookie

---

## Main pages

### 1) Home page

Purpose:

- Introduce the app
- Let users quickly choose a random tool
- Show visual entry points to each feature

Sections:

1. Hero section
   - Animated gradient background
   - Big headline
   - CTA buttons
   - Floating cards / particles / subtle wheel illustration

2. Feature cards
   - Wheel Picker
   - Number Draw
   - Drinking Wheel

3. How it works
4. Language highlight
5. Footer

Suggested hero copy:

- TH: สุ่มง่าย สวย สนุก ครบในแอปเดียว
- EN: Spin, draw, and randomize beautifully in one app

---

### 2) Wheel Picker page

Route:

- `/wheel`

Purpose:

- Random wheel for names or items

Features:

- Add names/items manually
- Paste multiple lines
- Random segment colors
- Spin animation
- Result modal
- Remove winner after spin toggle
- Reset list
- Save preset list
- Optional sound effect toggle
- History of winners

UI layout:

- Left: input panel / presets / controls
- Right: big animated wheel
- Bottom: history chips

Controls:

- Add item
- Import multiline list
- Remove duplicates
- Spin button
- Remove selected winner after spin
- Reset wheel
- Shuffle colors

Animation ideas:

- Wheel easing spin with dramatic deceleration
- Pointer bounce on each segment pass
- Glow when winning item lands
- Winner modal with confetti burst

---

### 3) Number Draw page

Route:

- `/number`

Purpose:

- Random number generator for gift exchange / lucky draw

Features:

- Set min/max number
- Set quantity to draw
- No repeat mode
- Show history
- Reset
- Reveal animation
- Great for New Year gift draw

Recommended sub-modes:

- Single draw
- Multiple winners
- Secret gift mode

UI layout:

- Config card
- Large animated result display
- History panel
- Optional particle burst on result

Visual mood:

- Festive
- Clean glassmorphism card
- Big typography

Suggested use cases:

- TH: จับฉลากของขวัญปีใหม่
- EN: New Year gift exchange draw

---

### 4) Drinking Direction Wheel page

Route:

- `/drink-wheel`

Purpose:

- Spin a direction wheel to choose who drinks based on direction

Important framing:

- Keep it playful and party-themed without encouraging unsafe behavior.
- Position as a party game UI.

Features:

- Wheel with directions
  - Left
  - Right
  - Opposite
  - Nearest person
  - Person in front
  - Custom directions

- Custom player positions / seats optional in future
- Spin result with animation
- Fun visual effects
- Party theme mode

Example labels:

- TH: ซ้าย, ขวา, ตรงข้าม, คนที่ใกล้ที่สุด, คนด้านหน้า
- EN: Left, Right, Opposite, Closest, Front

UI style:

- Dark neon mode option
- Playful glow ring around wheel
- Strong motion and particle effects

---

## Navigation

Top navbar:

- Logo: Sum-Si-Sum-Ha
- Home
- Wheel Picker
- Number Draw
- Party Wheel
- Language toggle
- Theme toggle

Mobile:

- Bottom nav or slide drawer

---

## Design system

### Visual style

Blend of:

- Modern startup UI
- Soft gradients
- Glassmorphism cards
- Rounded 2xl corners
- Subtle depth and shadow
- Lottie/motion accents

### Color directions

Option A — playful pastel:

- Primary: #7C3AED
- Secondary: #EC4899
- Accent: #06B6D4
- Success: #22C55E
- Surface: #FFFFFF
- Background: #F8FAFC

Option B — vibrant party:

- Primary: #6D28D9
- Secondary: #F43F5E
- Accent: #F59E0B
- Accent 2: #14B8A6
- Background: #0F172A
- Surface: #111827

### Typography

For bilingual TH/EN:

- Headings: Kanit or Prompt
- Body: Inter + Kanit fallback

### UI components

- Gradient buttons
- Floating glass cards
- Animated chips
- Result modal
- Toast notifications
- Smooth tab switch
- Segmented language switch

---

## Motion design

Use Framer Motion for:

- Page transitions
- Hero entrance animations
- Card hover lift
- Result reveal scale/fade
- Wheel area pulse and glow
- Winner modal pop animation

Extra animation ideas:

- Confetti on result
- Sparkles around winning card
- Rotating aura behind wheel
- Animated gradient backgrounds

Recommended motion rules:

- Fast hover: 150–200ms
- Result reveal: 400–700ms
- Wheel spin: 3–6 seconds depending on drama level
- Respect reduced motion setting

---

## Bilingual content structure

Use dictionary-based i18n.

Example structure:

```ts
export const dict = {
  th: {
    nav: {
      home: "หน้าแรก",
      wheel: "สุ่มวงล้อ",
      number: "สุ่มตัวเลข",
      drinkWheel: "วงล้อปาร์ตี้",
    },
    home: {
      title: "สุ่มง่าย สวย สนุก ครบในแอปเดียว",
      subtitle: "ใช้สำหรับจับฉลาก รายชื่อ ของขวัญ และปาร์ตี้",
    },
  },
  en: {
    nav: {
      home: "Home",
      wheel: "Wheel Picker",
      number: "Number Draw",
      drinkWheel: "Party Wheel",
    },
    home: {
      title: "Spin, draw, and randomize beautifully in one app",
      subtitle: "Perfect for names, gifts, raffles, and party games",
    },
  },
};
```

---

## Suggested Next.js structure

```bash
app/
  [locale]/
    layout.tsx
    page.tsx
    wheel/page.tsx
    number/page.tsx
    drink-wheel/page.tsx
components/
  layout/
    Navbar.tsx
    Footer.tsx
    LocaleSwitcher.tsx
    ThemeToggle.tsx
  home/
    HeroSection.tsx
    FeatureGrid.tsx
  wheel/
    WheelCanvas.tsx
    WheelControls.tsx
    WinnerModal.tsx
  number/
    NumberDrawPanel.tsx
    NumberResultCard.tsx
  drink-wheel/
    DrinkWheel.tsx
    DrinkRulesCard.tsx
  ui/
    GlassCard.tsx
    GradientButton.tsx
    AnimatedTitle.tsx
    SectionHeading.tsx
lib/
  i18n/
    dict.ts
    getDictionary.ts
  utils/
    random.ts
    colors.ts
    storage.ts
  constants/
    presets.ts
types/
  common.ts
  wheel.ts
  number.ts
```

---

## Suggested tech stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Framer Motion
- next-themes
- lucide-react
- optional: react-confetti
- optional: sonner for toast

For wheel rendering:

- Option 1: custom canvas/SVG wheel
- Option 2: `react-custom-roulette`

Recommendation:

- Start with `react-custom-roulette` for speed
- Later replace with a fully custom SVG wheel for premium look

---

## MVP priority

### Phase 1

- Home page
- Wheel Picker
- Number Draw
- TH/EN switch
- Beautiful animation base
- Responsive design

### Phase 2

- Drinking Direction Wheel
- Preset save in localStorage
- Sound effects
- Confetti
- Dark mode

### Phase 3

- Shareable links
- User accounts
- Saved rooms / events
- Team collaboration
- Analytics

---

## UX notes

- Make the result always the visual center
- Keep inputs simple and low-friction
- Support quick paste from LINE / Excel / note apps
- Large tap targets on mobile
- Strong contrast for bilingual readability

---

## Naming ideas for the pages

TH:

- หน้าแรก
- สุ่มวงล้อ
- สุ่มตัวเลข
- วงล้อปาร์ตี้

EN:

- Home
- Wheel Picker
- Number Draw
- Party Wheel

---

## Recommendation

Best first version:

1. Build a premium home page
2. Finish Wheel Picker first
3. Add Number Draw second
4. Add Party Wheel third
5. Keep bilingual support from day one

This will give the app a strong visual identity and a real product feel from the start.
