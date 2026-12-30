
const alunosInicias = [
    {id:1,
    nome: 'Ray do Nascimento',
    dataNascimento: '06/01/1996',
    telefone: '(84)99454-0573',
    graduacao:'Faixa Preta',
    mensalidade:'R$ 90.00',
    vencimento: '10',
    statusPagamento:'',
    presencas:['26/11/2026']

    },

    {id:2,
    nome: 'Gerlania Gomes',
    dataNascimento: '24/02/1996',
    telefone: '(84)99454-0573',
    graduacao:'Faixa Preta',
    mensalidade:'R$ 90.00',
    vencimento: '10',
    statusPagamento:'',
    presencas:['25/11/2026']
}

    
];

let alunos = JSON.parse(localStorage.getItem('alunos')) || alunosInicias;

alunos[0].statusPagamento = 'pago';
alunos[0].presencas.push('26/11/2026');

console.log(alunos[0].presencas.length);

document.getElementById('formCadastro').addEventListener('submit', function(event) {
    event.preventDefault(); // Impede o envio do formulário

 

    const nome = document.getElementById('nome').value;
    const dataNascimento = document.getElementById('dataNascimento').value;
    const telefone = document.getElementById('tel').value;
    const graduacao = document.getElementById('graduacao').value;
    const mensalidade = document.getElementById('mensalidade').value;
    const vencimento = document.getElementById('vencimento').value;

    const novoAluno = {
    id: alunos.length + 1, // Gera um ID automático
    nome: nome,
    dataNascimento: dataNascimento,
    telefone: telefone,
    graduacao: graduacao,
    mensalidade: mensalidade,
    vencimento: vencimento,
    statusPagamento: 'Pendente',
    presencas: []
    }

    alunos.push(novoAluno);
    localStorage.setItem('alunos', JSON.stringify(alunos)); // Salva no localStorage
    alert('Aluno cadastrado com sucesso!');
    document.getElementById('formCadastro').reset(); // Limpa o formulário
});