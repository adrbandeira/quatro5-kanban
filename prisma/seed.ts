import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Limpa o banco
  await prisma.task.deleteMany();
  await prisma.member.deleteMany();

  // Cria membros do time
  const ana = await prisma.member.create({
    data: { name: "Ana Souza", email: "ana@empresa.com", avatar: "AS" },
  });
  const bruno = await prisma.member.create({
    data: { name: "Bruno Lima", email: "bruno@empresa.com", avatar: "BL" },
  });
  const carla = await prisma.member.create({
    data: { name: "Carla Mendes", email: "carla@empresa.com", avatar: "CM" },
  });
  const diego = await prisma.member.create({
    data: { name: "Diego Ferreira", email: "diego@empresa.com", avatar: "DF" },
  });
  const eva = await prisma.member.create({
    data: { name: "Eva Costa", email: "eva@empresa.com", avatar: "EC" },
  });

  // Cria tarefas
  await prisma.task.createMany({
    data: [
      { title: "Levantamento de requisitos", description: "Reunião com cliente para mapear necessidades do sistema", status: "done", priority: "high", memberId: ana.id, dueDate: new Date("2026-06-05"), },
      { title: "Protótipo de interface", description: "Criar wireframes das telas principais no Figma", status: "done", priority: "high", memberId: carla.id, dueDate: new Date("2026-06-08"), },
      { title: "Configurar banco de dados", description: "Setup do PostgreSQL e modelagem das tabelas", status: "done", priority: "medium", memberId: bruno.id, dueDate: new Date("2026-06-10"), },
      { title: "Desenvolver API de autenticação", description: "Login, logout e controle de sessão com JWT", status: "in_progress", priority: "high", memberId: bruno.id, dueDate: new Date("2026-06-15"), },
      { title: "Tela de dashboard", description: "Implementar a página principal com os KPIs", status: "in_progress", priority: "high", memberId: carla.id, dueDate: new Date("2026-06-14"), },
      { title: "Integração com API de pagamento", description: "Conectar com Stripe para processar cobranças", status: "in_progress", priority: "medium", memberId: diego.id, dueDate: new Date("2026-06-20"), },
      { title: "Testes de usabilidade", description: "Conduzir sessões de teste com 5 usuários reais", status: "review", priority: "medium", memberId: ana.id, dueDate: new Date("2026-06-13"), },
      { title: "Relatório de performance", description: "Analisar métricas de carregamento e otimizar queries", status: "review", priority: "low", memberId: eva.id, dueDate: new Date("2026-06-12"), },
      { title: "Documentação da API", description: "Escrever docs no Swagger para todos os endpoints", status: "backlog", priority: "low", memberId: eva.id, dueDate: new Date("2026-06-25"), },
      { title: "Campanha de lançamento", description: "Preparar materiais de marketing para o go-live", status: "backlog", priority: "medium", memberId: ana.id, dueDate: new Date("2026-06-30"), },
      { title: "Configurar CI/CD", description: "Pipeline de deploy automático via GitHub Actions", status: "backlog", priority: "medium", memberId: bruno.id, dueDate: new Date("2026-06-28"), },
      { title: "Migração de dados legados", description: "Importar dados do sistema antigo para o novo banco", status: "backlog", priority: "high", memberId: diego.id, dueDate: new Date("2026-06-18"), },
    ],
  });

  console.log("✅ Seed concluído com sucesso!");
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());