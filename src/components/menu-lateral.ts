import html from "./menu-lateral.html?raw";

export class MenuLateral extends HTMLElement {
  connectedCallback(): void {
    // Preserva o layout do AdminLTE.
    this.style.display = "contents";

    // Insere o conteúdo do menu lateral.
    this.innerHTML = html;
  }
}

customElements.define("rh-menu-lateral", MenuLateral);
