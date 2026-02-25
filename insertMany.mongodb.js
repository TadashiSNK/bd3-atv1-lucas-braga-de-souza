const alunos = [
    {
        cod_aluno: 1,
        cod_turma: 1,
        nome: "Marcos Leonardo",
        cpf: "44957764871",
        rg: "560148475",
        telefone_aluno: "11984274661",
        telefone_responsavel: "11984591157",
        email: "Marcos@email.com",
        data_nascimento: "23/05/2001"
    },
    {
        cod_aluno: 2,
        cod_turma: 1,
        nome: "Ana Beatriz Souza",
        cpf: "38291574620",
        rg: "458712369",
        telefone_aluno: "11987654321",
        telefone_responsavel: "11991234567",
        email: "ana.souza@email.com",
        data_nascimento: "14/08/2002"
    },
    {
        cod_aluno: 3,
        cod_turma: 1,
        nome: "Carlos Henrique Lima",
        cpf: "51739482601",
        rg: "639258147",
        telefone_aluno: "11983456789",
        telefone_responsavel: "11992345678",
        email: "carlos.lima@email.com",
        data_nascimento: "02/11/2000"
    },
    {
        cod_aluno: 4,
        cod_turma: 1,
        nome: "Juliana Martins Rocha",
        cpf: "74629158340",
        rg: "742596318",
        telefone_aluno: "11984567890",
        telefone_responsavel: "11993456789",
        email: "juliana.rocha@email.com",
        data_nascimento: "30/01/2003"
    },
    {
        cod_aluno: 5,
        cod_turma: 1,
        nome: "Pedro Augusto Alves",
        cpf: "82917463592",
        rg: "853741269",
        telefone_aluno: "11985678901",
        telefone_responsavel: "11994567890",
        email: "pedro.alves@email.com",
        data_nascimento: "18/07/2001"
    },
    {
        cod_aluno: 6,
        cod_turma: 1,
        nome: "Fernanda Oliveira Santos",
        cpf: "19374652804",
        rg: "964852371",
        telefone_aluno: "11986789012",
        telefone_responsavel: "11995678901",
        email: "fernanda.santos@email.com",
        data_nascimento: "09/03/2002"
    },
    {
        cod_aluno: 7,
        cod_turma: 1,
        nome: "Lucas Gabriel Pereira",
        cpf: "56473829105",
        rg: "175963284",
        telefone_aluno: "11987890123",
        telefone_responsavel: "11996789012",
        email: "lucas.pereira@email.com",
        data_nascimento: "25/12/2000"
    },
    {
        cod_aluno: 8,
        cod_turma: 1,
        nome: "Camila Rodrigues Costa",
        cpf: "91827364506",
        rg: "286174395",
        telefone_aluno: "11988901234",
        telefone_responsavel: "11997890123",
        email: "camila.costa@email.com",
        data_nascimento: "11/09/2003"
    },
    {
        cod_aluno: 9,
        cod_turma: 1,
        nome: "Rafael Moreira Nunes",
        cpf: "37281946507",
        rg: "397285416",
        telefone_aluno: "11989012345",
        telefone_responsavel: "11998901234",
        email: "rafael.nunes@email.com",
        data_nascimento: "05/04/2001"
    },
    {
        cod_aluno: 10,
        cod_turma: 1,
        nome: "Beatriz Almeida Ferreira",
        cpf: "65748392018",
        rg: "408396527",
        telefone_aluno: "11990123456",
        telefone_responsavel: "11999012345",
        email: "beatriz.ferreira@email.com",
        data_nascimento: "27/06/2002"
    },
]




use("BD3-NoSQL-AtlasMongoDB")

db['bd3-nosql-atv1'].insertMany(alunos)