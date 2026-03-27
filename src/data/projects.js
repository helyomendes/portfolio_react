/**
 * Array de objetos contendo os projetos do portfólio.
 * Cada objeto possui: id, nome, descricao, tecnologias (array) e link.
 * Este arquivo é importado pelo componente Projects.jsx
 * para renderização dinâmica com .map()
 */
const projects = [
  {
    id: 1,
    nome: "Carros",
    descricao: "Projeto de venda de carros online",
    tecnologias: ["Django", "Python", "PostgreSQL"],
    link: "https://github.com/heliomendes/carros-demo",
    icone: "🚗",
  },
  {
    id: 2,
    nome: "Sistema Financeiro",
    descricao: "Sistema de gestão financeira e controle de despesas",
    tecnologias: ["Python", "Flask", "SQLite"],
    link: "https://github.com/heliomendes/sistema-financeiro",
    icone: "💰",
  },
  {
    id: 3,
    nome: "API REST Estoque",
    descricao: "API RESTful para controle de estoque e inventário",
    tecnologias: ["Node.js", "Express", "MongoDB"],
    link: "https://github.com/heliomendes/api-estoque",
    icone: "📦",
  },
  {
    id: 4,
    nome: "Dashboard Contábil",
    descricao: "Dashboard interativo para análise de dados contábeis",
    tecnologias: ["React", "Chart.js", "TailwindCSS"],
    link: "https://github.com/heliomendes/dashboard-contabil",
    icone: "📊",
  },
];

export default projects;
