import Image from 'next/image';

const projects = [
  {
    number: '01',
    title: 'PND',
    meta: 'CVPR · 2026 · Poster',
    description: 'Training-free positive-and-negative decoding that grounds VLM responses in visual evidence and suppresses object hallucination.',
    href: 'https://github.com/JiangYubo4399/PND',
    color: 'blue',
  },
  {
    number: '02',
    title: 'Active-Look',
    meta: 'ACL · 2026 · Findings',
    description: 'Adaptive visual grounding that uses expert disagreement to decide when a VLM should zoom in and verify.',
    href: 'https://arxiv.org/abs/2604.24396',
    color: 'coral',
  },
  {
    number: '03',
    title: 'V-tableR1',
    meta: 'EMNLP · 2026 · Findings',
    description: 'Process-supervised multimodal RL that anchors every reasoning step to verifiable table evidence.',
    href: 'https://github.com/JiangYubo4399/V-tableR1',
    color: 'lime',
  },
  {
    number: '04',
    title: 'SKALD',
    meta: 'AAAI · 2027 · Under Review',
    description: 'On-policy self-distillation that turns privileged abstract skills into deployable model weights.',
    href: 'https://arxiv.org/abs/2608.09826',
    color: 'yellow',
  },
];

const Arrow = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
    <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

