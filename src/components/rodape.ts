import html from "./rodape.html?raw";

export class Rodape extends HTMLElement {
  connectedCallback(): void {
    // Preserva o layout do AdminLTE.
    this.style.display = "contents";

    // Exibe o HTML importado do arquivo.
    this.innerHTML = html;
  }
}

customElements.define("rh-rodape", Rodape);
