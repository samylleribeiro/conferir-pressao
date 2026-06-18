// VERIFICA SE TEM ITEM SALVO
let pressaoSalva = localStorage.getItem("ultimaPressao");
let modoSalvo = localStorage.getItem("modoEscuro");

// 1. Primeiro aplica o Modo Escuro ou Claro para preparar o terreno
if (modoSalvo === "ativado") {
    document.body.classList.add("dark-mode");
    document.getElementById("btn-noturno").innerText = "☀️";
}

// 2. Depois recupera o resultado e aplica a cor de fundo certa de acordo com o histórico!
if (pressaoSalva) {
    let resultado = document.getElementById("resultado");
    resultado.innerHTML = pressaoSalva;
    document.querySelector('.container-resultado').style.display = 'block';

    // Olha o que estava salvo no texto e chama a função de estilo correspondente
 if (pressaoSalva.includes("✅") || pressaoSalva.includes("🟢")) {
        estiloSaude();
    } else if (pressaoSalva.includes("🟡")) {
        estiloAlerta();
    } else if (pressaoSalva.includes("🚨") || pressaoSalva.includes("❌") || pressaoSalva.includes("🔴") || pressaoSalva.includes("🟠")) {
        estiloErroPerigo();
    } else {
        estiloPressaoBaixa();
    }
}
// Função para conferir o trigliceridio
function pressaoArterial() {
    // Pega o valor do input
    let sistolica = document.getElementById('sistolica').value.trim();
    let diastolica = document.getElementById('diastolica').value.trim();
    let resultado = document.getElementById('resultado');
   
    // Transforma para número para fazer as validações
    let sist = Number(sistolica);
    let diast = Number(diastolica);

    // verefica se  o campo está vazio OU se não for um número válido (como letras ou apenas o sinal de '-')
    if (sistolica === "" || isNaN(sist) || diastolica === "" || isNaN(diast)) {
        resultado.innerHTML = "Por favor, insira valores válidos para conferir a pressão arterial! ❌";
        estiloErroPerigo();
        return;
    }
    
    if (sist <= 0 || diast <= 0) {
        resultado.innerHTML = "Os valores da pressão arterial sistolica ou da diastolica, certamente não é zero! ❌";
        estiloErroPerigo();
        return;
    }
    
    // LIMPA O ESTILO DE ERRO CASO TENHA SIDO APLICADO ANTERIORMENTE
    document.body.style.backgroundColor = "";
    resultado.style.color = "";

    // conferir o pressão arterial e exibir o resultado
    // crise
    if (sist >= 180 || diast >= 120) {
        resultado.innerHTML = `Pressão Arterial = <strong>${sist}/${diast}</strong> <br> <strong>CRISE HIPERTENSIVA </strong> 🚨!`;
        estiloErroPerigo();       
    }
    // hipertenção estagio 2 
    else if (sist >= 140 || diast >= 90) {
        resultado.innerHTML = `Pressão Arterial = <strong>${sist}/${diast}</strong> <br> <strong>Hipertensão estágio 2</strong> 🔴!`;
        estiloErroPerigo(); 
    }
    // hipertenção estagio 1 
    else if (((sist >= 130 && sist <= 139) || (diast >= 80 && diast <= 89))){
        resultado.innerHTML = `Pressão Arterial = <strong>${sist}/${diast}</strong> <br> <strong>Hipertensão estágio 1</strong> 🟠!`;
        estiloErroPerigo(); 
    }
    // elevada
    else if (sist >= 120 && sist <= 129 && diast < 80){
        resultado.innerHTML = `Pressão Arterial = <strong>${sist}/${diast}</strong> <br> <strong>Pressão Elevada</strong> 🟡!`;
        estiloAlerta();
    }
    //  Normal
    else if (sist >= 90 && sist < 120 && diast >= 60 && diast < 80) {
        resultado.innerHTML = `Pressão Arterial = <strong>${sist}/${diast}</strong> <br> <strong>Pressão Normal 🟢 ✅</strong>`;
        estiloSaude();
    }       
    //  Baixa (O que sobrou abaixo disso, cai na hipotensão)
    else if (sist < 90 || diast < 60) {
        resultado.innerHTML = `Pressão Arterial = <strong>${sist}/${diast}</strong> <br> <strong>Pressão Baixa - Hipotensão 🔵</strong>`;
        estiloPressaoBaixa(); 
    }
    // ❌ Erro (O que sobrou é uma combinação impossível ou inconclusiva)
    else {
        resultado.innerHTML = `Os valores inseridos (${sist}/${diast}) parecem inconsistentes. Por favor, verifique a medição! ❌`;
        estiloErroPerigo();
    }

     // A caixinha aparece no resultado
        document.querySelector('.container-resultado').style.display = 'block';
     // Salva o resultado no localStorage
     localStorage.setItem("ultimaPressao", resultado.innerHTML);
}
// funções auxiliares para os estilo de saúde, alerta e erroPerigo
// função auxiliar para erro ou perigo()
function estiloErroPerigo() {
    let resultado = document.getElementById("resultado");    
        if (document.body.classList.contains("dark-mode")) {
            document.body.style.backgroundColor = "#2d1a1a"; // Fundo vinho escuro
            resultado.style.color = "#ff8a80"; // Vermelho pastel
        } else {
            document.body.style.backgroundColor = "#ffebee"; // Fundo rosa claro
            resultado.style.color = "#c62828"; // Vermelho escuro
        } 
        
        // A caixinha aparece no resultado
        document.querySelector('.container-resultado').style.display = 'block';
        // Foca o cursor no primeiro campo para facilitar a correção
        document.getElementById('sistolica').focus();
}
// função auxiliar para saúde (pressão normal)
function estiloSaude() {
    let resultado = document.getElementById("resultado");    
    if (document.body.classList.contains("dark-mode")) {
        document.body.style.backgroundColor = "#1a2e1a"; // Fundo verde escuro confortável
        resultado.style.color = "#a5d6a7"; // Verde pastel claro
    } else {
        document.body.style.backgroundColor = "#e8f5e9"; // Fundo verde bem clarinho
        resultado.style.color = "#2e7d32"; // Verde escuro
    } 
    // confeti para comemorar saúde(pressão normal)
    confetti({
        particleCount: 150,  // Quantidade de confetes
        spread: 80,          // O quanto eles vão se espalhar para os lados
        origin: { y: 0.6 }   // De onde eles vão sair na tela (0.6 é perto dos botões)
    });
}
// função para alerta()
function estiloAlerta() {
    let resultado = document.getElementById("resultado");    
    if (document.body.classList.contains("dark-mode")) {
        document.body.style.backgroundColor = "#2d2410"; // Amarelo/âmbar escuro
        resultado.style.color = "#ffe082"; // Amarelo pastel
    } else {
        document.body.style.backgroundColor = "#fffde7"; // Amarelo bem clarinho
        resultado.style.color = "#f57c00"; // Laranja escuro para leitura
    } 
}
// função para pressão baixa
function estiloPressaoBaixa() {
    let resultado = document.getElementById("resultado");    
    if (document.body.classList.contains("dark-mode")) {
        document.body.style.backgroundColor = "#0d233a"; // Azul escuro confortável
        resultado.style.color = "#90caf9"; // Azul claro pastel
    } else {
        document.body.style.backgroundColor = "#e3f2fd"; // Azul bem clarinho
        resultado.style.color = "#1565c0"; // Azul escuro para leitura
    } 
}
// função para limpar
function limpar() {
    let resultado = document.getElementById("resultado");
    document.getElementById("diastolica").value = "";
    document.getElementById("sistolica").value = "";
    resultado.innerHTML = "";
    document.body.style.backgroundColor = "";
    resultado.style.color = "";
    localStorage.removeItem("ultimaPressao");
    document.getElementById('sistolica').focus();
    document.querySelector('.container-resultado').style.display = 'none';
}
// função para modo noturno
function toggleDarkMode() {
    document.body.classList.add("com-transicao");
    document.body.classList.toggle("dark-mode");
    
    let botao = document.getElementById("btn-noturno");   
    let resultado = document.getElementById("resultado");

    if (document.body.classList.contains("dark-mode")) {
        botao.innerText = "☀️"; 
        localStorage.setItem("modoEscuro", "ativado");
        
    if (resultado.innerText.includes("❌") || resultado.innerText.includes("Por favor") || resultado.innerText.includes("🚨") || resultado.innerText.includes("🔴") || resultado.innerText.includes("🟠")) {
    document.body.style.backgroundColor = "#2d1a1a"; // Fundo vinho (Perigo/Alterado)
    resultado.style.color = "#ff8a80"; 
} else if (resultado.innerText.includes("Parabéns") || resultado.innerText.includes("Normal")) {
    document.body.style.backgroundColor = "#1a2e1a"; // Fundo verde
    resultado.style.color = "#a5d6a7"; 
} else if (resultado.innerText.includes("🟡") ) {
    document.body.style.backgroundColor = "#2d2410"; // Fundo amarelo
    resultado.style.color = "#ffe082"; 
}  else if (resultado.innerText.includes("🔵") ) {
    document.body.style.backgroundColor = "#0d233a"; // Fundo azul
    resultado.style.color = "#90caf9"; 
   } 
}
 else {
        botao.innerText = "🌙"; 
        localStorage.setItem("modoEscuro", "desativado");
        
     if (resultado.innerText.includes("❌") || resultado.innerText.includes("Por favor") || resultado.innerText.includes("🚨") || resultado.innerText.includes("🔴")  || resultado.innerText.includes("🟠")) {
            document.body.style.backgroundColor = "#ffebee"; // Fundo rosa claro
            resultado.style.color = "#c62828";            
        } else if (resultado.innerText.includes("Parabéns") || resultado.innerText.includes("Normal")) {
            document.body.style.backgroundColor = "#e8f5e9"; // Fundo verde claro
            resultado.style.color = "#2e7d32"; 
        } else if (resultado.innerText.includes("🟡")  ) {
            document.body.style.backgroundColor = "#fffde7"; // Fundo amarelo claro
            resultado.style.color = "#f57c00"; 
        }else if (resultado.innerText.includes("🔵")  ) {
            document.body.style.backgroundColor = "#e3f2fd"; // Fundo azul claro
            resultado.style.color = "#1565c0"; 
        }
    }
}