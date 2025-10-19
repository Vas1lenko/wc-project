export default class CardComponent extends HTMLElement {
  private template;

  constructor() {
    super();

    this.template = document.createElement("template");
    this.template.innerHTML = `
      <style>
        .card {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          min-height: 377px;
          width: 320px;
          border-radius: var(--radius-md, 16px);
          background-color: var(--surface, #fff);
          box-shadow: var(--shadow, 0 4px 16px rgba(0, 0, 0, 0.1));
          overflow: hidden;
          transition: transform 0.2s ease, box-shadow 0.3s ease;
        }

        .card:hover {
          transform: translateY(-4px);
          box-shadow: var(--shadow-hover, 0 6px 20px rgba(26, 53, 204, 0.15));
        }

        .card__header {
          max-height: 180px;
          width: 100%;
          border-top-left-radius: 16px;
          border-top-right-radius: 16px;
        }

        .card__content {
          padding: 25px 24px 11px 24px;
        }

        .card__footer {
          display: flex;
          border-top: 1px solid;
          gap: 12px;
        }

        ::slotted(img) {
          object-fit: cover;
          width: 100%;
          height: 100%;
          border-top-left-radius: 16px;
          border-top-right-radius: 16px;
        }

        ::slotted(h3) {
          font-size: 24px;
          color: var(--color-blue-500);
        }
        
        ::slotted(p) {
          color: #002F55;
          line-head: 1.5;
        }

        ::slotted(button) {
          background: #B0C4DE;
          border: none;
          border-radius: 8px;
          color: #00008B;
          transition: color 1.5s, transform 1.5;
          }

        ::slotted(a) {
          margin-left: 50%;
          color: #78A2B7;
          font-size: 16px;
        }
               
        ::slotted(button:hover) {
          background: #eebb68ff;
        }
        /* TODO постараться переиспользовать дизайн-токены из global.css */
      </style>

      <article class="card">
        <header class="card__header">
          <slot name="image"></slot>
        </header>
        <section class="card__content">
          <slot name="title"></slot>
          <slot name="content"></slot>
        </section>
        <footer class="card__ui">
          <slot name="ui"></slot>
        </footer>
      </article>
    `;

    this.attachShadow({ mode: "open" });
    this.shadowRoot?.appendChild(this.template.content.cloneNode(true));
  }
}

customElements.define("card-component", CardComponent);
