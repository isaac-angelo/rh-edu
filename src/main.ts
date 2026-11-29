// Estilos.
import "bootstrap-icons/font/bootstrap-icons.css";
import "overlayscrollbars/styles/overlayscrollbars.css";
import "admin-lte/dist/css/adminlte.min.css";

// Bootstrap.
import "bootstrap";

// Componentes: montam o HTML da página.
import "./components/cabecalho";
import "./components/menu-lateral";
import "./components/conteudo-principal";
import "./components/rodape";

// Carrega o AdminLTE depois que a página e os componentes estiverem prontos.
async function iniciarAdminLTE(): Promise<void> {
  try {
    await import("admin-lte");
  } catch (erro) {
    console.error("Erro ao iniciar o AdminLTE:", erro);
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciarAdminLTE, {
    once: true,
  });
} else {
  void iniciarAdminLTE();
}
