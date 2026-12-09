/* =====================================================================
   GUARDIÕES DA FLORESTA - JavaScript externo (Nota 3)
   Cada função segue os quatro critérios:
   EVENTO -> LÓGICA -> ATUALIZAÇÃO DO DOM -> FUNCIONAMENTO (trata erros)
   O arquivo é usado em todas as páginas; cada função só é executada
   se os elementos dela existirem na página aberta.
   ===================================================================== */

/* ---------------------------------------------------------------------
   1. VÍDEO DE FUNDO (index.html)
   O endereço do vídeo está em js/config.js.
   --------------------------------------------------------------------- */
function iniciarVideo() {
  const video = document.getElementById("video-fundo");
  if (!video || typeof VIDEO_DE_FUNDO === "undefined" || VIDEO_DE_FUNDO.trim() === "") {
    return; // sem vídeo configurado: fica a ilustração
  }

  // Quando o vídeo carrega, ele aparece
  video.addEventListener("loadeddata", function () {
    video.hidden = false;
  });

  // Se o arquivo não estiver disponível, mantém a ilustração sem deixar erros visíveis
  video.addEventListener("error", function () {
    video.hidden = true;
  });

  video.src = VIDEO_DE_FUNDO.trim();
  video.load();
}

/* ---------------------------------------------------------------------
   2. FILTRO DE ESPÉCIES (especies.html)
   --------------------------------------------------------------------- */

// Remove acentos e maiúsculas, para "acai" encontrar "Açaí"
function normalizar(texto) {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();
}

function iniciarFiltro() {
  const campo = document.getElementById("filtro");
  if (!campo) return;

  const linhas = document.querySelectorAll("#tabela-especies tbody tr");
  const aviso = document.getElementById("filtro-resultado");

  function filtrar() {
    const busca = normalizar(campo.value);
    let encontradas = 0;

    // Repetição: confere cada linha da tabela
    linhas.forEach(function (linha) {
      const combina = normalizar(linha.textContent).includes(busca);
      linha.hidden = !combina; // atualiza o DOM
      if (combina) encontradas++;
    });

    // Condição: mensagem de acordo com o resultado
    if (busca === "") {
      aviso.textContent = "Mostrando todas as " + linhas.length + " espécies.";
    } else if (encontradas === 0) {
      aviso.textContent = "Nenhuma espécie encontrada. Tente outra palavra.";
    } else {
      aviso.textContent = encontradas + (encontradas === 1 ? " espécie encontrada." : " espécies encontradas.");
    }
  }

  campo.addEventListener("input", filtrar); // evento de digitação
  filtrar();
}

/* ---------------------------------------------------------------------
   3. CALCULADORA DE ÁREA BASAL (manejo.html)
   g = (PI x DAP²) / 40000, com DAP em cm e g em m²
   --------------------------------------------------------------------- */
function iniciarCalculadora() {
  const formulario = document.getElementById("calculadora");
  if (!formulario) return;

  const campo = document.getElementById("dap");
  const saida = document.getElementById("resultado-calculo");

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault(); // não recarrega a página

    // Aceita vírgula ou ponto como separador decimal
    const texto = campo.value.trim().replace(",", ".");
    const dap = Number(texto);

    // Tratamento de entrada vazia ou inválida
    if (texto === "" || Number.isNaN(dap) || dap <= 0 || dap > 500) {
      campo.setAttribute("aria-invalid", "true");
      saida.textContent = "Digite um DAP válido, maior que 0 e de no máximo 500 cm.";
      return;
    }
    campo.removeAttribute("aria-invalid");

    const areaBasal = (Math.PI * dap * dap) / 40000;
    let mensagem = "Área basal: " + areaBasal.toLocaleString("pt-BR", { maximumFractionDigits: 4 }) + " m². ";

    // Condição: compara com o diâmetro mínimo de corte padrão (50 cm)
    if (dap >= 50) {
      mensagem += "Atinge o diâmetro mínimo padrão de 50 cm, mas isso sozinho não autoriza o corte.";
    } else {
      mensagem += "Está abaixo do diâmetro mínimo padrão de 50 cm.";
    }
    saida.textContent = mensagem;
  });
}

/* ---------------------------------------------------------------------
   4. VALIDAÇÃO DO FORMULÁRIO (contato.html)
   --------------------------------------------------------------------- */
function iniciarContato() {
  const formulario = document.getElementById("form-contato");
  if (!formulario) return;

  const retorno = document.getElementById("retorno");

  // Cada campo tem uma regra (retorna true se válido) e uma mensagem
  const regras = {
    nome: { teste: function (c) { return c.value.trim().length >= 3; }, erro: "Informe seu nome (mínimo de 3 letras)." },
    email: { teste: function (c) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.value.trim()); }, erro: "Informe um e-mail válido, como nome@exemplo.com." },
    assunto: { teste: function (c) { return c.value !== ""; }, erro: "Escolha um assunto." },
    mensagem: { teste: function (c) { return c.value.trim().length >= 10; }, erro: "Escreva pelo menos 10 caracteres." },
    termos: { teste: function (c) { return c.checked; }, erro: "Marque a concordância para continuar." }
  };

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    let primeiroErro = null;

    // Repetição: valida um campo por vez
    for (const id in regras) {
      const campo = document.getElementById(id);
      const valido = regras[id].teste(campo);
      document.getElementById("erro-" + id).textContent = valido ? "" : regras[id].erro;
      campo.setAttribute("aria-invalid", String(!valido));
      if (!valido && !primeiroErro) primeiroErro = campo;
    }

    if (primeiroErro) {
      retorno.textContent = "Corrija os campos indicados.";
      primeiroErro.focus();
    } else {
      const nome = document.getElementById("nome").value.trim();
      retorno.textContent = "Obrigado, " + nome + "! Dados conferidos. Por ser uma demonstração, nada foi enviado.";
      formulario.reset();
    }
  });

  // O botão Limpar também apaga as mensagens de erro
  formulario.addEventListener("reset", function () {
    formulario.querySelectorAll(".erro").forEach(function (e) { e.textContent = ""; });
    formulario.querySelectorAll("[aria-invalid]").forEach(function (c) { c.removeAttribute("aria-invalid"); });
  });

  // Ao começar um novo preenchimento, a mensagem anterior some
  formulario.addEventListener("input", function () { retorno.textContent = ""; });
}

/* Inicialização (o script é carregado com "defer", após o HTML) */
iniciarVideo();
iniciarFiltro();
iniciarCalculadora();
iniciarContato();
