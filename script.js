//1.ESTRUTURAS CONDICIONAIS(IF/ELSE/ELSE IF)

//Atividade 1- Verificar se a pessoa é maior ou menor de idade
let idades = prompt("Qual é a sua idade?");
if (idades === null) {
    alert("Operação cancelada.");
} else {
    const idade = Number(idades.trim());
    if (!Number.isFinite(idade) || idade < 0) {
        alert("Idade inválida. Informe um número não negativo.");
    } else if (idade >= 18) {
        alert("Você é maior de idade.");
    } else {
        alert("Você é menor de idade.");
    }
}

//Atividade 2- Verificar se o número é positivo, negativo ou zero
let numeros = prompt("Digite um número:");
if (numeros === null) {
    alert("Operação cancelada.");
} else {
    const numero = Number(numeros.trim());
    if (!Number.isFinite(numero)) {
        alert("Número inválido. Informe um número válido.");
    }
    else if (numero > 0) {
        alert("O número é positivo.");
    }
    else if (numero < 0) {
        alert("O número é negativo.");
    }   
    else {
        alert("O número é zero.");
    }
}

//Atividade 3-  Receba um número e informe se ele é par ou ímpar.
let valores = prompt("Digite um número:");
if (valores === null) {
    alert("Operação cancelada.");
} else {
    const valor = Number(valores.trim());
    if (!Number.isFinite(valor)) {
        alert("Número inválido. Informe um número válido.")
    } else if (valor % 2 === 0) {
        alert("O número é par.");
    } else {
        alert("O número é ímpar.");
    }
}

//Atividade 4-  Receba duas notas, calcule a média e exiba:
let notas1 = prompt("Digite a primeira nota:");
if (notas1 === null) {
    alert("Operação cancelada.");
} else {
    const nota1 = Number(notas1.trim());
    let notas2 = prompt("Digite a segunda nota:");
    if (notas2 === null) {
        alert("Operação cancelada.");
    }
    else {
        const nota2 = Number(notas2.trim());
        if (!Number.isFinite(nota1) || !Number.isFinite(nota2) || nota1 < 0 || nota1 > 10 || nota2 < 0 || nota2 > 10) {
            alert("Nota inválida. Informe notas entre 0 e 10.");
        } else {
            const media = (nota1 + nota2) / 2;
            if (media >= 7) {
                alert("Aprovado");
            } else if (media >= 5) {
                alert("Recuperação");
            }
            else {
                alert("Reprovado");
            }
        }
    }
}


//2. ESTRUTURAS DE REPETIÇÃO (while)

//Atividade 1 -  Crie um contador regressivo de 10 até 0, mostrando um número por linha.
let contador = 10;
while (contador >= 0) {
    console.log(contador);
    contador--;
}

//Atividade 2 -  Crie um programa que peça usuário e senha até que o usuário digite corretamente:
let usuarioCorreto = "admin";
let senhaCorreta = "senha123";
let usuarioInput;
let senhaInput;
do {
    usuarioInput = prompt("Digite o usuário:");
    if (usuarioInput === null) {
        alert("Operação cancelada.");
        break;
    }
    senhaInput = prompt("Digite a senha:");
    if (senhaInput === null) {
        alert("Operação cancelada.");
        break;
    }
    if (usuarioInput !== usuarioCorreto || senhaInput !== senhaCorreta) {
        alert("Usuário ou senha incorretos. Tente novamente.");
    }
} while (usuarioInput !== usuarioCorreto || senhaInput !== senhaCorreta);
if (usuarioInput === usuarioCorreto && senhaInput === senhaCorreta) {
    alert("Login bem-sucedido!");
}

