import type { Metadata } from "next";
import JourneyArt from "@/components/home/JourneyArt";
import { Eyebrow, Heading, Prose, SplitPanel } from "@/components/ui";
import TalkBlocks from "@/components/TalkBlocks";

export const metadata: Metadata = {
  title: "The Programme",
  description:
    "A six-week immersive one-to-one coaching programme for women leaders: six one-hour sessions, a reflective journal and practical tools.",
};

const THEMES = [
  { title: "Clarity", text: "Recognising her strengths, understanding her priorities and identifying what she wants to achieve." },
  { title: "Awareness", text: "Noticing the beliefs, habits and reactions that influence her choices and behaviour." },
  { title: "Change", text: "Questioning assumptions and exploring different ways of thinking and responding." },
  { title: "Action", text: "Taking practical steps towards her personal and professional goals." },
  { title: "Momentum", text: "Learning from experience, navigating setbacks and building habits that support progress." },
  { title: "Celebration", text: "Recognising progress, acknowledging what she’s learned and planning what comes next." },
];

const TAKEAWAYS = [
  { title: "You know where you’re going", text: "Not a vague ambition. A real direction, with the clarity to back it." },
  { title: "You understand yourself better", text: "The patterns, the doubts, the moments that trip you up — and what to do with them." },
  { title: "You can handle the hard stuff", text: "Difficult conversations. Tough decisions. Rooms where you have to hold your ground." },
  { title: "You have a plan", text: "Concrete next step. Not a motivational poster — something you can actually use." },
  { title: "You keep the tools", text: "Your guided journal, delivered to your door. And the resources to keep going after we finish." },
];

const CHANGES = [
  { title: "Speak with authority in senior meetings", text: "Not performing confidence. Actually having it — and knowing your voice belongs in the room." },
  { title: "Lead the people who used to be your peers", text: "One of the hardest transitions in leadership. We work through it directly." },
  { title: "Make decisions without spiralling", text: "Trust your judgement. Act on it. Stop replaying it at midnight." },
  { title: "Handle difficult conversations without avoiding them", text: "Say the hard thing. Hold the boundary. Keep the relationship." },
  { title: "Own your leadership identity", text: "Not a version of someone else’s. Yours — clear, grounded, and yours to build on." },
];

const TOOLKIT = [
  ["Emotional intelligence", "Recognising emotions and understanding how they influence communication and decisions."],
  ["Physiology and stress", "Understanding how the body responds to pressure and exploring ways to manage those responses."],
  ["Neuroplasticity and habits", "Discovering how repeated behaviours become familiar and what helps us develop new ones."],
  ["Empathy and self-compassion", "Understanding other perspectives and learning to respond to mistakes without unnecessary self-criticism."],
  ["Goal-setting", "Turning intentions into practical steps and developing habits that support progress."],
];

