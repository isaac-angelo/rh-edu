import html from "./conteudo-principal.html?raw";

// Carrega e registra o componente do formulário.
import "./cadastro-servidor";

export class ConteudoPrincipal extends HTMLElement {
  connectedCallback(): void {
    this.style.display = "contents";
    this.innerHTML = html;

    // Detecta mudanças no endereço, como #servidores.
    window.addEventListener("hashchange", this.abrirPagina);

    // Exibe a página correspondente ao endereço atual.
    this.abrirPagina();
  }

  disconnectedCallback(): void {
    window.removeEventListener("hashchange", this.abrirPagina);
  }

  private abrirPagina = (): void => {
    const titulo = this.querySelector<HTMLElement>("#titulo-pagina");

    const conteudo = this.querySelector<HTMLElement>("#conteudo-pagina");

    if (!titulo || !conteudo) {
      return;
    }

    if (window.location.hash === "#servidores") {
      titulo.textContent = "Cadastro de servidor";

      // Insere o componente do formulário na área principal.
      conteudo.innerHTML = `
        <rh-cadastro-servidor></rh-cadastro-servidor>
      `;
    } else {
      titulo.textContent = "Painel";

      conteudo.innerHTML = `
        <div class="card">
          <div class="card-body">
            Bem-vindo ao RH Edu!
          </div>
        </div>
      `;
    }
  };
}

customElements.define("rh-conteudo-principal", ConteudoPrincipal);
