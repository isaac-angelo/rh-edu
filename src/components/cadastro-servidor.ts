import html from "./cadastro-servidor.html?raw";

export class CadastroServidor extends HTMLElement {
  connectedCallback(): void {
    // Preserva o layout do AdminLTE.
    this.style.display = "contents";

    // Insere o formulário na página.
    this.innerHTML = html;
  }
}

customElements.define("rh-cadastro-servidor", CadastroServidor);
