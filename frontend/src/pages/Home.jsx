import React from 'react';
import { Link } from 'react-router-dom';

const WORKFLOW_STEPS = [
  {
    number: '1',
    title: 'Record grievance',
    body: 'Speak naturally for up to 45 seconds. Live visualizer and waveform feedback confirm voice capture.',
    output: 'Live waveform & manual text fallback',
    timing: 'Up to 45 s capture',
    featured: true,
  },
  {
    number: '2',
    title: 'Inspect transcript',
    body: 'Groq Whisper transcribes speech in sub-seconds. Customers can edit and confirm before dispatch.',
    output: 'Editable transcript & category preview',
    timing: 'Sub-second STT',
    featured: false,
  },
  {
    number: '3',
    title: 'Extract and route',
    body: 'Gemini extracts category, root cause, and priority under deterministic Python policy rules.',
    output: 'Pydantic v2 ticket & team assignment',
    timing: 'Single API pass',
    featured: false,
  },
  {
    number: '4',
    title: 'Reference & reply',
    body: 'The customer receives a reference number, spoken confirmation, and a real-time status page.',
    output: 'VD- ID, SpeechSynthesis & /track URL',
    timing: 'Immediate on submit',
    featured: false,
  },
];

const SECONDARY_CAPABILITIES = [
  {
    title: 'Deterministic business rules',
    fact: 'Python policy rules enforce routing invariants, detect duplicate complaints, and prevent category hallucinations.',
  },
  {
    title: 'Operations console',
    fact: 'Support managers oversee ticket queues, inspect customer transcripts, monitor department capacity, and review audit logs.',
  },
];

