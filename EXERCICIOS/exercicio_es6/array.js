const alunos = [
    { nome: 'Lucas', nota: 8 },
    { nome: 'Mariana', nota: 5 },
    { nome: 'João', nota: 6 },
    { nome: 'Ana', nota: 9 },
    { nome: 'Pedro', nota: 4 }
];

const alunosAprovados = (listaDeAlunos) => {
    return listaDeAlunos.filter(aluno => aluno.nota >= 6);
};

const aprovados = alunosAprovados(alunos);
console.log('Alunos aprovados:', aprovados);


const aprovadosNota7 = alunos.filter(aluno => aluno.nota >= 7);
console.log('Alunos aprovados com nota ≥ 7:', aprovadosNota7);
const nomesAprovados = aprovados.map(aluno => aluno.nome);
console.log('Nomes dos alunos aprovados:', nomesAprovados);