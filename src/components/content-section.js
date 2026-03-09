class ContentSection extends HTMLElement {
  static get observedAttributes() {
    return ["title", "subtitle"];
  }

  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  render() {
    const title = this.getAttribute("title") || "Section";
    const subtitle = this.getAttribute("subtitle") || "";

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
          line-height: 1.25;
        }

        p.lead {
          margin: 0.8rem 0 1.1rem;
          color: #475569;
          max-width: 720px;
          line-height: 1.65;
        }

        .body {
          color: #334155;
          line-height: 1.65;
        }

        .body ::slotted(p) {
          margin: 0.6rem 0;
          max-width: 760px;
        }

        .body ::slotted(ul) {
          margin: 0.4rem 0 0;
          padding-left: 1.2rem;
          max-width: 780px;
        }

        .body ::slotted(li) {
          margin: 0.45rem 0;
        }
      </style>
      <section>
        <h2>${title}</h2>
        ${subtitle ? `<p class="lead">${subtitle}</p>` : ""}
        <div class="body"><slot></slot></div>
      </section>
    `;
  }
}

customElements.define("content-section", ContentSection);