function classificarIMC(peso, alturaCm) {

  
    if (peso <= 0 || alturaCm <= 0) {
        return null;
    }

    let altura = alturaCm / 100; // converte para metros


    let imc = Number((peso / (altura * altura)).toFixed(2));

    let faixa;

    switch (true) {
        case (imc < 18.5):
            faixa = "Abaixo do peso";
            break;

        case (imc < 25):
            faixa = "Peso normal";
            break;

        case (imc < 30):
            faixa = "Sobrepeso";
            break;

        default:
            faixa = "Obesidade";
    }

    return { imc: imc, faixa: faixa };
}