//Atividade 3 -  Leia vários números e some-os. O programa deve parar quando o usuário digitar 0, e mostrar a soma final.
let soma = 0;
let numeroInput;
do {
    let numeroStr = prompt("Digite um número (ou 0 para parar):");
    if (numeroStr === null) {
        alert("Operação cancelada.");
        break;
    }
    numeroInput = Number(numeroStr.trim());
    if (!Number.isFinite(numeroInput)) {
        alert("Número inválido. Informe um número válido.");
    } else {
        soma += numeroInput;
    }
} while (numeroInput !== 0);
if (numeroInput === 0) {
    alert("A soma final é: " + soma);
}


//3. ESTRUTURAS DE REPETIÇÃO (for)

//Atividade 1 -  Peça um número e exiba sua tabuada de 1 a 10.
let numeroTabuadaStr = prompt("Digite um número para ver a tabuada:");
if (numeroTabuadaStr === null) {
    alert("Operação cancelada.");
} else {
    const numeroTabuada = Number(numeroTabuadaStr.trim());

    if (!Number.isFinite(numeroTabuada)) {
        alert("Número inválido. Informe um número válido.");
    }
    else {
        for (let i = 1; i <= 10; i++) {
            console.log(numeroTabuada + " x " + i + " = " + (numeroTabuada * i));
        }
    }
}

//Atividade 2 -  Some todos os números pares de 1 a 50 e exiba o resultado.
let somaPares = 0;
for (let i = 1; i <= 50; i++) {
    if (i % 2 === 0) {
        somaPares += i;
    }
}
console.log("A soma de todos os números pares de 1 a 50 é: " + somaPares);

//Atividade 3 -   Peça uma palavra e conte quantas vogais há nela.
let palavra = prompt("Digite uma palavra:");
if (palavra === null) {
    alert("Operação cancelada.");
} else {
    const vogais = "aeiouAEIOU";
    let contadorVogais = 0;
    for (let i = 0; i < palavra.length; i++) {
        if (vogais.includes(palavra[i])) {
            contadorVogais++;
        }
    }
    alert("A palavra '" + palavra + "' tem " + contadorVogais + " vogais.");
}

//Atividade 4 -  Peça 5 nomes e exiba-os em ordem alfabética.
let nomes = [];
for (let i = 0; i < 5; i++) {
    let nome = prompt("Digite o nome " + (i + 1) + ":");
    if (nome === null) {
        alert("Operação cancelada.");
        break;
    }
    nomes.push(nome.trim());
}
if (nomes.length === 5) {
    nomes.sort();
    alert("Nomes em ordem alfabética:\n" + nomes.join("\n"));
}


//4.ENTRADA DE DADOS(COM PROMPT)

//Atividade 1 -  Peça o nome, idade e cidade, e mostre a mensagem:
let nomePessoa = prompt("Digite seu nome:");
if (nomePessoa === null) {
    alert("Operação cancelada.");
}
else {
    let idadePessoaStr = prompt("Digite sua idade:");
    if (idadePessoaStr === null) {
        alert("Operação cancelada.");
    }   
    else {
        const idadePessoa = Number(idadePessoaStr.trim());
        if (!Number.isFinite(idadePessoa) || idadePessoa < 0) {
            alert("Idade inválida. Informe um número não negativo.");
        } else {
            let cidadePessoa = prompt("Digite sua cidade:");
            if (cidadePessoa === null) {
                alert("Operação cancelada.");
            }
            else {
                alert("Olá, " + nomePessoa + "! Você tem " + idadePessoa + " anos e mora em " + cidadePessoa + ".");
            }   
        }
    }
}

//Atividade 2 -  Leia dois números e exiba:Soma,Subtração,Multiplicação e Divisão.
let num1Str = prompt("Digite o primeiro número:");
if (num1Str === null) {
    alert("Operação cancelada.");
} else {
    const num1 = Number(num1Str.trim());
    let num2Str = prompt("Digite o segundo número:");
    if (num2Str === null) {
        alert("Operação cancelada.");
    }
    else {
        const num2 = Number(num2Str.trim());
        if (!Number.isFinite(num1) || !Number.isFinite(num2)) {
            alert("Número inválido. Informe números válidos.");
        } else {
            const soma = num1 + num2;
            const subtracao = num1 - num2;
            const multiplicacao = num1 * num2;
            let divisao;
            if (num2 !== 0) {
                divisao = num1 / num2;
            }
            else {
                divisao = "Indefinida (divisão por zero)";
            }
            alert("Soma: " + soma + "\nSubtração: " + subtracao + "\nMultiplicação: " + multiplicacao + "\nDivisão: " + divisao);
        }
    }
}


