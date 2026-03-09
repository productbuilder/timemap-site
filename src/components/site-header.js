const template = document.createElement("template");
template.innerHTML = `
  <style>
    :host {
      display: block;
      position: sticky;
      top: 0;
      z-index: 20;
      background: #ffffff;
      border-bottom: 1px solid #e5e7eb;
    }

    header {
      margin: 0 auto;
      max-width: 1040px;
      padding: 0.9rem 1.25rem;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
    }

    .brand {
      color: #0f172a;
      font-size: 1.05rem;
      font-weight: 700;
      text-decoration: none;
      letter-spacing: 0.01em;
    }

    nav {
      display: flex;
      align-items: center;
      gap: 1rem;
    }

    .nav-links {
      display: flex;
      align-items: center;
      gap: 0.95rem;
    }

    a {
      color: #334155;
      text-decoration: none;
      font-size: 0.95rem;
    }

    a:hover,
    a:focus-visible {
      color: #0f172a;
      outline: none;
    }

    .actions {
      display: flex;
      align-items: center;
      gap: 0.65rem;
    }

    .button {
      border: 1px solid #cbd5e1;
      border-radius: 8px;
      padding: 0.45rem 0.75rem;
      font-size: 0.9rem;
    }

    .button.primary {
      background: #0f172a;
      border-color: #0f172a;
      color: #ffffff;
    }

    @media (max-width: 760px) {
      header {
        flex-wrap: wrap;
      }

      nav {
        width: 100%;
        justify-content: space-between;
      }

      .nav-links {
        gap: 0.75rem;
      }
    }
  </style>
  <header>
    <a class="brand" href="#home">TimeMap</a>
    <nav aria-label="Primary">
      <div class="nav-links">
        <a href="#home">Home</a>
        <a href="#docs">Docs</a>
        <a href="#roadmap">Roadmap</a>
      </div>
      <div class="actions">
        <a class="button" href="/manager/login">Login</a>
        <a class="button primary" href="/manager/signup">Sign up</a>
      </div>
    </nav>
  </header>
`;

class SiteHeader extends HTMLElement {
  constructor() {
    super();
    const root = this.attachShadow({ mode: "open" });
    root.appendChild(template.content.cloneNode(true));
  }
}

customElements.define("site-header", SiteHeader);