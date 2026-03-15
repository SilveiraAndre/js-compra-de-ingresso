
let ingressos = [{
        id: 1,
        nome: 'pista',
        qtd: 100
    },
    {
        id: 2,
        nome: 'cadeira superior', 
        qtd: 200
    }, 
    {
        id: 3,
        nome: 'cadeira inferior',
        qtd: 400
    }
];

function comprar() {

    // quantidade inserida pelo usuario: 
    let quantidade = parseInt(document.getElementById('qtd').value);
    // ingresso selecionado pelo usuario: 
    let tipoSelecionado = document.getElementById('tipo-ingresso').value;
    let ingresso = ingressos[tipoSelecionado - 1];

    if (quantidade <= ingresso.qtd) {
        ingresso.qtd = ingresso.qtd - quantidade;
        atualizarDisplay();
        
    } else {
        alert('insira uma quantidade valida.')
    }

}

function atualizarDisplay(){
    document.getElementById('qtd-pista').innerHTML = ingressos[0].qtd;
    document.getElementById('qtd-superior').innerHTML = ingressos[1].qtd;
    document.getElementById('qtd-inferior').innerHTML = ingressos[2].qtd;
}