export default function Home() {
  return (
    <main>
      <div className="grain" aria-hidden="true" />

      <header className="header">
        <a className="logo" href="#top" aria-label="Yubo Jiang home">YJ<span>°</span></a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="available" href="mailto:jbond0409@buaa.edu.cn"><i /> Open to ideas</a>
      </header>

      <section className="hero" id="top">
        <div className="hero-meta reveal one">
          <span>Researcher · Builder · Curious Mind</span>
          <span>Beijing / 2026</span>
        </div>
        <div className="hero-name reveal two" aria-label="Yubo Jiang">
          <span>YUBO</span>
          <span className="outline">JIANG</span>
        </div>

        <div className="hero-bottom reveal three">
          <div className="portrait">
            <div>
              <Image
                src="/yubo-avatar.jpg"
                alt="Portrait of Yubo Jiang"
                width={460}
                height={430}
                priority
                unoptimized
              />
            </div>
            <span>Hello, that’s me ↗</span>
          </div>
          <div className="statement">
            <p className="eyebrow">My point of view</p>
            <h1>I build models that reason with evidence—<em>not illusion.</em></h1>
            <p className="intro">
              VLM / LLM post-training researcher at Beihang University, focused on
              hallucination mitigation, reinforcement learning, agentic RL, and on-policy distillation.
            </p>
            <div className="actions">
              <a className="primary-button" href="#work">Explore the work <Arrow /></a>
              <a className="underlink" href="mailto:jbond0409@buaa.edu.cn">Start a conversation</a>
            </div>
          </div>
        </div>
        <span className="hand-note" aria-hidden="true">Keep asking better questions.</span>
      </section>

      <div className="ticker" aria-label="Research areas">
        <div>
          {['VLM Post-training', 'Hallucination Mitigation', 'Agentic RL', 'On-Policy Distillation', 'VLM Post-training', 'Hallucination Mitigation', 'Agentic RL', 'On-Policy Distillation'].map((item, i) => (
            <span key={i}>{item} <b>✦</b></span>
          ))}
        </div>
      </div>

      <section className="shell work" id="work">
        <div className="section-title">
          <div><p className="eyebrow">Selected work · 2024—Now</p><h2>Ideas made<br /><i>tangible.</i></h2></div>
          <p>A selection of work on grounded multimodal intelligence, verifiable reasoning, reinforcement learning, and skill distillation.</p>
        </div>

        <div className="project-grid">
          {projects.map((project) => (
            <a className={`project ${project.color}`} href={project.href} target="_blank" rel="noreferrer" key={project.title}>
              <div className="project-top"><span>{project.number}</span><i><Arrow /></i></div>
              <div><p>{project.meta}</p><h3>{project.title}</h3><span>{project.description}</span></div>
            </a>
          ))}
        </div>

        <article className="paper">
          <div className="paper-label"><span>Publication spotlight</span><span>CVPR · 2026 · Poster</span></div>
          <div className="paper-grid">
            <div className="letter-grid" aria-hidden="true"><b>P</b><b>N</b><b>D</b><b>+</b></div>
            <div className="paper-copy">
              <p className="eyebrow">Independent first-author work</p>
              <h3>Breaking the Illusion: When Positive Meets Negative in Multimodal Decoding</h3>
              <p>PND is a training-free decoding framework that strengthens visual evidence while constructing a negative counterfactual to penalize language-prior-driven hallucination—token by token, without retraining.</p>
              <div className="paper-links">
                <a href="https://arxiv.org/abs/2605.06679" target="_blank" rel="noreferrer">Read the paper <Arrow /></a>
                <a href="https://github.com/JiangYubo4399/PND" target="_blank" rel="noreferrer">View code <Arrow /></a>
              </div>
            </div>
          </div>
        </article>
      </section>

      <section className="shell about" id="about">
        <div className="about-grid">
          <div><p className="eyebrow">A little about me</p><h2>From models<br />to <i>real systems.</i></h2></div>
          <div className="about-copy">
            <p className="lead">I’m Yubo, a post-training researcher working to make multimodal models more grounded, verifiable, and capable of acting over long horizons.</p>
            <p>My work spans VLM and LLM reinforcement learning, process and judge rewards, on-policy distillation, tool-using agents, and hallucination mitigation. I enjoy the full loop—from data and rollouts to distributed training, evaluation, attribution, and production.</p>
          </div>
        </div>

        <div className="timeline">
          <div><span>2026.04—Now</span><p><b>VLM Foundation Models · Dots (hi lab)</b><small>REDnote / Xiaohongshu · DotsOCR2 Top Contributor</small></p></div>
          <div><span>2025.10—2026.04</span><p><b>LLM Post-training &amp; Table Agents</b><small>Meituan · LongCat Interaction</small></p></div>
          <div><span>2025.05—2025.10</span><p><b>Foundation Models &amp; Applications</b><small>Kuaishou · VLM CPT, Embedding, RAG</small></p></div>
          <div><span>2024—2027</span><p><b>M.S. in Electronic Information</b><small>Beihang University · GPA 3.78/4.0 · Top 5%</small></p></div>
        </div>

        <div className="identity-links">
          <p className="eyebrow">Find me around the web</p>
          <div>
            <a href="https://github.com/JiangYubo4399" target="_blank" rel="noreferrer"><span>GitHub</span><small>Code &amp; experiments</small><b>↗</b></a>
            <a href="https://scholar.google.com/citations?user=PupdCvAAAAAJ&hl=zh-CN" target="_blank" rel="noreferrer"><span>Google Scholar</span><small>Publications &amp; citations</small><b>↗</b></a>
            <a href="mailto:jbond0409@buaa.edu.cn"><span>Email</span><small>Research &amp; collaboration</small><b>↗</b></a>
            <a href="https://orcid.org/0009-0005-1182-9994" target="_blank" rel="noreferrer"><span>ORCID</span><small>0009-0005-1182-9994</small><b>↗</b></a>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <span className="orbit top" aria-hidden="true">LET’S MAKE SOMETHING</span>
        <span className="orbit bottom" aria-hidden="true">WORTH SHARING</span>
        <p className="eyebrow">Have a question, idea, or collaboration?</p>
        <h2>Let’s talk<span>.</span></h2>
        <a className="email" href="mailto:jbond0409@buaa.edu.cn">jbond0409@buaa.edu.cn <Arrow /></a>
        <div className="social">
          <a href="https://github.com/JiangYubo4399" target="_blank" rel="noreferrer">GitHub ↗</a>
          <a href="https://scholar.google.com/citations?user=PupdCvAAAAAJ&hl=zh-CN" target="_blank" rel="noreferrer">Scholar ↗</a>
          <a href="https://orcid.org/0009-0005-1182-9994" target="_blank" rel="noreferrer">ORCID ↗</a>
          <a href="https://arxiv.org/abs/2605.06679" target="_blank" rel="noreferrer">arXiv ↗</a>
        </div>
      </section>

      <footer><span>© 2026 Yubo Jiang</span><span>Designed with curiosity in Beijing</span><a href="#top">Back to top ↑</a></footer>
    </main>
  );
}
