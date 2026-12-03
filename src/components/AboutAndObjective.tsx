import { CAREER_OBJECTIVE, PERSONAL_INFO, PROFESSIONAL_SUMMARY } from '../data/portfolioData';

export function AboutAndObjective() {
  return (
    <section id="about" className="border-b border-purple-100 bg-white py-14 sm:py-20 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-14">
          {/* Professional Summary */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[#7C3AED]">
              01. Professional Summary
            </p>
            <h2
              className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Engineering practical AI systems and scalable web software.
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {PROFESSIONAL_SUMMARY.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          {/* Career Objective — Rich Royal Purple Contrast Card */}
          <div className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-[#2E1065] via-[#4C1D95] to-[#6D28D9] p-6 text-white shadow-sm sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-wide text-purple-200">
                02. Career Objective
              </p>
              <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                Target Roles &amp; Direction
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-purple-100 sm:text-[15px]">
                {CAREER_OBJECTIVE}
              </p>
            </div>

            <div className="mt-8 border-t border-white/15 pt-5">
              <p className="text-xs font-medium text-violet-200">Based in</p>
              <p className="mt-1 text-sm font-semibold text-white">
                {PERSONAL_INFO.location} · Open to Global Remote &amp; On-Site Collaboration
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
