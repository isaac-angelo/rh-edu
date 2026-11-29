import html from "./cabecalho.html?raw";

export class Cabecalho extends HTMLElement {
  connectedCallback(): void {
    // Preserva o layout do AdminLTE.
    this.style.display = "contents";

    // Exibe o HTML importado do arquivo.
    this.innerHTML = html;
  }
}

customElements.define("rh-cabecalho", Cabecalho);