//5.Operadores aritmeticos

//Atividade 1 -  Peça três números e mostre a média aritmética.
let numeroA1Str = prompt("Digite o primeiro número:");
if (numeroA1Str === null) {
    alert("Operação cancelada.");
} else {
    const numeroA1 = Number(numeroA1Str.trim());
    let numeroA2Str = prompt("Digite o segundo número:");
    if (numeroA2Str === null) {
        alert("Operação cancelada.");
    }
    else {
        const numeroA2 = Number(numeroA2Str.trim());
        let numeroA3Str = prompt("Digite o terceiro número:");
        if (numeroA3Str === null) {
            alert("Operação cancelada.");
        }
        else {
            const numeroA3 = Number(numeroA3Str.trim());
            if (!Number.isFinite(numeroA1) || !Number.isFinite(numeroA2) || !Number.isFinite(numeroA3)) {
                alert("Número inválido. Informe números válidos.");
            }
            else {
                const mediaAritmetica = (numeroA1 + numeroA2 + numeroA3) / 3;
                alert("A média aritmética é: " + mediaAritmetica);
            }
        }
    }
}

//Atividade 2 -   Peça a base e a altura e mostre a área de um triângulo (área = base × altura / 2).
let baseStr = prompt("Digite a base do triângulo:");
if (baseStr === null) {
    alert("Operação cancelada.");
} else {
    const base = Number(baseStr.trim());
    let alturaStr = prompt("Digite a altura do triângulo:");
    if (alturaStr === null) {
        alert("Operação cancelada.");
    }
    else {
        const altura = Number(alturaStr.trim());
        if (!Number.isFinite(base) || !Number.isFinite(altura) || base < 0 || altura < 0) {
            alert("Valor inválido. Informe números não negativos.");
        }
        else {
            const area = (base * altura) / 2;
            alert("A área do triângulo é: " + area);
        }
    }
}   

//Atividade 3 -  Peça o valor de um produto e o percentual de desconto, e calcule o valor final com desconto.
let valorProdutoStr = prompt("Digite o valor do produto:");
if (valorProdutoStr === null) {
    alert("Operação cancelada.");
}
else {
    const valorProduto = Number(valorProdutoStr.trim());
    let percentualDescontoStr = prompt("Digite o percentual de desconto:");
    if (percentualDescontoStr === null) {
        alert("Operação cancelada.");
    }
    else {
        const percentualDesconto = Number(percentualDescontoStr.trim());
        if (!Number.isFinite(valorProduto) || !Number.isFinite(percentualDesconto) || valorProduto < 0 || percentualDesconto < 0 || percentualDesconto > 100) {
            alert("Valor inválido. Informe valores não negativos e percentual entre 0 e 100.");
        }
        else {
            const valorDesconto = (valorProduto * percentualDesconto) / 100;
            const valorFinal = valorProduto - valorDesconto;
            alert("O valor final com desconto é: " + valorFinal);
        }
    }
}

//6.Operadores lógicos

