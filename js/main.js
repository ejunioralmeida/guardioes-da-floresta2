/* =====================================================================
   GUARDIÕES DA FLORESTA · JavaScript externo (Nota 3)
   ---------------------------------------------------------------------
   Funcionalidades implementadas:

   1. Menu responsivo .............. evento: clique no botão
   2. Vídeo de fundo ............... evento: carregamento do arquivo
   3. Filtro de espécies ........... evento: digitação e clique nos chips
   4. Calculadora de área basal .... evento: envio do formulário
   5. Validação e envio do formulário . evento: envio e digitação
   6. Botão de retorno ao topo ..... evento: rolagem da página

   Todas seguem o mesmo caminho: EVENTO -> LÓGICA -> ATUALIZAÇÃO DO DOM.
   Cada função verifica se os elementos existem, para que o mesmo arquivo
   possa ser usado em todas as páginas do site.
   ===================================================================== */
"use strict";

/* ---------------------------------------------------------------------
   0. Funções auxiliares
   --------------------------------------------------------------------- */

// Remove acentos e converte para minúsculas: "Açaí" passa a "acai"
function normalizar(texto) {
  return String(texto)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
}

// Converte texto em número aceitando vírgula ou ponto decimal
function paraNumero(texto) {
  const limpo = String(texto).trim().replace(/\s/g, "").replace(",", ".");
  return limpo === "" ? NaN : Number(limpo);
}

// Formata número no padrão brasileiro com o número de casas pedido
function formatar(valor, casas) {
  return valor.toLocaleString("pt-BR", {
    minimumFractionDigits: casas,
    maximumFractionDigits: casas
  });
}

/* ---------------------------------------------------------------------
   1. MENU RESPONSIVO
   O botão abre e fecha o menu no celular e informa o estado em
   aria-expanded (acessível para leitores de tela).
   --------------------------------------------------------------------- */
function iniciarMenu() {
  const botao = document.querySelector(".menu-botao");
  const menu = document.getElementById("menu-principal");
  if (!botao || !menu) {
    return;
  }

  // A classe libera o botão e o menu recolhido apenas quando o JS funciona
  document.body.classList.add("menu-pronto");

  function fecharMenu() {
    menu.classList.remove("aberto");
    botao.setAttribute("aria-expanded", "false");
  }

  botao.addEventListener("click", function () {
    const aberto = botao.getAttribute("aria-expanded") === "true";
    if (aberto) {
      fecharMenu();
    } else {
      menu.classList.add("aberto");
      botao.setAttribute("aria-expanded", "true");
    }
  });

  // Fecha ao escolher um link
  menu.addEventListener("click", function (evento) {
    if (evento.target.closest("a")) {
      fecharMenu();
    }
  });

  // Fecha com a tecla Escape
  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape") {
      fecharMenu();
    }
  });

  // Fecha se a janela voltar ao tamanho de computador
  window.addEventListener("resize", function () {
    if (window.innerWidth > 900) {
      fecharMenu();
    }
  });
}

/* ---------------------------------------------------------------------
   2. VÍDEO DE FUNDO DA TELA INICIAL
   O vídeo só aparece quando começa a tocar. Se o arquivo não carregar,
   a ilustração de fundo continua visível.
   --------------------------------------------------------------------- */
function iniciarVideo() {
  const video = document.getElementById("video-fundo");
  if (!video) {
    return;
  }

  const semMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (semMovimento) {
    video.remove();
    return;
  }

  video.addEventListener("playing", function () {
    video.classList.add("pronto");
  }, { once: true });

  video.addEventListener("error", function () {
    video.remove();
  }, { once: true });

  const tentativa = video.play();
  if (tentativa && typeof tentativa.catch === "function") {
    tentativa.catch(function () {
      video.remove();
    });
  }
}

/* ---------------------------------------------------------------------
   3. FILTRO DE ESPÉCIES (especies.html)
   Combina a busca por texto com a categoria escolhida nos botões.
   --------------------------------------------------------------------- */
