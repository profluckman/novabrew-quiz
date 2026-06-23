"use client";

import { useMemo, useState } from "react";

type PersonalityKey = "bold" | "smooth" | "cozy" | "wild";

type Coffee = {
  name: string;
  description: string;
};

type Personality = {
  key: PersonalityKey;
  name: string;
  shortName: string;
  icon: string;
  imageClass: string;
  description: string;
  secondaryNote: string;
  why: string;
  coffees: Coffee[];
};

type Answer = {
  text: string;
  personality: PersonalityKey;
};

type Question = {
  prompt: string;
  answers: Answer[];
};

const personalities: Record<PersonalityKey, Personality> = {
  bold: {
    key: "bold",
    name: "Bold Explorer",
    shortName: "Bold",
    icon: "△",
    imageClass: "visual-bold",
    description:
      "You like coffee with presence: deep roasts, espresso energy, and a cup that makes the morning feel official. You are drawn to intensity, confidence, and a little edge.",
    secondaryNote:
      "Your secondary profile adds range to your bold instincts, helping NovaBrew choose when to keep things powerful and when to stretch your palate.",
    why:
      "Your answers point toward rich flavor, confidence, and coffees that can stand up to milk, espresso, or a big day ahead.",
    coffees: [
      { name: "Midnight Summit", description: "Dark roast, smoky, bold. Indonesian origin." },
      { name: "Double Down", description: "Extra-bold espresso roast, thick crema, no apologies." },
      { name: "The Purist", description: "Single origin, clean and transparent, no frills. Kenyan AA." },
    ],
  },
  smooth: {
    key: "smooth",
    name: "Smooth Operator",
    shortName: "Smooth",
    icon: "◒",
    imageClass: "visual-smooth",
    description:
      "You appreciate balance, polish, and dependable quality. Your ideal coffee is easy to enjoy every day, but still thoughtful enough to feel selected with care.",
    secondaryNote:
      "Your secondary profile gives NovaBrew a hint about where to add variety without disrupting the steady rhythm you like.",
    why:
      "Your answers favor calm confidence, familiar quality, and coffees that feel smooth from first sip to last.",
    coffees: [
      { name: "Sunrise Blend", description: "Medium roast, balanced, hints of caramel and chocolate. Colombian." },
      { name: "Sunday Paper", description: "Medium roast, hazelnut and vanilla, comfort in a cup. House blend." },
      { name: "Golden Hour", description: "Light-medium, honey processed, sweet and smooth. Costa Rican." },
    ],
  },
  cozy: {
    key: "cozy",
    name: "Cozy Classic",
    shortName: "Cozy",
    icon: "▱",
    imageClass: "visual-cozy",
    description:
      "You want coffee to feel like a ritual: warm, soft, familiar, and easy to love. Your taste leans comforting without being boring.",
    secondaryNote:
      "Your secondary profile helps NovaBrew decide when to keep things familiar and when to add a gentle surprise.",
    why:
      "Your answers point toward warmth, softness, and a coffee experience that feels like a slow morning done right.",
    coffees: [
      { name: "Velvet Fog", description: "Medium-light, creamy mouthfeel, almond and cocoa notes. Brazilian." },
      { name: "Wildflower", description: "Light roast, floral and fruity, bright acidity. Ethiopian." },
    ],
  },
  wild: {
    key: "wild",
    name: "Wild Card",
    shortName: "Wild",
    icon: "✦",
    imageClass: "visual-wild",
    description:
      "You are here for discovery. Funky processing, bright fruit, rare lots, and a little beautiful unpredictability are exactly your kind of thing.",
    secondaryNote:
      "Your secondary profile gives NovaBrew guardrails so your surprises stay exciting instead of random.",
    why:
      "Your answers favor curiosity, novelty, and coffees with a story you will want to tell someone about.",
    coffees: [
      { name: "Off the Map", description: "Experimental processing, funky fruit notes, surprises every time. Rotating micro-lot." },
      { name: "Campfire Stories", description: "Dark roast, s'mores vibes, marshmallow and graham. Flavored blend." },
    ],
  },
};

const answerIcons: Record<PersonalityKey, string> = {
  bold: "⛰",
  smooth: "▰",
  cozy: "▤",
  wild: "✺",
};

