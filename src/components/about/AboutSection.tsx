import {
  Award,
  BarChart3,
  BrainCircuit,
  Code2,
  Database,
  ExternalLink,
  FileDown,
  GraduationCap,
  MapPin,
} from 'lucide-react';
import { portfolioData } from '../../data/portfolioData';
import type { SkillCategoryIcon } from '../../types/portfolio';
import { ProfilePortrait } from './ProfilePortrait';

function renderSkillIcon(icon: SkillCategoryIcon) {
  const cls = 'h-4 w-4 text-[#2dd4bf] shrink-0';
  switch (icon) {
    case 'code':
      return <Code2 className={cls} aria-hidden="true" />;
    case 'database':
      return <Database className={cls} aria-hidden="true" />;
    case 'chart':
      return <BarChart3 className={cls} aria-hidden="true" />;
    case 'brain':
      return <BrainCircuit className={cls} aria-hidden="true" />;
  }
}

export function AboutSection() {
  const { profile, education, credentials, skills } = portfolioData;

  return (
    <div className="space-y-6">
      <div className="border-b border-white/10 pb-5">
        <h2 className="font-heading text-2xl font-bold tracking-tight text-[#eef1f6] sm:text-3xl">
          About &amp; Education
        </h2>
        <p className="mt-1.5 text-sm text-[#a2acbc]">
          Academic background, core technical skills, and completed online coursework.
        </p>
      </div>

      {/* Introduction, Education & Portrait */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-8">
          <section className="rounded-xl border border-white/10 bg-[#161b22] p-5 sm:p-6">
            <h3 className="font-heading text-lg font-semibold text-[#eef1f6]">
              {profile.subRole}
            </h3>
            <p className="mt-1 font-mono text-xs text-[#a2acbc]">
              {profile.secondaryFocus}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#c3cbd8] sm:text-[15px]">
              {profile.aboutIntro}
            </p>
          </section>

          <section className="rounded-xl border border-white/10 bg-[#161b22] p-5 sm:p-6">
            <div className="mb-4 flex items-center gap-2">
              <GraduationCap className="h-4 w-4 text-[#2dd4bf]" aria-hidden="true" />
              <h3 className="font-heading text-lg font-semibold text-[#eef1f6]">
                Education
              </h3>
            </div>

            <div className="space-y-3">
              {education.map((edu) => (
                <article
                  key={edu.id}
                  className="rounded-lg border border-white/8 bg-[#12161d] p-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="font-heading text-base font-semibold text-[#eef1f6]">
                        {edu.degree}
                      </h4>
                      <p className="mt-0.5 text-sm text-[#2dd4bf]">{edu.institution}</p>
                    </div>
                    <span className="rounded-md border border-[#2dd4bf]/30 bg-[#2dd4bf]/10 px-2 py-0.5 font-mono text-[11px] text-[#2dd4bf]">
                      {edu.enrollmentStatus}
                    </span>
                  </div>

                  <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-white/8 pt-3 font-mono text-xs text-[#a2acbc]">
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-[#768193]" aria-hidden="true" />
                      {edu.location}
                    </span>
                    <span>{edu.period}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </div>

        {/* Portrait & Resume */}
        <aside className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#161b22] p-5 lg:col-span-4">
          <div>
            <ProfilePortrait imageSrc={profile.portraitImage} name={profile.name} />
            <div className="mt-4 text-center">
              <h3 className="font-heading text-base font-semibold text-[#eef1f6]">
                {profile.name}
              </h3>
              <p className="mt-0.5 text-xs text-[#a2acbc]">{profile.locationLabel}</p>
            </div>
          </div>

          <div className="mt-5 border-t border-white/8 pt-4 text-center">
            {profile.resumePdfPath ? (
              <a
                href={profile.resumePdfPath}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#2dd4bf] px-4 py-2 text-xs font-semibold text-[#0f1217] transition-colors hover:bg-[#5eead4]"
              >
                <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </a>
            ) : (
              <p className="text-xs text-[#768193]">Resume PDF not uploaded yet</p>
            )}
          </div>
        </aside>
      </div>

      {/* Technical Skills */}
      <section className="rounded-xl border border-white/10 bg-[#161b22] p-5 sm:p-6">
        <h3 className="font-heading text-lg font-semibold text-[#eef1f6]">Technical Skills</h3>
        <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((group) => (
            <div
              key={group.category}
              className="rounded-lg border border-white/8 bg-[#12161d] p-4"
            >
              <div className="mb-3 flex items-center gap-2 border-b border-white/8 pb-2">
                {renderSkillIcon(group.icon)}
                <h4 className="text-xs font-semibold text-[#eef1f6]">{group.category}</h4>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="rounded border border-white/10 bg-[#161b22] px-2 py-0.5 font-mono text-[11px] text-[#c3cbd8]"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Coursework & Certificates */}
      <section className="rounded-xl border border-white/10 bg-[#161b22] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Award className="h-4 w-4 text-[#2dd4bf]" aria-hidden="true" />
            <h3 className="font-heading text-lg font-semibold text-[#eef1f6]">
              Coursework &amp; Certificates
            </h3>
          </div>
          <span className="font-mono text-xs text-[#768193]">IBM · Microsoft Learn</span>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {credentials.map((cred) => (
            <article
              key={cred.id}
              className="flex flex-col justify-between rounded-lg border border-white/8 bg-[#12161d] p-4"
            >
              <div>
                <span className="font-mono text-[11px] font-medium text-[#2dd4bf]">
                  {cred.issuer}
                </span>
                <h4 className="mt-1.5 font-heading text-sm font-semibold leading-snug text-[#eef1f6]">
                  {cred.title}
                </h4>
              </div>

              <div className="mt-4 border-t border-white/8 pt-2.5 font-mono text-[11px] text-[#768193]">
                {cred.verifyUrl ? (
                  <a
                    href={cred.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[#2dd4bf] hover:underline"
                  >
                    <span>
                      {cred.date ? `${cred.date} · ` : ''}Verify Certificate
                    </span>
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                ) : (
                  <span>{cred.date ?? 'Certificate link not added yet'}</span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