const ELEMENTS: { name: string; sub: string; body: React.ReactNode }[] = [
  {
    name: "One-to-One Coaching",
    sub: "Development That Starts With Her",
    body: (
      <>
        <p>Six private conversations dedicated to her personal and professional growth.</p>
        <p>
          Each session gives her the opportunity to explore challenges, consider different perspectives and work
          towards goals that matter to her.
        </p>
        <p>
          Because the coaching is personal, it can address the situations she&rsquo;s dealing with right now, rather
          than following a standard set of leadership lessons.
        </p>
      </>
    ),
  },
  {
    name: "The Reflective Journal",
    sub: "Discovering What Experience Can Teach Us",
    body: (
      <>
        <p className="font-serif text-[1.25rem] leading-[1.45] text-page italic">
          Think about a meeting where you wished you&rsquo;d spoken up. A conversation you kept replaying afterwards.
          Or a decision that turned out better than you expected.
        </p>
        <p>These everyday moments can teach us a great deal, but we don&rsquo;t always stop to examine them.</p>
        <p>
          The Reflective Journal is a physical journal filled with guided questions and exercises that help women look
          more closely at their experiences.
        </p>
        <p>
          It encourages them to recognise patterns in their thinking, question assumptions, understand their reactions
          and notice changes they might otherwise overlook.
        </p>
        <p>
          Reflection makes coaching more valuable because the learning doesn&rsquo;t stay in the session. Women begin
          connecting what they discover about themselves with what happens in their working lives.
        </p>
        <p>
          And as they develop the habit of reflection, they become better equipped to learn from future experiences
          independently.
        </p>
      </>
    ),
  },
  {
    name: "The Momentum Toolkit",
    sub: "Understanding How Change Happens",
    body: (
      <>
        <p className="font-serif text-[1.25rem] leading-[1.45] text-page italic">
          Why does pressure sometimes make it difficult to think clearly? Why do we react in ways we later question?
          And why can changing a familiar habit be so difficult?
        </p>
        <p>The Momentum Toolkit introduces women to the science and psychology behind these everyday experiences.</p>
        <p>Through educational videos, practical exercises and resources, participants explore:</p>
        <ul className="space-y-3 border-l border-gold/50 pl-5">
          {TOOLKIT.map(([k, v]) => (
            <li key={k}>
              <span className="font-semibold text-page">{k}:</span> {v}
            </li>
          ))}
        </ul>
        <p>
          Participants choose the resources most relevant to their needs. They can explore them between coaching
          sessions and return to them whenever they need to.
        </p>
      </>
    ),
  },
];

/*
 * Pagina "The Programme", nell'ordine indicato da Liz (email del 18 ottobre):
 * 1. Explore the Programme + Every woman's journey is different · 2. Who Is the Programme For?
 * 3. What Women Take Away · 4. Three Elements (fondo nero) · 5. How It All Comes Together
 * 6. Your Six Weeks of One-to-One Coaching · 7. Beyond the Six Weeks · 8. invito finale (persone e aziende)
 */