const questions: Question[] = [
  {
    prompt: "It is Saturday morning. What kind of coffee moment sounds most like you?",
    answers: [
      { text: "A strong cup before a long hike or big day outside", personality: "bold" },
      { text: "A smooth, reliable cup while easing into your inbox", personality: "smooth" },
      { text: "A warm mug, a blanket, and a book you have been meaning to finish", personality: "cozy" },
      { text: "A surprise coffee you have never tried before, just to see what happens", personality: "wild" },
    ],
  },
  {
    prompt: "What flavor profile are you most drawn to?",
    answers: [
      { text: "Dark chocolate, smoke, spice, and intensity", personality: "bold" },
      { text: "Caramel, cocoa, toasted nuts, and balance", personality: "smooth" },
      { text: "Vanilla, almond, honey, and soft sweetness", personality: "cozy" },
      { text: "Bright fruit, florals, funk, and unexpected notes", personality: "wild" },
    ],
  },
  {
    prompt: "Pick your ideal coffee shop order.",
    answers: [
      { text: "Double espresso, no hesitation", personality: "bold" },
      { text: "A beautifully made drip coffee or cortado", personality: "smooth" },
      { text: "A vanilla latte or cozy seasonal special", personality: "cozy" },
      { text: "Whatever single-origin pour-over the barista is most excited about", personality: "wild" },
    ],
  },
  {
    prompt: "How adventurous do you want your subscription to feel?",
    answers: [
      { text: "Push me, but keep it bold and full-bodied", personality: "bold" },
      { text: "Give me dependable quality with the occasional gentle surprise", personality: "smooth" },
      { text: "Keep it familiar, comforting, and easy to love", personality: "cozy" },
      { text: "Surprise me. I want the weird, rare, memorable stuff", personality: "wild" },
    ],
  },
  {
    prompt: "Your perfect coffee packaging note would say:",
    answers: [
      { text: "This roast brings power, depth, and a little edge.", personality: "bold" },
      { text: "Balanced, smooth, and selected to fit your everyday rhythm.", personality: "smooth" },
      { text: "Comforting, warm, and made for slow mornings.", personality: "cozy" },
      { text: "Unexpected, expressive, and unlike last month's cup.", personality: "wild" },
    ],
  },
  {
    prompt: "How do you want NovaBrew to choose your next bag?",
    answers: [
      { text: "Match me with rich, intense coffees that can stand up to milk or espresso", personality: "bold" },
      { text: "Send me crowd-pleasing coffees I can trust every month", personality: "smooth" },
      { text: "Keep me stocked with smooth, cozy coffees I will not have to think too hard about", personality: "cozy" },
      { text: "Use me as a test pilot for something unusual and exciting", personality: "wild" },
    ],
  },
];

function getResults(answers: PersonalityKey[]) {
  const scores: Record<PersonalityKey, number> = { bold: 0, smooth: 0, cozy: 0, wild: 0 };
  answers.forEach((answer) => {
    scores[answer] += 1;
  });

  const orderedKeys = (Object.keys(scores) as PersonalityKey[]).sort((a, b) => {
    if (scores[b] !== scores[a]) return scores[b] - scores[a];
    return answers.lastIndexOf(b) - answers.lastIndexOf(a);
  });

  return {
    primary: personalities[orderedKeys[0]],
    secondary: personalities[orderedKeys[1]],
  };
}

