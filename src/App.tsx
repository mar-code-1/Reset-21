import { motion } from 'motion/react';
import { CheckCircle2, ArrowRight, X, Check, Star, ShieldCheck } from 'lucide-react';

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode, delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

function Hero() {
  return (
    <section className="pt-32 pb-20 px-6 md:px-12 max-w-5xl mx-auto text-center">
      <FadeIn>
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-zinc-100 text-sm font-medium text-zinc-600 mb-8">
          <span className="w-2 h-2 rounded-full bg-zinc-900"></span>
          The 21-Day Execution System
        </div>
        <h1 className="text-5xl md:text-7xl font-semibold tracking-tight text-zinc-900 mb-6 leading-tight">
          Stop feeling lost.<br className="hidden md:block" /> Know exactly what to do every day.
        </h1>
        <p className="text-lg md:text-xl text-zinc-500 mb-10 max-w-2xl mx-auto leading-relaxed">
          A simple 21-day system that organizes your life, clears your mind, and helps you take action daily.
        </p>
        <div className="flex flex-col items-center gap-4">
          <button className="bg-zinc-900 text-white px-8 py-4 rounded-full font-medium text-lg hover:bg-zinc-800 transition-all active:scale-95 flex items-center gap-2">
            Start Reset 21 <ArrowRight className="w-5 h-5" />
          </button>
          <p className="text-sm text-zinc-400 flex items-center gap-2">
            <ShieldCheck className="w-4 h-4" /> No complex systems. No overwhelm. Just execution.
          </p>
        </div>
      </FadeIn>
      
      <FadeIn delay={0.2}>
        <div className="mt-20 relative mx-auto max-w-4xl">
          <div className="aspect-[16/9] bg-white rounded-2xl shadow-2xl border border-zinc-100 overflow-hidden flex flex-col">
            <div className="h-12 border-b border-zinc-100 flex items-center px-4 gap-2 bg-zinc-50/50">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-zinc-200"></div>
                <div className="w-3 h-3 rounded-full bg-zinc-200"></div>
                <div className="w-3 h-3 rounded-full bg-zinc-200"></div>
              </div>
            </div>
            <div className="flex-1 p-8 flex gap-8 bg-[#FAFAFA]">
              <div className="w-1/3 flex flex-col gap-4">
                <div className="h-8 w-32 bg-zinc-200 rounded-md"></div>
                <div className="h-4 w-full bg-zinc-100 rounded-md"></div>
                <div className="h-4 w-5/6 bg-zinc-100 rounded-md"></div>
                <div className="h-4 w-4/6 bg-zinc-100 rounded-md"></div>
              </div>
              <div className="flex-1 bg-white rounded-xl border border-zinc-100 shadow-sm p-6 flex flex-col gap-4">
                <div className="h-6 w-48 bg-zinc-900 rounded-md mb-4"></div>
                {[1,2,3].map(i => (
                  <div key={i} className="flex items-center gap-4 p-4 rounded-lg border border-zinc-100">
                    <div className="w-5 h-5 rounded-full border-2 border-zinc-200"></div>
                    <div className="h-4 w-full bg-zinc-100 rounded-md"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}

function Problem() {
  return (
    <section className="py-24 bg-zinc-900 text-white px-6">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-semibold mb-12 text-center">
            You don't need more information.<br/>You need execution.
          </h2>
          <div className="space-y-6">
            {[
              "You start things but don't finish them.",
              "You don't know what to prioritize.",
              "You feel busy but not productive.",
              "You get distracted easily (phone, overthinking).",
              "You feel mentally cluttered and overwhelmed."
            ].map((text, i) => (
              <div key={i} className="flex items-start gap-4 bg-zinc-800/50 p-6 rounded-2xl">
                <div className="mt-1 bg-red-500/20 text-red-400 p-1 rounded-full">
                  <X className="w-4 h-4" />
                </div>
                <p className="text-lg text-zinc-300">{text}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Reframe() {
  return (
    <section className="py-24 px-6 max-w-4xl mx-auto text-center">
      <FadeIn>
        <h2 className="text-3xl md:text-5xl font-semibold mb-8 tracking-tight">The problem isn't laziness.</h2>
        <p className="text-xl text-zinc-500 leading-relaxed mb-8">
          It's a lack of structure. Most productivity tools fail because they are too complex or generic. They give you a blank slate and expect you to build the system yourself.
        </p>
        <p className="text-xl font-medium text-zinc-900">
          That leads to decision fatigue. And decision fatigue leads to doing nothing.
        </p>
      </FadeIn>
    </section>
  );
}

function Solution() {
  return (
    <section className="py-24 bg-zinc-50 px-6 border-y border-zinc-100">
      <div className="max-w-4xl mx-auto text-center">
        <FadeIn>
          <div className="inline-block mb-6">
            <span className="bg-zinc-900 text-white text-sm font-medium px-3 py-1 rounded-full">The Solution</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-semibold mb-8 tracking-tight">Enter Reset 21.</h2>
          <p className="text-xl text-zinc-500 mb-12 max-w-2xl mx-auto">
            A guided execution system designed to remove decision fatigue and help you act daily.
          </p>
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
            <div className="bg-white p-8 rounded-2xl border border-zinc-100 shadow-sm">
              <div className="text-zinc-400 line-through mb-2">You plan</div>
              <div className="text-2xl font-semibold text-zinc-900">You follow</div>
            </div>
            <div className="bg-white p-8 rounded-2xl border border-zinc-100 shadow-sm">
              <div className="text-zinc-400 line-through mb-2">You guess</div>
              <div className="text-2xl font-semibold text-zinc-900">You execute</div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    { title: "Define your focus", desc: "A simple input exercise to clear the noise and find what matters." },
    { title: "Get a clear daily plan", desc: "3 priorities max. No endless lists. Just what moves the needle." },
    { title: "Follow guided structure", desc: "Use our time blocks and focus system to actually do the work." },
    { title: "Track & adjust", desc: "A simple daily reflection to build the habit and stay on course." }
  ];

  return (
    <section className="py-24 px-6 max-w-5xl mx-auto">
      <FadeIn>
        <h2 className="text-3xl md:text-4xl font-semibold mb-16 text-center">How it works</h2>
        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, i) => (
            <div key={i} className="relative">
              <div className="text-6xl font-bold text-zinc-100 mb-4">0{i+1}</div>
              <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
              <p className="text-zinc-500">{step.desc}</p>
            </div>
          ))}
        </div>
      </FadeIn>
    </section>
  );
}

function WhatYouGet() {
  return (
    <section className="py-24 bg-zinc-900 text-white px-6">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
        <FadeIn>
          <h2 className="text-3xl md:text-4xl font-semibold mb-8">Everything you need to execute. Nothing you don't.</h2>
          <ul className="space-y-4">
            {[
              "21-day guided system",
              "Daily structure templates",
              "Focus method (anti-procrastination)",
              "Simple planning framework",
              "Daily check-in system",
              "Optional audio guidance"
            ].map((item, i) => (
              <li key={i} className="flex items-center gap-3 text-lg text-zinc-300">
                <CheckCircle2 className="w-5 h-5 text-zinc-500" />
                {item}
              </li>
            ))}
          </ul>
        </FadeIn>
        <FadeIn delay={0.2}>
          <div className="bg-zinc-800 rounded-3xl p-8 md:p-12">
            <h3 className="text-2xl font-semibold mb-8">What happens when you have structure?</h3>
            <div className="space-y-6">
              {[
                "Wake up knowing exactly what to do.",
                "Stop procrastinating and start finishing.",
                "Feel mentally clear and in control.",
                "Build consistency without stress."
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="mt-1 bg-white/10 p-1 rounded-full shrink-0">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                  <p className="text-zinc-300 text-lg">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Differentiation() {
  return (
    <section className="py-24 px-6 max-w-4xl mx-auto text-center">
      <FadeIn>
        <h2 className="text-3xl md:text-4xl font-semibold mb-16">Why this actually works.</h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-red-50/50 border border-red-100 p-8 rounded-3xl text-left">
            <h3 className="text-xl font-semibold text-red-900 mb-6">What it's NOT:</h3>
            <ul className="space-y-4">
              {["Long, boring video courses", "Complicated apps with learning curves", "Generic 'just do it' advice"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-red-800/70">
                  <X className="w-5 h-5 shrink-0" /> {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-emerald-50/50 border border-emerald-100 p-8 rounded-3xl text-left">
            <h3 className="text-xl font-semibold text-emerald-900 mb-6">What it IS:</h3>
            <ul className="space-y-4">
              {["Simple and straightforward", "Fully guided day-by-day", "Action-focused", "Designed for real life"].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-emerald-800/80">
                  <Check className="w-5 h-5 shrink-0" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}

function SocialProof() {
  const reviews = [
    { quote: "I finally stopped overthinking and just started doing.", author: "Sarah M.", role: "Freelancer" },
    { quote: "The 3-priority limit changed how I work. I actually finish my tasks now.", author: "James T.", role: "Student" },
    { quote: "It feels like someone is holding my hand and telling me what to do next. Exactly what I needed.", author: "Elena R.", role: "Designer" }
  ];

  return (
    <section className="py-24 bg-zinc-50 px-6 border-y border-zinc-100">
      <div className="max-w-5xl mx-auto">
        <FadeIn>
          <div className="grid md:grid-cols-3 gap-8">
            {reviews.map((review, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl border border-zinc-100 shadow-sm">
                <div className="flex gap-1 mb-6">
                  {[1,2,3,4,5].map(star => <Star key={star} className="w-4 h-4 fill-zinc-900 text-zinc-900" />)}
                </div>
                <p className="text-lg text-zinc-700 mb-6">"{review.quote}"</p>
                <div>
                  <div className="font-medium text-zinc-900">{review.author}</div>
                  <div className="text-sm text-zinc-500">{review.role}</div>
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section className="py-24 px-6 max-w-3xl mx-auto text-center">
      <FadeIn>
        <h2 className="text-4xl md:text-5xl font-semibold mb-6">Start your reset today.</h2>
        <p className="text-xl text-zinc-500 mb-12">Get instant access to the complete 21-day system.</p>
        
        <div className="bg-white border-2 border-zinc-900 rounded-3xl p-8 md:p-12 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-zinc-900 text-white text-xs font-bold px-4 py-1 rounded-bl-xl uppercase tracking-wider">
            One-time payment
          </div>
          <div className="text-left mb-8">
            <h3 className="text-2xl font-semibold mb-2">Reset 21 System</h3>
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold tracking-tight">$19</span>
              <span className="text-zinc-500">USD</span>
            </div>
          </div>
          
          <button className="w-full bg-zinc-900 text-white py-4 rounded-xl font-medium text-lg hover:bg-zinc-800 transition-all active:scale-95 mb-6">
            Start Reset 21 Now
          </button>
          
          <div className="flex items-center justify-center gap-2 text-sm text-zinc-500">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>7-day money-back guarantee. If you don't feel more organized, get a refund.</span>
          </div>
        </div>
      </FadeIn>
    </section>
  );
}

function FAQ() {
  const faqs = [
    { q: "I've tried other systems. Why is this different?", a: "This isn't a blank canvas or a complex app. It's a guided path. You don't have to invent the structure; you just follow the steps." },
    { q: "I'm not a disciplined person.", a: "Discipline is a byproduct of structure. We provide the structure so you don't have to rely on willpower or motivation." },
    { q: "I don't have time for another course.", a: "It's not a course. It takes 5 minutes a day to plan using our templates, and it saves you hours of procrastination." }
  ];

  return (
    <section className="py-24 bg-zinc-50 px-6 border-t border-zinc-100">
      <div className="max-w-3xl mx-auto">
        <FadeIn>
          <h2 className="text-3xl font-semibold mb-12 text-center">Common questions</h2>
          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white p-6 rounded-2xl border border-zinc-100">
                <h3 className="text-lg font-semibold text-zinc-900 mb-2">{faq.q}</h3>
                <p className="text-zinc-600">{faq.a}</p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section className="py-32 px-6 bg-zinc-900 text-white text-center">
      <FadeIn>
        <h2 className="text-4xl md:text-6xl font-semibold mb-8 tracking-tight max-w-3xl mx-auto">
          Your life doesn't need more ideas.<br/>It needs structure.
        </h2>
        <button className="bg-white text-zinc-900 px-8 py-4 rounded-full font-medium text-lg hover:bg-zinc-100 transition-all active:scale-95">
          Start Reset 21
        </button>
      </FadeIn>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-8 text-center text-zinc-500 text-sm border-t border-zinc-800 bg-zinc-900">
      <p>© {new Date().getFullYear()} Reset 21. All rights reserved.</p>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white text-zinc-900 font-sans selection:bg-zinc-200">
      <Hero />
      <Problem />
      <Reframe />
      <Solution />
      <HowItWorks />
      <WhatYouGet />
      <Differentiation />
      <SocialProof />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </div>
  );
}
