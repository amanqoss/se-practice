import { notFound } from "next/navigation";
import { isLocale } from "@/i18n/config";
import { getDictionary } from "@/dictionaries";
import { tools } from "@/data/tools";
import { EMAIL } from "@/data/links";
import Header from "@/components/Header";
import Avatar from "@/components/Avatar";
import Section from "@/components/Section";
import SocialLinks from "@/components/SocialLinks";

/** One page per language, laid out as the Figma frame "Slide 16:9 - 1". */
export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = getDictionary(lang);
  const job = t.experience.norsec;

  return (
    <>
      <a className="skip-link" href="#main">
        {t.ui.skip}
      </a>

      <Header lang={lang} nav={t.nav} ui={t.ui} />

      <main id="main">
        <section className="hero" aria-labelledby="hero-name">
          <div className="container">
            <h1 id="hero-name" className="hero-name">
              <span className="hero-first">{t.hero.firstName}</span>{" "}
              <span className="hero-last">{t.hero.lastName}</span>
            </h1>
            <p className="hero-title">{t.hero.title}</p>
            <a className="btn-outline" href="#contact">
              {t.hero.cta}
            </a>
          </div>
        </section>

        <Section id="about" title={t.about.title}>
          <div className="about">
            <Avatar alt={t.about.photoAlt} />
            <div className="about-text">
              <p className="lead">{t.about.role}</p>
              <p>{t.about.text}</p>
            </div>
          </div>
        </Section>

        <Section id="education" title={t.education.title} alt>
          <ol className="timeline">
            {[t.education.kbtu, t.education.college].map((item) => (
              <li key={item.name}>
                <h3>{item.name}</h3>
                <p>{item.meta}</p>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="experience" title={t.experience.title}>
          <article className="job">
            <img className="job-logo" src="/img/norsec.png" width={126} height={31} alt={job.company} />
            <p className="job-role">{job.role}</p>
            <ul className="job-points">
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
            <p className="tags-label">{t.experience.techLabel}</p>
            <ul className="tags">
              {job.tech.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </article>
        </Section>

        <Section id="tools" title={t.tools.title} alt>
          <p className="section-sub">{t.tools.text}</p>
          <ul className="tools">
            {tools.map((tool) => (
              <li className="tool" key={tool.name}>
                <span className="tool-icon">
                  <img src={tool.icon} width={tool.width} height={tool.height} alt="" />
                </span>
                <span>{tool.name}</span>
              </li>
            ))}
          </ul>
        </Section>

        <section id="contact" className="section contact" aria-labelledby="contact-title">
          <div className="container">
            <h2 id="contact-title">{t.contact.title}</h2>
            <p className="contact-text">
              {t.contact.lines[0]}
              <br />
              {t.contact.lines[1]}
            </p>
            <a className="btn-mail" href={`mailto:${EMAIL}`}>
              <img src="/img/mail.png" width={24} height={24} alt="" />
              {t.contact.button}
            </a>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container">
          <div className="footer-row">
            <p>
              © 2026 {t.hero.firstName} {t.hero.lastName}
            </p>
            <SocialLinks label={t.footer.socials} />
          </div>
        </div>
      </footer>
    </>
  );
}
