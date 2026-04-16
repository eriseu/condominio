import { PrismaClient, ClassifiedType } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  await prisma.comment.deleteMany();
  await prisma.post.deleteMany();
  await prisma.classified.deleteMany();
  await prisma.service.deleteMany();
  await prisma.user.deleteMany();
  await prisma.condo.deleteMany();

  const condo = await prisma.condo.create({
    data: {
      name: 'Condominio Jardim Central',
    },
  });

  const passwordHash = await bcrypt.hash('123456', 10);

  const users = await Promise.all(
    ['Ana', 'Bruno', 'Carla', 'Diego', 'Elisa'].map((name, index) =>
      prisma.user.create({
        data: {
          name,
          email: `${name.toLowerCase()}@condo.local`,
          passwordHash,
          condoId: condo.id,
          role: index === 0 ? 'admin' : 'resident',
        },
      }),
    ),
  );

  await Promise.all([
    prisma.post.create({
      data: {
        title: 'Assembleia mensal',
        content: 'Assembleia sera no sabado as 10h no salao de festas.',
        condoId: condo.id,
        authorId: users[0].id,
      },
    }),
    prisma.post.create({
      data: {
        title: 'Aviso da piscina',
        content: 'Piscina em manutencao ate sexta-feira.',
        condoId: condo.id,
        authorId: users[1].id,
      },
    }),
    prisma.post.create({
      data: {
        title: 'Mutirao de limpeza',
        content: 'Vamos organizar o mutirao no domingo de manha.',
        condoId: condo.id,
        authorId: users[2].id,
      },
    }),
  ]);

  await Promise.all([
    prisma.classified.create({
      data: {
        title: 'Venda de bicicleta',
        description: 'Bicicleta aro 29 em bom estado.',
        type: ClassifiedType.SALE,
        price: 850,
        condoId: condo.id,
        authorId: users[3].id,
      },
    }),
    prisma.classified.create({
      data: {
        title: 'Doacao de berco',
        description: 'Berco infantil usado, em boas condicoes.',
        type: ClassifiedType.DONATION,
        condoId: condo.id,
        authorId: users[4].id,
      },
    }),
    prisma.classified.create({
      data: {
        title: 'Emprestimo de furadeira',
        description: 'Disponivel para emprestimo por ate 2 dias.',
        type: ClassifiedType.LOAN,
        condoId: condo.id,
        authorId: users[0].id,
      },
    }),
  ]);

  await Promise.all([
    prisma.service.create({
      data: {
        title: 'Eletricista local',
        description: 'Instalacoes e pequenos reparos.',
        category: 'eletrica',
        contact: '(11) 99999-1111',
        condoId: condo.id,
        authorId: users[1].id,
      },
    }),
    prisma.service.create({
      data: {
        title: 'Diarista',
        description: 'Limpeza residencial semanal.',
        category: 'limpeza',
        contact: '(11) 98888-2222',
        condoId: condo.id,
        authorId: users[2].id,
      },
    }),
  ]);

  console.log('Seed concluido. Login de teste: ana@condo.local / 123456');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
