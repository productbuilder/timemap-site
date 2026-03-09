const phases = [
  {
    title: "Phase 1 - Collector MVP",
    description: "Basic workflows to build and publish structured collections with media and metadata."
  },
  {
    title: "Phase 2 - Multi-source workspace",
    description: "Combine local, shared, and remote sources in one lightweight collection workspace."
  },
  {
    title: "Phase 3 - Registrator and indexing",
    description: "Register collections and index core fields to support broad discovery and fast lookups."
  },
  {
    title: "Phase 4 - Viewer and open ecosystem",
    description: "Deliver map and timeline exploration tools and support broader ecosystem integrations."
  }
];

class RoadmapSection extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  render() {
    const items = phases
      .map(
        (phase) => `
          <article class="item">
            <h3>${phase.title}</h3>
            <p>${phase.description}</p>
          </article>
        `
      )
      .join("");

    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
        }

        section {
          margin: 0 auto;
          max-width: 1040px;
          padding: 2rem 1.25rem;
        }

        h2 {
          margin: 0;
          color: #0f172a;
          font-size: clamp(1.4rem, 2vw, 1.75rem);
        }

        p.lead {
          margin: 0.7rem 0 1.3rem;
          color: #475569;
          max-width: 720px;
          line-height: 1.65;
        }

        .grid {
          display: grid;
          gap: 0.95rem;
          grid-template-columns: repeat(auto-fit, minmax(210px, 1fr));
        }

        .item {
          border: 1px solid #dbe0ea;
          border-radius: 12px;
          padding: 1rem;
          background: #ffffff;
        }

        .item h3 {
          margin: 0;
          color: #0f172a;
          font-size: 1rem;
        }

        .item p {
          margin: 0.6rem 0 0;
          color: #334155;
          line-height: 1.6;
        }
      </style>
      <section>
        <h2>Roadmap</h2>
        <p class="lead">A practical rollout focused on clear milestones and open interoperability.</p>
        <div class="grid">${items}</div>
      </section>
    `;
  }
}

customElements.define("roadmap-section", RoadmapSection);