function iniciarFiltro() {
  const lista = document.getElementById("lista-especies");
  const campo = document.getElementById("filtro");
  if (!lista || !campo) {
    return;
  }

  const cartoes = Array.prototype.slice.call(lista.querySelectorAll(".especie"));
  const botoes = Array.prototype.slice.call(document.querySelectorAll(".chip"));
  const status = document.getElementById("filtro-status");
  const vazio = document.getElementById("filtro-vazio");
  const limpar = document.getElementById("limpar-filtros");

  let categoriaAtual = "todas";

  // Guarda o texto de cada cartão já normalizado (economiza processamento)
  cartoes.forEach(function (cartao) {
    cartao.dataset.texto = normalizar(cartao.textContent);
  });

  function atualizar() {
    const busca = normalizar(campo.value.trim());
    let visiveis = 0;

    cartoes.forEach(function (cartao) {
      const combinaTexto = busca === "" || cartao.dataset.texto.indexOf(busca) !== -1;
      const combinaCategoria =
        categoriaAtual === "todas" || cartao.dataset.categoria === categoriaAtual;
      const mostrar = combinaTexto && combinaCategoria;

      cartao.hidden = !mostrar;
      if (mostrar) {
        visiveis = visiveis + 1;
      }
    });

    // Mensagem de retorno para o visitante
    if (status) {
      if (visiveis === 0) {
        status.textContent = "Nenhuma espécie corresponde à busca.";
      } else if (busca === "" && categoriaAtual === "todas") {
        status.textContent = "Mostrando as " + cartoes.length + " espécies.";
      } else {
        status.textContent =
          "Mostrando " + visiveis + " de " + cartoes.length + " espécies.";
      }
    }

    if (vazio) {
      vazio.hidden = visiveis !== 0;
    }

    if (limpar) {
      limpar.hidden = busca === "" && categoriaAtual === "todas";
    }
  }

  // Evento de digitação
  campo.addEventListener("input", atualizar);

  // Evento de clique nos botões de categoria
  botoes.forEach(function (botao) {
    botao.addEventListener("click", function () {
      categoriaAtual = botao.dataset.categoria;
      botoes.forEach(function (outro) {
        outro.setAttribute("aria-pressed", String(outro === botao));
      });
      atualizar();
    });
  });

  if (limpar) {
    limpar.addEventListener("click", function () {
      campo.value = "";
      categoriaAtual = "todas";
      botoes.forEach(function (botao) {
        botao.setAttribute("aria-pressed", String(botao.dataset.categoria === "todas"));
      });
      atualizar();
      campo.focus();
    });
  }

  atualizar();
}

/* ---------------------------------------------------------------------
   4. CALCULADORA DE ÁREA BASAL (manejo.html)
   g = (π × DAP²) / 40 000, com DAP em cm e g em m².
   --------------------------------------------------------------------- */