export default function Home() {
  const [started, setStarted] = useState(false);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<PersonalityKey[]>([]);

  const complete = answers.length === questions.length;
  const progress = complete ? 100 : (currentQuestion / questions.length) * 100;
  const result = useMemo(() => (complete ? getResults(answers) : null), [answers, complete]);

  function chooseAnswer(personality: PersonalityKey) {
    const nextAnswers = [...answers, personality];
    setAnswers(nextAnswers);
    if (nextAnswers.length < questions.length) {
      setCurrentQuestion(nextAnswers.length);
    }
  }

  function resetQuiz() {
    setStarted(false);
    setCurrentQuestion(0);
    setAnswers([]);
  }

  const question = questions[currentQuestion];

  return (
    <main className="min-h-screen overflow-hidden bg-[#2a1b13] text-[#fff7e8]">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,190,88,0.16),transparent_32%),radial-gradient(circle_at_80%_0%,rgba(105,207,150,0.10),transparent_28%),linear-gradient(140deg,#2a1b13_0%,#3a261b_52%,#241811_100%)]" />
      <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-5 py-6 sm:px-8 lg:px-10">
        <nav className="flex items-center justify-between border-b border-white/10 pb-5">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#e0b964]">NovaBrew</p>
            <p className="mt-1 text-sm text-[#cdbb9f]">Coffee Taste Profile Quiz</p>
          </div>
          <div className="rounded-full border border-[#e0b964]/40 px-4 py-2 text-sm font-semibold text-[#f8e2aa]">
            Your perfect cup, delivered
          </div>
        </nav>

        {!started && !complete ? (
          <section className="grid flex-1 items-center gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-16">
            <div>
              <p className="mb-5 inline-flex rounded-full border border-[#e0b964]/40 bg-[#e0b964]/10 px-4 py-2 text-sm font-bold text-[#f8d98d]">
                Find the coffee that feels picked for you
              </p>
              <h1 className="max-w-3xl text-5xl font-black leading-[0.96] tracking-normal text-[#fffaf0] sm:text-6xl lg:text-7xl">
                Meet your coffee personality, then taste the match.
              </h1>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-[#d8c8ad] sm:text-xl">
                Answer six quick questions and NovaBrew will match you to a primary profile, a secondary tendency, and the coffees most likely to earn a permanent spot in your morning.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={() => setStarted(true)}
                  className="rounded-full border-2 border-[#2b2018] bg-[#ffcb66] px-7 py-4 text-base font-black text-[#23160f] shadow-[6px_6px_0_#000] transition hover:-translate-y-1 hover:shadow-[8px_8px_0_#000]"
                >
                  Start the quiz
                </button>
                <div className="rounded-full border border-white/15 px-7 py-4 text-center text-base font-semibold text-[#f3dfb8]">
                  6 questions · 2 minutes
                </div>
              </div>
            </div>

            <div className="rounded-[8px] border border-[#e0b964]/30 bg-[#221812]/90 p-5 shadow-2xl shadow-black/30">
              <div className="result-visual visual-wild h-72 rounded-[8px] border border-white/10" />
              <div className="mt-5 grid grid-cols-2 gap-3">
                {Object.values(personalities).map((personality) => (
                  <div key={personality.key} className="rounded-[8px] border border-white/10 bg-white/[0.06] p-4">
                    <p className="text-2xl">{personality.icon}</p>
                    <p className="mt-2 font-bold text-[#fff7e8]">{personality.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {started && !complete ? (
          <section className="mx-auto flex w-full max-w-4xl flex-1 flex-col justify-center py-10">
            <div className="mb-7 flex items-center justify-between gap-4 text-sm font-bold text-[#d9c397]">
              <span>Question {currentQuestion + 1} of {questions.length}</span>
              <span>{Math.round(((currentQuestion + 1) / questions.length) * 100)}% complete</span>
            </div>
            <div className="mb-8 h-3 overflow-hidden rounded-full border border-[#30231a] bg-[#3a2a20]">
              <div
                className="h-full rounded-full bg-[#ffcb66] transition-all duration-500"
                style={{ width: `${Math.max(progress, 8)}%` }}
              />
            </div>
            <div className="rounded-[8px] border border-[#e0b964]/30 bg-[#211711]/90 p-6 shadow-2xl shadow-black/30 sm:p-9">
              <p className="mb-4 text-sm font-black uppercase tracking-[0.2em] text-[#e0b964]">Taste signal</p>
              <h2 className="text-3xl font-black leading-tight tracking-normal text-[#fffaf0] sm:text-5xl">
                {question.prompt}
              </h2>
              <div className="mt-8 grid gap-4">
                {question.answers.map((answer) => (
                  <button
                    key={answer.text}
                    onClick={() => chooseAnswer(answer.personality)}
                    className="group grid min-h-20 grid-cols-[52px_1fr] items-center gap-4 rounded-[8px] border-2 border-[#2b2018] bg-[#fff2cf] p-4 text-left text-[#2a1a10] shadow-[5px_5px_0_#000] transition hover:-translate-y-1 hover:bg-[#ffd77e] hover:shadow-[8px_8px_0_#000] sm:p-5"
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#2b2018] bg-[#8be0a4] text-xl font-black transition group-hover:scale-110">
                      {answerIcons[answer.personality]}
                    </span>
                    <span className="text-base font-black leading-snug sm:text-lg">{answer.text}</span>
                  </button>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {complete && result ? (
          <>
          <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden="true">
            {Array.from({ length: 34 }).map((_, index) => (
              <span
                key={index}
                className="confetti-piece"
                style={{
                  left: `${(index * 29) % 100}%`,
                  animationDelay: `${(index % 9) * 0.12}s`,
                  backgroundColor: ["#ffcb66", "#8be0a4", "#f06f6f", "#f8e2aa", "#d58cff"][index % 5],
                }}
              />
            ))}
          </div>
          <section className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center py-10">
            <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
              <div className="rounded-[8px] border border-[#e0b964]/30 bg-[#211711]/90 p-5 shadow-2xl shadow-black/30">
                <div className={`result-visual ${result.primary.imageClass} h-80 rounded-[8px] border border-white/10`} />
                <div className="mt-5 rounded-[8px] border border-white/10 bg-white/[0.06] p-5">
                  <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#e0b964]">Recommended first shipment</p>
                  <h3 className="mt-3 text-2xl font-black text-[#fffaf0]">{result.primary.coffees[0].name}</h3>
                  <p className="mt-2 leading-7 text-[#d8c8ad]">{result.primary.coffees[0].description}</p>
                </div>
              </div>

              <div className="rounded-[8px] border border-[#e0b964]/30 bg-[#211711]/90 p-6 shadow-2xl shadow-black/30 sm:p-9">
                <p className="mb-4 inline-flex rounded-full border border-[#e0b964]/40 bg-[#e0b964]/10 px-4 py-2 text-sm font-black uppercase tracking-[0.16em] text-[#f8d98d]">
                  Your coffee personality
                </p>
                <h2 className="text-4xl font-black leading-none tracking-normal text-[#fffaf0] sm:text-6xl">
                  You are a {result.primary.name} with {result.secondary.name} tendencies.
                </h2>
                <p className="mt-6 text-lg leading-8 text-[#dccbad]">{result.primary.description}</p>
                <p className="mt-4 text-base leading-7 text-[#cbb894]">{result.secondary.secondaryNote}</p>

                <div className="mt-7 rounded-[8px] border-2 border-[#2b2018] bg-[#fff2cf] p-5 text-[#2a1a10] shadow-[6px_6px_0_#000]">
                  <p className="text-sm font-black uppercase tracking-[0.14em] text-[#6f4b16]">Why this fits you</p>
                  <p className="mt-2 text-lg font-bold leading-7">{result.primary.why}</p>
                </div>

                <div className="mt-7 grid gap-4 lg:grid-cols-[0.8fr_1fr]">
                  <aside className="rounded-[8px] border-2 border-[#2b2018] bg-[#8be0a4] p-4 text-[#1f2a18] shadow-[5px_5px_0_#000]">
                    <p className="text-sm font-black uppercase tracking-[0.14em]">Profile-fit options</p>
                    <p className="mt-3 text-base font-bold leading-7">
                      These coffees are not random picks. They are the best starting options for your {result.primary.name} profile, with room to explore your {result.secondary.name} side over time.
                    </p>
                    <p className="mt-3 text-sm font-semibold leading-6">
                      Rate each bag after it arrives and NovaBrew can keep refining your next match.
                    </p>
                  </aside>
                  <div className="grid gap-3">
                    {result.primary.coffees.map((coffee) => (
                      <div key={coffee.name} className="rounded-[8px] border border-white/10 bg-white/[0.06] p-4">
                        <p className="font-black text-[#fff7e8]">{coffee.name}</p>
                        <p className="mt-2 text-sm leading-6 text-[#cdbb9f]">{coffee.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <button className="rounded-full border-2 border-[#2b2018] bg-[#ffcb66] px-6 py-4 font-black text-[#23160f] shadow-[5px_5px_0_#000] transition hover:-translate-y-1">
                    Start with this coffee
                  </button>
                  <button
                    onClick={() => navigator.clipboard?.writeText(`I am a ${result.primary.name} with ${result.secondary.name} tendencies from NovaBrew.`)}
                    className="rounded-full border border-white/20 px-6 py-4 font-bold text-[#fff7e8] transition hover:bg-white/10"
                  >
                    Share my result
                  </button>
                  <button
                    onClick={resetQuiz}
                    className="rounded-full border border-white/20 px-6 py-4 font-bold text-[#fff7e8] transition hover:bg-white/10"
                  >
                    Retake quiz
                  </button>
                </div>
              </div>
            </div>
          </section>
          </>
        ) : null}
      </div>
    </main>
  );
}
