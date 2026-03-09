const template = document.createElement("template");
template.innerHTML = `
  <style>
    :host {
      display: block;
      border-top: 1px solid #e5e7eb;
      background: #ffffff;
      margin-top: 3rem;
    }

    footer {
      margin: 0 auto;
      max-width: 1040px;
      padding: 2rem 1.25rem 2.5rem;
      color: #334155;
    }

    h2 {
      margin: 0;
      color: #0f172a;
      font-size: 1rem;
    }

    p {
      margin: 0.65rem 0 1rem;
      max-width: 620px;
      line-height: 1.55;
    }

    nav {
      display: flex;
      flex-wrap: wrap;
      gap: 0.9rem;
      margin-bottom: 1rem;
    }

    a {
      color: #0b5fff;
      text-decoration: none;
    }

    a:hover,
    a:focus-visible {
      text-decoration: underline;
      outline: none;
    }

    small {
      color: #64748b;
      font-size: 0.85rem;
    }
  </style>
  <footer>
    <h2>TimeMap</h2>
    <p>An open platform for collections across time and place.</p>
    <nav aria-label="Footer">
      <a href="/docs/">Docs</a>
      <a href="/manager/login">Platform</a>
      <a href="https://github.com/productbuilder/timemap-site">GitHub</a>
    </nav>
    <small>© 2026 TimeMap. Early platform preview.</small>
  </footer>
`;

class SiteFooter extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.appendChild(template.content.cloneNode(true));
  }
}

customElements.define("site-footer", SiteFooter);