function iniciarCalculadora() {
  const formulario = document.getElementById("form-calculadora");
  if (!formulario) {
    return;
  }

  const campoDap = document.getElementById("dap");
  const campoQtd = document.getElementById("arvores");
  const erroDap = document.getElementById("erro-dap");
  const erroQtd = document.getElementById("erro-arvores");
  const painel = document.getElementById("resultado-calculo");
  const saidaG = document.getElementById("calc-g");
  const saidaTotal = document.getElementById("calc-total");
  const saidaParecer = document.getElementById("calc-parecer");

  function marcarErro(campo, aviso, mensagem) {
    campo.setAttribute("aria-invalid", "true");
    if (aviso) {
      aviso.textContent = mensagem;
    }
  }

  function limparErro(campo, aviso) {
    campo.removeAttribute("aria-invalid");
    if (aviso) {
      aviso.textContent = "";
    }
  }

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const dap = paraNumero(campoDap.value);
    const quantidade = campoQtd.value.trim() === "" ? 1 : paraNumero(campoQtd.value);
    let valido = true;

    // Validação do DAP: precisa ser número entre 1 e 500 cm
    if (Number.isNaN(dap) || dap <= 0 || dap > 500) {
      marcarErro(campoDap, erroDap, "Digite um DAP válido, maior que 0 e de no máximo 500 cm.");
      valido = false;
    } else {
      limparErro(campoDap, erroDap);
    }

    // Validação da quantidade: número inteiro entre 1 e 100 000
    if (
      Number.isNaN(quantidade) ||
      quantidade < 1 ||
      quantidade > 100000 ||
      quantidade !== Math.floor(quantidade)
    ) {
      marcarErro(campoQtd, erroQtd, "Informe um número inteiro de árvores entre 1 e 100 000.");
      valido = false;
    } else {
      limparErro(campoQtd, erroQtd);
    }

    if (!valido) {
      painel.hidden = true;
      return;
    }

    // Cálculo da área basal de uma árvore e do total
    const areaBasal = (Math.PI * dap * dap) / 40000;
    const total = areaBasal * quantidade;

    saidaG.textContent = formatar(areaBasal, 4); // o "m²" já está no HTML
    saidaTotal.textContent =
      "Com " + quantidade + (quantidade === 1 ? " árvore" : " árvores") +
      ", a área basal total é de " + formatar(total, 3) + " m².";

    // Condição: compara com o diâmetro mínimo padrão de corte
    if (dap >= 50) {
      saidaParecer.textContent =
        "O DAP atinge o diâmetro mínimo padrão de 50 cm. O corte ainda depende das " +
        "outras regras do plano de manejo, como manter 10% das árvores de cada espécie.";
    } else {
      saidaParecer.textContent =
        "O DAP está abaixo do diâmetro mínimo padrão de 50 cm: a árvore não pode " +
        "ser cortada apenas por esse critério.";
    }

    painel.hidden = false;
  });

  // O botão Limpar apaga erros e resultado
  formulario.addEventListener("reset", function () {
    limparErro(campoDap, erroDap);
    limparErro(campoQtd, erroQtd);
    painel.hidden = true;
  });

  // Ao digitar novamente, o erro do campo desaparece
  campoDap.addEventListener("input", function () {
    limparErro(campoDap, erroDap);
  });

  campoQtd.addEventListener("input", function () {
    limparErro(campoQtd, erroQtd);
  });
}

/* ---------------------------------------------------------------------
   5. VALIDAÇÃO E ENVIO DO FORMULÁRIO DE CONTATO (contato.html)
   --------------------------------------------------------------------- */