//Atividade 1 -  Peça a idade e se a pessoa tem carteirinha de estudante (S/N).Ela pode entrar se: idade < 18 ou tiver carteirinha.
let idadeEntradaStr = prompt("Digite sua idade:");
if (idadeEntradaStr === null) {
    alert("Operação cancelada.");
} else {
    const idadeEntrada = Number(idadeEntradaStr.trim());
    let carteirinha = prompt("Você tem carteirinha de estudante? (S/N):");
    if (carteirinha === null) {
        alert("Operação cancelada.");
    }
    else {
        carteirinha = carteirinha.trim().toUpperCase();
        if (!Number.isFinite(idadeEntrada) || idadeEntrada < 0 || (carteirinha !== "S" && carteirinha !== "N")) {
            alert("Entrada inválida. Informe uma idade não negativa e responda S ou N para a carteirinha.");
        }
        else if (idadeEntrada < 18 || carteirinha === "S") {
            alert("Você pode entrar.");
        }
        else {
            alert("Você não pode entrar.");
        }
    }
}

//Atividade 2 -   Peça média e frequência (%).O aluno está aprovado se: média ≥ 7 e frequência ≥ 75%.
let mediaAlunoStr = prompt("Digite a média do aluno:");
if (mediaAlunoStr === null) {
    alert("Operação cancelada.");
} else {
    const mediaAluno = Number(mediaAlunoStr.trim());
    let frequenciaStr = prompt("Digite a frequência do aluno (%):");
    if (frequenciaStr === null) {
        alert("Operação cancelada.");
    }
    else {
        const frequencia = Number(frequenciaStr.trim());
        if (!Number.isFinite(mediaAluno) || !Number.isFinite(frequencia) || mediaAluno < 0 || mediaAluno > 10 || frequencia < 0 || frequencia > 100) {
            alert("Valor inválido. Informe uma média entre 0 e 10 e frequência entre 0 e 100.");
        }
        else if (mediaAluno >= 7 && frequencia >= 75) {
            alert("Aluno aprovado.");
        }
        else {
            alert("Aluno reprovado.");
        }
    }
}

//Atividade 3 -  O usuário deve ser "admin" e a senha "1234". Se errar qualquer um, exibir “Acesso negado”
let usuarioAcesso = prompt("Digite o usuário:");
if (usuarioAcesso === null) {
    alert("Operação cancelada.");
} else {
    let senhaAcesso = prompt("Digite a senha:");
    if (senhaAcesso === null) {
        alert("Operação cancelada.");
    }
    else {
        if (usuarioAcesso === "admin" && senhaAcesso === "1234") {
            alert("Acesso concedido.");
        }
        else {
            alert("Acesso negado.");
        }
    }
}

// 7.Desafio Integrador
//Crie um programa que peça o nome e 3 notas de cada aluno (5 alunos).Para cada aluno, calcule a média e diga se foi aprovado (média ≥ 7).No final, mostre:Quantos alunos foram aprovados A maior média da turma A menor média da turma.
let totalAlunos = 5;
let alunosAprovados = 0;
let maiorMedia = -Infinity;
let menorMedia = Infinity;
for (let i = 0; i < totalAlunos; i++) {
    let nomeAluno = prompt("Digite o nome do aluno " + (i + 1) + ":");
    if (nomeAluno === null) {
        alert("Operação cancelada.");
        break;
    }
    let somaNotas = 0;
    for (let j = 0; j < 3; j++) {
        let notaStr = prompt("Digite a nota " + (j + 1) + " do aluno " + nomeAluno + ":");
        if (notaStr === null) {
            alert("Operação cancelada.");
            break;
        }
        const nota = Number(notaStr.trim());
        if (!Number.isFinite(nota) || nota < 0 || nota > 10) {
            alert("Nota inválida. Informe uma nota entre 0 e 10.");
            j--;
        }
        else {
            somaNotas += nota;
        }
    }
    const mediaAluno = somaNotas / 3;
    if (mediaAluno >= 7) {
        alunosAprovados++;
    }
    if (mediaAluno > maiorMedia) {
        maiorMedia = mediaAluno;
    }
    if (mediaAluno < menorMedia) {
        menorMedia = mediaAluno;
    }
}
alert("Total de alunos aprovados: " + alunosAprovados + "\nMaior média da turma: " + maiorMedia + "\nMenor média da turma: " + menorMedia);