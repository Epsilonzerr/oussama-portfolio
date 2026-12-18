import Image from "next/image";
import { ArrowUpRight, ArrowDown, FileDown, Github, Linkedin, Mail, MapPin, ChevronDown, Mic, AudioLines, BrainCircuit, ClipboardCheck } from "lucide-react";
import { callStack, copy, links, skills, type Locale } from "@/data/portfolio";
const icons = [Mic, AudioLines, BrainCircuit, ClipboardCheck];
const ids = ["work","experience","expertise","contact"];
function Tags({items}:{items:string[]}) { return <ul className="tags" aria-label="Technologies">{items.map(item=><li key={item}>{item}</li>)}</ul>; }
export default function Portfolio({locale}:{locale:Locale}) {
 const c=copy[locale]; const fr=locale==="fr";
 return <>
 <a className="skip" href="#main">{c.skip}</a>
 <header className="header"><div className="wrap nav">
 <a className="brand" href={fr?"/fr":"/"} aria-label="om. Oussama Moustarzik"><span className="monogram">om<span>.</span></span><span className="brand-name">Oussama Moustarzik</span></a>
 <nav className="navlinks" aria-label={fr?"Navigation principale":"Main navigation"}>{c.nav.map((name,i)=><a key={name} href={"#"+ids[i]}>{name}</a>)}</nav>
 <div className="navright"><nav className="lang" aria-label={c.language}><a lang="en" hrefLang="en" href="/" aria-current={!fr?"page":undefined}>EN</a><a lang="fr" hrefLang="fr" href="/fr" aria-current={fr?"page":undefined}>FR</a></nav><a className="navcv" href="#cv">CV <ArrowUpRight size={15} aria-hidden="true"/></a></div>
 </div></header>
 <main id="main">
 <section className="hero wrap">
 <div className="hero-copy"><div className="eyebrow"><span className="status"/> {c.title} <span className="sep"/> {c.location}</div>
 <h1>{c.hero[0]}<br/><span>{c.hero[1]}</span></h1><p className="intro">{c.intro}</p>
 <div className="actions"><a className="button primary" href="#work">{c.workButton}<ArrowDown size={17} aria-hidden="true"/></a><a className="button secondary" href="#cv">{c.cvButton}<ArrowUpRight size={17} aria-hidden="true"/></a></div>
 <div className="social"><a href={links.linkedin}><Linkedin size={17} aria-hidden="true"/> LinkedIn</a><a href={links.github}><Github size={17} aria-hidden="true"/> GitHub</a><a href={links.email}><Mail size={17} aria-hidden="true"/> Email</a></div>
 </div>
 <figure className="profile"><div className="photo"><Image src="/profile-final.webp" alt="Oussama Moustarzik" fill sizes="(max-width: 760px) 86vw, 340px" priority /></div><figcaption><strong>Oussama Moustarzik</strong><span>{c.current}</span><span className="location"><MapPin size={14} aria-hidden="true"/> {c.location}</span></figcaption></figure>
 </section>
 <div className="proof wrap">{c.proof.map(([a,b])=><div key={a}><strong>{a}</strong><p>{b}</p></div>)}</div>
 <section id="work" className="section wrap">
 <div className="section-heading"><div><p className="kicker">{c.workLabel}</p><h2>{c.workTitle}</h2></div><p>{c.workIntro}</p></div>
 <article className="featured"><div className="feature-main"><div><div className="project-label"><span className="status"/>{c.featuredLabel}</div><h3>{c.featuredTitle}</h3><h4>{c.featuredSubtitle}</h4><p>{c.featuredIntro}</p><Tags items={callStack}/></div>
 <div className="pipeline"><div className="pipeline-head">{c.pipelineTitle}<span>CallQualify</span></div><ol>{c.pipeline.map((n,i)=>{const Icon=icons[i];return <li key={n}><Icon size={22} aria-hidden="true"/><span>{n}</span></li>})}</ol><p>{c.pipelineNote}</p></div></div>
 <details className="case" open><summary>{c.designLabel}<ChevronDown size={18} aria-hidden="true"/></summary><div className="case-body"><div className="challenge"><h4>{c.challenge}</h4><p>{c.challengeText}</p></div><h4>{c.architecture}</h4><div className="decisions">{c.decisions.map(([a,b])=><div key={a}><h5>{a}</h5><p>{b}</p></div>)}</div></div></details></article>
 <h3 className="subheading">{c.otherTitle}</h3><div className="project-grid">{c.projects.map(p=><article key={p.name} className="project"><p className="kicker muted">{p.type}</p><h4>{p.name}</h4><h5>{p.title}</h5><p>{p.description}</p><p className="detail">{p.detail}</p><Tags items={p.tags}/>{"url" in p&&p.url?<a className="project-link" href={p.url}>{c.source}<ArrowUpRight size={16} aria-hidden="true"/></a>:null}</article>)}</div>
 </section>
 <section className="section band" id="experience"><div className="wrap"><p className="kicker">{c.experienceLabel}</p><h2>{c.experienceTitle}</h2><div className="timeline">{c.experience.map(e=><article key={e.company}><div><p className="period">{e.period}</p><span>{e.place}</span></div><div><h3>{e.company}</h3><h4>{e.role}</h4><p>{e.description}</p></div></article>)}</div></div></section>
 <section className="section wrap" id="expertise"><p className="kicker">{c.skillsLabel}</p><h2>{c.skillsTitle}</h2><div className="skill-grid">{skills.map(g=><div className="skill" key={g.en}><h3>{g[locale]}</h3><Tags items={g.items}/></div>)}</div>
 <div className="education"><div><p className="kicker">{c.educationLabel}</p><h2>{c.educationTitle}</h2><p className="muted"><strong>{c.languages}</strong><br/>{c.languagesText}</p></div><div>{c.degrees.map(([a,b,d])=><article key={a}><div><h3>{a}</h3><span>{b}</span></div><p>{d}</p></article>)}</div></div></section>
 <section className="section band" id="cv"><div className="wrap"><p className="kicker">{c.cvLabel}</p><h2>{c.cvTitle}</h2><p className="muted">{c.cvIntro}</p><div className="cv-grid">{([locale,fr?"en":"fr"] as Locale[]).map(l=><article className="cv-card" key={l}><span className="file-icon"><FileDown size={24} aria-hidden="true"/></span><div><h3>{l==="en"?c.enCV:c.frCV}</h3><p>PDF · {l.toUpperCase()}</p><div className="cv-actions"><a href={links[l]} target="_blank" rel="noreferrer">{c.view}<ArrowUpRight size={14} aria-hidden="true"/></a><a href={links[l]} download>{c.download}<FileDown size={14} aria-hidden="true"/></a></div></div></article>)}</div></div></section>
 <section className="contact wrap" id="contact"><p className="kicker">{c.nav[3]}</p><h2>{c.contactTitle}</h2><p>{c.contactIntro}</p><div className="actions"><a className="button primary" href={links.email}>{c.email}<ArrowUpRight size={18} aria-hidden="true"/></a><a className="button secondary" href={links.linkedin}>LinkedIn<ArrowUpRight size={18} aria-hidden="true"/></a></div><a className="email" href={links.email}>oussamamoustarzik7@gmail.com</a></section>
 </main>
 <footer className="footer"><div className="wrap"><span>© 2026 Oussama Moustarzik · {c.footer}</span><div><a href={links.github}>GitHub</a><a href={links.gitlab}>GitLab</a><a href={links.linkedin}>LinkedIn</a></div></div></footer>
 </>;
}
