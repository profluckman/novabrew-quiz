# NovaBrew Coffee Taste Profile Quiz — Requirements

## Overview
A web-based personality quiz that matches NovaBrew subscribers to a coffee personality and recommends specific NovaBrew coffees based on their results. The business goal is to make the subscription feel personal, memorable, and preference-aware from the first interaction.

The quiz should feel like a minimum viable trust experiment: lightweight enough to build quickly, but strong enough to show customers that NovaBrew listens, remembers, and can recommend coffee intentionally.

## Personality Types

### Bold Explorer
Loves intense, dark, adventurous, espresso-forward coffee. This customer wants depth, power, and a coffee that feels confident. They are comfortable with strong flavors and like a cup that makes the morning feel official.

### Smooth Operator
Prefers balanced, reliable, medium-roast coffees that are easy to enjoy every day. This customer appreciates quality and consistency without needing the most extreme or unusual option. They want a polished cup that fits naturally into daily life.

### Cozy Classic
Comforting, warm, familiar, and drawn to light-to-medium coffees with cozy notes. This customer wants coffee to feel like a ritual: soft, reassuring, and easy to love. They are the warm mug, blanket, and book personality.

### Wild Card
Experimental, funky, surprising, and adventurous in a different way from Bold Explorer. This customer loves unusual coffees, rare lots, bright fruit, floral notes, and the occasional weird-but-memorable cup. They want discovery and surprise.

## Coffee Pairings

### Bold Explorer
- **Midnight Summit** — Dark roast, smoky, bold. Indonesian origin.
- **Double Down** — Extra-bold espresso roast, thick crema, no apologies.
- **The Purist** — Single origin, clean and transparent, no frills. Kenyan AA.

### Smooth Operator
- **Sunrise Blend** — Medium roast, balanced, hints of caramel and chocolate. Colombian.
- **Sunday Paper** — Medium roast, hazelnut and vanilla, comfort in a cup. House blend.
- **Golden Hour** — Light-medium, honey processed, sweet and smooth. Costa Rican.

### Cozy Classic
- **Velvet Fog** — Medium-light, creamy mouthfeel, almond and cocoa notes. Brazilian.
- **Wildflower** — Light roast, floral and fruity, bright acidity. Ethiopian.

### Wild Card
- **Off the Map** — Experimental processing, funky fruit notes, surprises every time. Rotating micro-lot.
- **Campfire Stories** — Dark roast, s'mores vibes, marshmallow and graham. Flavored blend.

## Results Format
Use **Primary + Secondary** results.

Example: "You are a Bold Explorer with Wild Card tendencies."

- The primary personality drives the main result, description, and first recommendation.
- The secondary personality adds nuance and helps suggest future variety.
- Do not show percentage breakdowns; keep the result human and easy to understand.

## Quiz Questions
Each question has four answer options. Each option maps to one personality type. The mapping can be stored in the app logic but should not be visually emphasized to the user during the quiz.

### Question 1
**It is Saturday morning. What kind of coffee moment sounds most like you?**

- A) A strong cup before a long hike or big day outside — Bold Explorer
- B) A smooth, reliable cup while easing into your inbox — Smooth Operator
- C) A warm mug, a blanket, and a book you have been meaning to finish — Cozy Classic
- D) A surprise coffee you have never tried before, just to see what happens — Wild Card

### Question 2
**What flavor profile are you most drawn to?**

- A) Dark chocolate, smoke, spice, and intensity — Bold Explorer
- B) Caramel, cocoa, toasted nuts, and balance — Smooth Operator
- C) Vanilla, almond, honey, and soft sweetness — Cozy Classic
- D) Bright fruit, florals, funk, and unexpected notes — Wild Card

### Question 3
**Pick your ideal coffee shop order.**

- A) Double espresso, no hesitation — Bold Explorer
- B) A beautifully made drip coffee or cortado — Smooth Operator
- C) A vanilla latte or cozy seasonal special — Cozy Classic
- D) Whatever single-origin pour-over the barista is most excited about — Wild Card

### Question 4
**How adventurous do you want your subscription to feel?**

- A) Push me, but keep it bold and full-bodied — Bold Explorer
- B) Give me dependable quality with the occasional gentle surprise — Smooth Operator
- C) Keep it familiar, comforting, and easy to love — Cozy Classic
- D) Surprise me. I want the weird, rare, memorable stuff — Wild Card

### Question 5
**Your perfect coffee packaging note would say:**

- A) "This roast brings power, depth, and a little edge." — Bold Explorer
- B) "Balanced, smooth, and selected to fit your everyday rhythm." — Smooth Operator
- C) "Comforting, warm, and made for slow mornings." — Cozy Classic
- D) "Unexpected, expressive, and unlike last month's cup." — Wild Card

### Question 6
**How do you want NovaBrew to choose your next bag?**

- A) Match me with rich, intense coffees that can stand up to milk or espresso — Bold Explorer
- B) Send me crowd-pleasing coffees I can trust every month — Smooth Operator
- C) Keep me stocked with smooth, cozy coffees I will not have to think too hard about — Cozy Classic
- D) Use me as a test pilot for something unusual and exciting — Wild Card

## Quiz Logic
- Each answer maps to one personality type.
- Track a running tally across all six questions.
- At the end, the personality with the highest count is the primary result.
- The second-highest count becomes the secondary result.
- If there is a tie for primary, choose the personality from the most recent tied answer to make the result feel responsive.
- If there is a tie for secondary, choose the next most recent tied personality.
- Show the result as: "You are a [Primary] with [Secondary] tendencies."
- Include the primary personality description, secondary personality note, recommended coffees, and a short "why this fits you" explanation.

## Visual Style
Use a **Bold + Playful Mashup**.

The quiz should feel premium and confident but still friendly and colorful.

Design direction:
- Dark, premium background inspired by the bold preview.
- Gold and cream accents for specialty coffee warmth.
- Big confident typography.
- Friendly, colorful answer buttons inspired by the playful preview.
- Rounded, inviting interaction style.
- More "premium personality quiz" than "corporate form."
- Mobile-friendly and easy to tap on a phone.

## Extra Features

### Result Images
Include one image per personality result.

Image mood direction:
- **Bold Explorer:** dark espresso, intense roast, strong adventure energy.
- **Smooth Operator:** polished medium roast, balanced pour, calm confidence.
- **Cozy Classic:** warm mug, cozy morning scene, reading or soft light.
- **Wild Card:** colorful single-origin, experimental coffee vibe, playful energy.

For the first version, use polished placeholders or generated-style visual panels if final photo assets are not available.

### Answer Icons
Include icons next to answer options.

Icon direction:
- **Bold Explorer:** person hiking a mountain.
- **Smooth Operator:** person relaxed with legs kicked up on a desk.
- **Cozy Classic:** person reading a book.
- **Wild Card:** person dancing.

Icons should support quick scanning without making the quiz feel childish.

### Results Page
The results page should include:
- Primary + secondary personality headline.
- Personality description.
- Recommended coffees.
- Explanation of why the coffee matches the user.
- A clear call-to-action such as "Start with this coffee" or "Save my taste profile."
- A share-style button or prompt if easy to include.

## Technical Notes
- Build with Next.js and Tailwind CSS.
- Single-page app with smooth transitions between questions.
- Mobile-responsive design that works well on phones.
- Results page should feel shareable.
- Keep the first version front-end only; no database or account system required.
- Store quiz questions, answers, personality types, and coffee pairings in clear data structures so the quiz is easy to adjust later.