export default function Home() {
  return (
    <div className="bg-[#eceef1] text-[#081e1c] flex flex-col">
      {/* 1. First Screen */}
      <section className="bg-[#eceef1] border-b border-[#bececd] pt-10 sm:pt-14 pb-16 sm:pb-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-10 items-start">
          {/* Headline spans wide so 5 words read cleanly at desktop scale */}
          <div className="lg:col-span-11 text-left">
            <h1
              className="font-semibold text-[#081e1c] text-[clamp(40px,6.4vw,92px)] leading-[1.02] tracking-[-0.03em]"
              style={{ textWrap: 'balance' }}
            >
              45-second spoken disputes, routed directly.
            </h1>
          </div>

          {/* Left Column: Customer context, single accent button + plain link */}
          <div className="lg:col-span-5 text-left">
            <p className="text-[17px] leading-[1.55] text-[#081e1c] max-w-[42ch]">
              Speak naturally for up to 45 seconds instead of filling out a support form. Groq Whisper transcribes the recording, Gemini structures the complaint, and Python rules assign a{' '}
              <span className="tabular-nums font-semibold">VD-</span> ticket to the responsible team.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link
                to="/report"
                className="vox-cta min-h-[44px] px-5 py-3 inline-flex items-center justify-center text-[15px]"
              >
                Report an issue with voice
              </Link>

              <Link
                to="/track"
                className="vox-link min-h-[44px] inline-flex items-center text-[15px] font-semibold underline underline-offset-4 decoration-[#bececd]"
              >
                Track a ticket
              </Link>
            </div>

            <p className="mt-8 text-[14px] leading-[1.55] text-[#455d5b] border border-dashed border-[#bececd] bg-[#ffffff]/70 rounded-[6px] px-4 py-3 max-w-[42ch]">
              <span className="font-semibold text-[#081e1c]">Marked gap:</span>{' '}
              Pending owner input describing VoxDesk AI in the exact words a customer uses.
            </p>
          </div>

          {/* Right Column: Concrete 44.1 kHz • Mono record first, then plain landscape photo slot */}
          <div className="lg:col-span-7 space-y-5 text-left">
            <div className="vox-idea-enter bg-[#ffffff] border border-[#bececd] rounded-[6px] p-5 sm:p-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#bececd] text-[14px]">
                <span className="font-semibold text-[#081e1c]">Voice intake sample</span>
                <span className="text-[#455d5b] tabular-nums">44.1 kHz • Mono</span>
              </div>

              <p className="py-4 text-[17px] leading-[1.55] text-[#081e1c] tabular-nums">
                “My credit card was charged twice for the monthly subscription on November 2nd. The duplicate charge of $120 has posted to my account. Please initiate a refund.”
              </p>

              <dl className="pt-3.5 border-t border-[#bececd] grid grid-cols-1 sm:grid-cols-3 gap-4 text-[14px] tabular-nums">
                <div>
                  <dt className="text-[#455d5b]">Category</dt>
                  <dd className="mt-0.5 font-semibold text-[#081e1c]">Billing &amp; payments</dd>
                </div>
                <div>
                  <dt className="text-[#455d5b]">Assigned team</dt>
                  <dd className="mt-0.5 font-semibold text-[#081e1c]">Billing &amp; Finance</dd>
                </div>
                <div>
                  <dt className="text-[#455d5b]">Reference</dt>
                  <dd className="mt-0.5 font-semibold text-[#081e1c]">VD-426CC831</dd>
                </div>
              </dl>
            </div>

            <div
              className="min-h-[140px] bg-[#ffffff] border border-[#bececd] rounded-[6px] p-5 flex flex-col sm:flex-row sm:items-end justify-between gap-4"
              role="img"
              aria-label="Placeholder for real photograph of VoxDesk AI in use"
            >
              <span className="text-[14px] text-[#455d5b] tabular-nums shrink-0 sm:self-start">
                Real photo slot · Landscape
              </span>
              <p className="text-[14px] leading-[1.55] text-[#081e1c] max-w-[44ch]">
                Requested from owner: real phone photo of a customer recording a complaint or the named operator reviewing the ticket queue.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Continuous Sequence: From spoken voice to verified ticket */}
      <section id="how-it-works" className="bg-[#ffffff] border-b border-[#bececd] pt-20 sm:pt-24 pb-16 sm:pb-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 text-left">
          <div className="max-w-[62ch]">
            <h2
              className="text-[32px] sm:text-[38px] font-semibold text-[#081e1c] leading-[1.08] tracking-[-0.025em]"
              style={{ textWrap: 'balance' }}
            >
              From spoken voice to verified ticket
            </h2>
            <p className="mt-4 text-[17px] leading-[1.55] text-[#455d5b]">
              One continuous sequence from microphone capture to a trackable{' '}
              <span className="tabular-nums">VD-</span> reference.
            </p>
          </div>

          {/* Continuous 4-stage sequence joined by a single line */}
          <ol className="mt-12 grid grid-cols-1 lg:grid-cols-[1.65fr_1fr_1fr_1fr] border-l border-[#bececd] lg:border-l-0 lg:border-t lg:border-[#bececd] pl-5 lg:pl-0 gap-y-8 lg:gap-y-0">
            {WORKFLOW_STEPS.map((step, index) => (
              <li
                key={step.number}
                className={`relative lg:pt-7 ${
                  index < WORKFLOW_STEPS.length - 1 ? 'lg:pr-8' : ''
                }`}
              >
                {/* Node marker on the connecting line */}
                <span
                  aria-hidden="true"
                  className="absolute -left-[25px] top-1.5 lg:left-0 lg:-top-[5px] w-[9px] h-[9px] rounded-[2px] bg-[#081e1c]"
                />

                <div className="flex items-baseline gap-2.5 text-[14px] text-[#455d5b] tabular-nums">
                  <span className="font-semibold text-[#081e1c]">{step.number}.</span>
                  <span>{step.timing}</span>
                </div>

                <h3
                  className={`mt-2 font-semibold text-[#081e1c] tracking-[-0.015em] ${
                    step.featured ? 'text-[22px] sm:text-[24px]' : 'text-[18px]'
                  }`}
                >
                  {step.title}
                </h3>

                <p
                  className={`mt-2.5 leading-[1.55] ${
                    step.featured
                      ? 'text-[17px] text-[#081e1c] max-w-[42ch]'
                      : 'text-[15px] text-[#455d5b]'
                  }`}
                >
                  {step.body}
                </p>

                <p className="mt-3 text-[14px] text-[#455d5b]">
                  <span className="font-semibold text-[#081e1c]">Output:</span> {step.output}
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-10 text-[14px] leading-[1.55] text-[#455d5b] border border-dashed border-[#bececd] rounded-[6px] px-4 py-3 max-w-[68ch]">
            <span className="font-semibold text-[#081e1c]">Marked gap:</span>{' '}
            Pending one named customer or support lead willing to vouch for spoken intake here.
          </p>
        </div>
      </section>

      {/* 3. Rows + Single --field Block: Engineered for reliable ticket dispatch */}
      <section id="features" className="bg-[#eceef1] pt-20 sm:pt-24 pb-16 sm:pb-20">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 text-left">
          <div className="max-w-[62ch]">
            <h2
              className="text-[32px] sm:text-[38px] font-semibold text-[#081e1c] leading-[1.08] tracking-[-0.025em]"
              style={{ textWrap: 'balance' }}
            >
              Engineered for reliable ticket dispatch
            </h2>
          </div>

          {/* Single --field block on the page: Speech-to-text architecture (given the most room) */}
          <div className="mt-10 bg-[#7c2623] text-[#ffffff] rounded-[6px] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-4 items-start">
            <div className="lg:col-span-5">
              <h3 className="text-[24px] sm:text-[28px] font-semibold leading-[1.12] tracking-[-0.02em] text-[#ffffff]">
                Speech-to-text architecture
              </h3>
            </div>
            <div className="lg:col-span-7 space-y-3">
              <p className="text-[17px] leading-[1.55] text-[#ffffff]">
                Groq Whisper Turbo transcribes speech in sub-seconds. Built-in fallback to manual text entry ensures accessibility in any environment.
              </p>
              <p className="text-[14px] leading-[1.55] text-[#ffffff] tabular-nums">
                Supports WebM, WAV, MP3, M4A, FLAC, and OGG voice captures up to 45 seconds.
              </p>
            </div>
          </div>

          {/* Hairline-divided specification rows: title left, concrete fact right */}
          <div className="mt-4 border-t border-[#bececd]">
            {SECONDARY_CAPABILITIES.map((row) => (
              <div
                key={row.title}
                className="py-7 border-b border-[#bececd] grid grid-cols-1 lg:grid-cols-12 gap-x-8 gap-y-3 items-baseline"
              >
                <div className="lg:col-span-5">
                  <h3 className="text-[22px] sm:text-[24px] font-semibold leading-[1.15] tracking-[-0.02em] text-[#081e1c]">
                    {row.title}
                  </h3>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-[17px] leading-[1.55] text-[#455d5b]">
                    {row.fact}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-8 text-[14px] leading-[1.55] text-[#455d5b] border border-dashed border-[#bececd] bg-[#ffffff]/70 rounded-[6px] px-4 py-3 max-w-[68ch]">
            <span className="font-semibold text-[#081e1c]">Marked gap:</span>{' '}
            Pending one verified VoxDesk AI SLA, routing rate, or operating fact from the owner that no competitor can print.
          </p>
        </div>
      </section>
    </div>
  );
}