export default function ProgrammePage() {
  return (
    <>
      {/* 1. Explore the Programme */}
      <section className="mx-auto max-w-5xl px-6 pt-20 pb-10 text-center lg:pt-28">
        <Eyebrow tone="gold">Explore the Programme</Eyebrow>
        <h1 className="mt-6 font-serif text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1.1] font-normal tracking-[-0.01em] text-balance">
          A six-week immersive one-to-one coaching programme <em className="text-label">for women leaders.</em>
        </h1>
        <p className="mx-auto mt-6 max-w-[50ch] font-serif text-[clamp(1.25rem,1.8vw,1.5rem)] leading-[1.4] text-muted italic">
          Personal sessions, a guided journal and practical tools, so you know where you&rsquo;re going and how to get
          there.
        </p>
        {/* Il lato pratico, ben visibile in alto */}
        <p className="mx-auto mt-8 inline-flex items-center gap-3 border-y border-gold/60 px-2 py-3 text-[1rem] font-medium text-fg">
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
          Six one-hour sessions, with a reflective journal delivered to you.
          <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
        </p>
      </section>
      <JourneyArt caption={null} />

      {/* 1b. Every woman’s journey is different (con il journal) */}
      <SplitPanel
        reverse
        media={
          <img
            src="/images/coaching-journal.png"
            alt="The Reflective Journal"
            width={720}
            height={1079}
            className="mx-auto w-full max-w-[300px] drop-shadow-[0_30px_40px_rgba(28,23,24,0.18)]"
          />
        }
      >
        <Heading>
          Every woman&rsquo;s journey is different. <em className="text-label">Her programme should be too.</em>
        </Heading>
        <Prose className="mt-8">
          <p>
            You&rsquo;re not here because something is wrong with you. You&rsquo;re here because something has shifted
            &mdash; a new role, a bigger remit, a moment where you caught yourself thinking: can I actually do this?
          </p>
          <p className="text-fg">
            This is six weeks, built entirely around you. What you&rsquo;re stepping into, what&rsquo;s holding you back,
            and what you need to feel ready.
          </p>
        </Prose>
      </SplitPanel>

      {/* 2. Who Is the Programme For? */}
      <section className="bg-alt text-alt-fg">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 lg:grid-cols-12 lg:gap-8 lg:px-10 lg:py-28">
          <div className="lg:col-span-5">
            <Heading>Who Is the Programme For?</Heading>
            <p className="mt-8 font-serif text-[1.45rem] leading-[1.4]">
              Women who have just stepped into leadership &mdash; or are about to. Women who know they&rsquo;re capable
              but want to feel it, not just know it.
            </p>
          </div>
          <Prose className="max-w-[36rem] lg:col-span-6 lg:col-start-7 lg:pt-6">
            <p>
              If you&rsquo;ve recently been promoted, taken on a bigger team, or found yourself in rooms where you&rsquo;re
              suddenly the one expected to lead &mdash; this is for you. You might be questioning your decisions more than
              you used to. Second-guessing how you come across. Wondering if everyone else feels more certain than you do.
            </p>
            <p className="text-fg">
              For organisations investing in their women stepping into leadership &mdash; this is where that investment
              lands.
            </p>
          </Prose>
        </div>
      </section>

      {/* 3. What Women Take Away */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <Heading center>What you leave with</Heading>
        <p className="mx-auto mt-8 max-w-[52ch] text-center text-[1.1rem] leading-[1.75] text-muted">
          Six weeks from now, something will be different.
        </p>
        <ul className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {TAKEAWAYS.map((t) => (
            <li key={t.title} className="border-t border-gold pt-6">
              <svg viewBox="0 0 24 24" className="h-6 w-6 text-label" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M7.5 12.5l3 3 6-6.5" />
              </svg>
              <h3 className="mt-4 font-serif text-[1.45rem] leading-[1.2]">{t.title}</h3>
              <p className="mt-3 text-[1rem] leading-[1.65] text-muted">{t.text}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* 3b. What changes (nuova sezione, testo di Liz del 2 dicembre) */}
      <section className="bg-alt text-alt-fg">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <Heading center>What changes</Heading>
          <p className="mx-auto mt-8 max-w-[56ch] text-center text-[1.1rem] leading-[1.75] text-alt-muted">
            This is what women tell us shifts. Not in theory &mdash; in the room, in the meeting, in the moment it
            matters.
          </p>
          <ul className="mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
            {CHANGES.map((c) => (
              <li key={c.title} className="border-t border-gold pt-6">
                <svg viewBox="0 0 24 24" className="h-6 w-6 text-label" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M8 12h8M13 8.5l3.5 3.5-3.5 3.5" />
                </svg>
                <h3 className="mt-4 font-serif text-[1.45rem] leading-[1.2]">{c.title}</h3>
                <p className="mt-3 text-[1rem] leading-[1.65] text-alt-muted">{c.text}</p>
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-16 max-w-[60ch] text-center font-serif text-[1.3rem] leading-[1.45] italic">
            For organisations: these are the behaviours that change how a woman shows up for her team, her
            stakeholders, and the work.
          </p>
        </div>
      </section>

      {/* 4. Three Elements That Make the Experience */}
      <section className="bg-fg text-page">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <div className="text-center">
            <h2 className="font-serif text-[clamp(2.1rem,3.6vw,3.2rem)] leading-[1.08] font-normal text-balance">
              Three Elements That Make the Experience
            </h2>
            <span aria-hidden="true" className="mx-auto mt-6 block h-px w-16 bg-gold" />
          </div>
          <div className="mt-16 grid gap-x-12 gap-y-16 lg:grid-cols-3">
            {ELEMENTS.map((e, i) => (
              <article key={e.name} className="border-t border-gold/50 pt-8">
                <span className="font-serif text-[2.8rem] leading-none text-gold lining-nums">0{i + 1}</span>
                <h3 className="mt-4 font-serif text-[1.9rem] leading-tight">{e.name}</h3>
                <p className="mt-2 text-[0.78rem] font-semibold tracking-[0.18em] text-gold uppercase">{e.sub}</p>
                <div className="mt-6 space-y-4 text-[1rem] leading-[1.7] text-page/75">{e.body}</div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. How It All Comes Together — TODO: nuova foto in arrivo da Liz */}
      <SplitPanel
        media={
          <img
            src="/images/women-together.jpg"
            alt="Women standing together with their hands joined"
            width={1920}
            height={1080}
            className="aspect-[4/5] w-full object-cover object-[60%_center]"
          />
        }
      >
        <Heading>How It All Comes Together</Heading>
        <p className="mt-8 font-serif text-[1.45rem] leading-[1.4]">
          Imagine a woman who wants to contribute more confidently in meetings.
        </p>
        <Prose className="mt-6">
          <p>During coaching, she explores what&rsquo;s holding her back.</p>
          <p>
            Through her journal, she begins to notice that she often assumes her ideas aren&rsquo;t valuable enough to
            share, even when she knows the subject well.
          </p>
          <p>
            The toolkit helps her understand how pressure affects her thoughts and physical responses. She explores
            techniques she can use before and during meetings.
          </p>
          <p className="text-fg">At her next meeting, she decides to contribute.</p>
          <p>
            Afterwards, she reflects on what happened and brings the experience back to coaching. Together, they
            explore what she learned and what she&rsquo;d like to try next.
          </p>
        </Prose>
      </SplitPanel>

      {/* 6. Your Six Weeks of One-to-One Coaching */}
      <section className="bg-alt text-alt-fg">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
          <Heading center>Your Six Weeks of One-to-One Coaching</Heading>
          <p className="mx-auto mt-8 max-w-[56ch] text-center text-[1.1rem] leading-[1.75] text-alt-muted">
            Every woman follows the same six-week coaching method, with each week focused on a different theme. The
            structure is consistent, but the conversations are personal to her.
          </p>
          <ol className="mt-16 grid gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
            {THEMES.map((t, i) => (
              <li
                key={t.title}
                className="border-t border-rule pt-6 sm:px-5 xl:border-t-0 xl:border-l xl:pt-0 xl:first:border-l-0 xl:first:pl-0"
              >
                <p className="text-[0.95rem] font-semibold tracking-[0.18em] text-label uppercase lining-nums">Week {i + 1}</p>
                <span className="mt-2 block font-serif text-[2.6rem] leading-none text-gold lining-nums">0{i + 1}</span>
                <h3 className="mt-3 font-serif text-[1.6rem] leading-tight">{t.title}</h3>
                <p className="mt-3 text-[0.98rem] leading-[1.65] text-alt-muted">{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 7. Beyond the Six Weeks */}
      <section className="mx-auto max-w-7xl px-6 py-24 lg:px-10 lg:py-32">
        <Heading center>Beyond the Six Weeks</Heading>
        <div className="mt-14 grid gap-10 text-center md:grid-cols-3">
          <div className="border-t border-gold pt-8">
            <p className="text-[1.05rem] leading-[1.7] text-muted">
              The final coaching session gives each woman an opportunity to recognise her progress and consider how she
              wants to continue developing.
            </p>
          </div>
          <div className="border-t border-gold pt-8">
            <p className="text-[1.05rem] leading-[1.7] text-muted">
              She finishes with a personal development plan, her Reflective Journal and continued access to the
              Momentum Toolkit.
            </p>
          </div>
          <div className="border-t border-gold pt-8">
            <p className="text-[1.05rem] leading-[1.7] text-muted">
              The coaching lasts six weeks, but the reflection, learning and practical resources remain available to
              support her beyond the programme.
            </p>
          </div>
        </div>
      </section>

      {/* 8. Invito finale: persone e aziende */}
      <TalkBlocks dark />
    </>
  );
}
