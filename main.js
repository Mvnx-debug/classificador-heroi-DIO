const vitorias = 21;
const derrotas = 3;

function calcularRanked(vitorias, derrotas) {
    const pontos = vitorias - derrotas;
    return pontos;
}

function determinarRank(pontos) {
    if (pontos <= 10) {
        return "Ferro";
    }
    else if (pontos > 10 && pontos <= 20) {
        return "Bronze";
    }
    else if (pontos >= 21 && pontos <= 50) {
        return "Prata";
    }
    else if (pontos >= 51 && pontos <= 80) {
        return "Ouro";
    }
    else if (pontos >= 81 && pontos <= 90) {
        return "Diamante";
    }
    else if (pontos >= 91 && pontos <= 100) {
        return "Lendário";
    }
    else {
        return "Imortal";
    }
}

// Execução correta
const pontos = calcularRanked(vitorias, derrotas);
const rank = determinarRank(pontos);

console.log(`O Player tem de saldo de ${pontos} está no elo de ${rank}`);