function iniciarContato() {
  const formulario = document.getElementById("form-contato");
  if (!formulario) {
    return;
  }

  const retorno = document.getElementById("retorno");
  const campoMensagem = document.getElementById("mensagem");
  const contador = document.getElementById("contador-mensagem");

  // Cada campo tem uma regra e uma mensagem própria
  const regras = [
    {
      id: "nome",
      erro: "Informe seu nome (mínimo de 3 letras).",
      teste: function (campo) { return campo.value.trim().length >= 3; }
    },
    {
      id: "email",
      erro: "Informe um e-mail válido, como nome@exemplo.com.",
      teste: function (campo) { return /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(campo.value.trim()); }
    },
    {
      id: "assunto",
      erro: "Escolha um assunto.",
      teste: function (campo) { return campo.value !== ""; }
    },
    {
      id: "mensagem",
      erro: "Escreva pelo menos 10 caracteres.",
      teste: function (campo) { return campo.value.trim().length >= 10; }
    },
    {
      id: "termos",
      erro: "Marque a concordância para continuar.",
      teste: function (campo) { return campo.checked; }
    }
  ];

  function validar(regra) {
    const campo = document.getElementById(regra.id);
    const aviso = document.getElementById("erro-" + regra.id);
    const valido = regra.teste(campo);

    campo.setAttribute("aria-invalid", String(!valido));
    if (aviso) {
      aviso.textContent = valido ? "" : regra.erro;
    }
    return valido;
  }

  function atualizarContador() {
    if (contador && campoMensagem) {
      contador.textContent = campoMensagem.value.length + " de 500 caracteres";
    }
  }

  formulario.addEventListener("submit", function (evento) {
    evento.preventDefault();
    let primeiroInvalido = null;

    // Repetição: confere um campo por vez
    regras.forEach(function (regra) {
      const valido = validar(regra);
      if (!valido && !primeiroInvalido) {
        primeiroInvalido = document.getElementById(regra.id);
      }
    });

    if (primeiroInvalido) {
      retorno.textContent = "Corrija os campos indicados antes de enviar.";
      retorno.classList.add("alerta");
      retorno.classList.remove("sucesso");
      primeiroInvalido.focus();
      return;
    }

    const nome = document.getElementById("nome").value.trim();
    const botaoEnviar = formulario.querySelector('button[type="submit"]');
    const dados = new FormData(formulario);
    dados.set("_replyto", document.getElementById("email").value.trim());

    if (botaoEnviar) {
      botaoEnviar.disabled = true;
      botaoEnviar.textContent = "Enviando...";
    }

    retorno.textContent = "Enviando sua mensagem...";
    retorno.classList.remove("alerta", "sucesso");

    fetch("https://formsubmit.co/ajax/junior.almeidaxv@gmail.com", {
      method: "POST",
      headers: {
        "Accept": "application/json"
      },
      body: dados
    })
      .then(function (resposta) {
        if (!resposta.ok) {
          throw new Error("Falha ao enviar");
        }
        return resposta.json();
      })
      .then(function (resultado) {
        if (
          resultado.success === true ||
          resultado.success === "true" ||
          resultado.success === "message sent"
        ) {
          formulario.reset();
          atualizarContador();
          retorno.textContent =
            "Obrigado, " + nome + "! Sua mensagem foi enviada para " +
            "junior.almeidaxv@gmail.com.";
          retorno.classList.add("sucesso");
          retorno.classList.remove("alerta");
        } else {
          throw new Error("Resposta inesperada do serviço");
        }
      })
      .catch(function () {
        retorno.textContent =
          "Não foi possível enviar agora. Tente novamente em alguns instantes.";
        retorno.classList.add("alerta");
        retorno.classList.remove("sucesso");
      })
      .finally(function () {
        if (botaoEnviar) {
          botaoEnviar.disabled = false;
          botaoEnviar.textContent = "Enviar mensagem";
        }
      });
  });

  // Ao digitar, a mensagem antiga some e o erro do campo é limpo
  formulario.addEventListener("input", function (evento) {
    const campo = evento.target;
    if (campo.id) {
      const aviso = document.getElementById("erro-" + campo.id);
      if (aviso) {
        aviso.textContent = "";
      }
      campo.removeAttribute("aria-invalid");
    }
    retorno.textContent = "";
    retorno.classList.remove("alerta", "sucesso");
    atualizarContador();
  });

  // O botão Limpar também apaga mensagens e erros
  formulario.addEventListener("reset", function () {
    formulario.querySelectorAll(".erro").forEach(function (aviso) {
      aviso.textContent = "";
    });
    formulario.querySelectorAll("[aria-invalid]").forEach(function (campo) {
      campo.removeAttribute("aria-invalid");
    });
    retorno.textContent = "";
    retorno.classList.remove("alerta", "sucesso");
    atualizarContador();
  });

  atualizarContador();
}

/* ---------------------------------------------------------------------
   6. BOTÃO DE RETORNO AO TOPO
   Aparece depois que o visitante rola a página.
   --------------------------------------------------------------------- */
function iniciarVoltarTopo() {
  const botao = document.getElementById("voltar-topo");
  if (!botao) {
    return;
  }

  function verificarRolagem() {
    botao.classList.toggle("visivel", window.scrollY > 480);
  }

  window.addEventListener("scroll", verificarRolagem, { passive: true });
  verificarRolagem();
}

/* ---------------------------------------------------------------------
   INICIALIZAÇÃO
   O arquivo é carregado com "defer", mas a verificação garante que tudo
   funcione mesmo se o script for movido de lugar.
   --------------------------------------------------------------------- */
function iniciarTudo() {
  iniciarMenu();
  iniciarVideo();
  iniciarFiltro();
  iniciarCalculadora();
  iniciarContato();
  iniciarVoltarTopo();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciarTudo);
} else {
  iniciarTudo();
}
