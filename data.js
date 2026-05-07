let argumentos = process.argv.slice(2);
let dia = parseInt(argumentos[0]);
let mes = parseInt(argumentos[1]);
let ano = parseInt(argumentos[2]);

if(dia <= 0 || mes <= 0 || ano <= 0) {
    console.log("Data inválida, informe uma data correta maior do que zero!");
}
else if (dia > 31) {
    console.log("Data inválida: o dia deve ser um valor entre 1 e 31.")
}
else if(mes > 12) { 
    console.log("Data inválida: o mês deve ser um valor entre 1 e 12.")
}
else if(ano > 2026) { 
    console.log("Data inválida: o ano deve ser um valor entre 1 e 2026.")
}
else if((mes == 4 || mes == 6 || mes == 9 || mes == 11) && dia > 30) {
    console.log("Data inválida: o dia deve ser um valor entre 1 e 30.")
}
else if((mes == 2) && dia > 28) {
    console.log("Data inválida: o dia deve ser um valor entre 1 e 28.")
}
else {
    console.log("Data válida:Dia:", dia, "Mês:", mes, "Ano:", ano);
}
