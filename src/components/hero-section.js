const template = document.createElement("template");
template.innerHTML = `
  <style>
    :host {
      display: block;
    }

    section {
      margin: 0 auto;
      max-width: 1040px;
      padding: 4.5rem 1.25rem 3rem;
    }

    h1 {
      margin: 0;
      max-width: 760px;
      color: #0f172a;
      font-size: clamp(1.9rem, 3.2vw, 2.7rem);
      line-height: 1.15;
      letter-spacing: -0.02em;
    }

    p {
      margin-top: 1rem;
      max-width: 700px;
      color: #334155;
      font-size: 1.05rem;
      line-height: 1.7;
    }

    .actions {
      margin-top: 1.7rem;
      display: flex;
      flex-wrap: wrap;
      gap: 0.75rem;
    }

    a {
      text-decoration: none;
      border-radius: 10px;
      padding: 0.7rem 1rem;
      font-weight: 600;
      border: 1px solid #cbd5e1;
      color: #0f172a;
    }

    a.primary {
      background: #0f172a;
      border-color: #0f172a;
      color: #ffffff;
    }

    a:hover,
    a:focus-visible {
      box-shadow: 0 0 0 2px #dbeafe;
      outline: none;
    }
  </style>
  <section>
    <h1>Explore collections across time and place.</h1>
    <p>
      TimeMap is an open platform for publishing, indexing, and exploring media collections across time and space.
    </p>
    <div class="actions">
      <a href="/docs/">Read the docs</a>
      <a class="primary" href="/manager/login">Open platform</a>
    </div>
  </section>
`;

class HeroSection extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.appendChild(template.content.cloneNode(true));
  }
}

customElements.define("hero-section", HeroSection);