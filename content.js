// Conteúdo conferido no site publicado em antoniojorge.com em 15/12/2026.
export const profile = {
  name: "Antônio Jorge",
  location: "Brasil",
  email: "antoniodinizjorgelimasaraiva@gmail.com",
  bio: [
    "Estudante de Engenharia da Computação, com foco em infraestrutura e automação de sistemas.",
    "Atualmente estudo DevOps — trabalhando com contêineres, virtualização e pipelines de entrega contínua — e Ciência de Dados, explorando análise de dados e aprendizado de máquina.",
    "Sempre buscando novos desafios e aprendizado contínuo.",
  ],
};
export const socialLinks = [
  {
    id: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/antoniodjls",
  },
  { id: "github", label: "GitHub", href: "https://github.com/antonio-djls" },
  {
    id: "codeforces",
    label: "Codeforces",
    href: "https://codeforces.com/profile/_4n70n10",
  },
];
export const navigation = [
  { id: "inicio", label: "Início" },
  { id: "sobre", label: "Sobre" },
  { id: "habilidades", label: "Habilidades" },
  { id: "projetos", label: "Projetos" },
  { id: "contato", label: "Contato" },
];
export const skillGroups = [
  {
    title: "Código & fundamentos",
    items: [
      ["C/C++", "Avançado"],
      ["Python", "Avançado"],
      ["Rust", "Aprendendo"],
      ["Algoritmos", "Avançado"],
      ["Estruturas de Dados", "Avançado"],
    ],
  },
  {
    title: "Infraestrutura & redes",
    items: [
      ["Git", "Intermediário"],
      ["Linux", "Intermediário"],
      ["Docker", "Intermediário"],
      ["Proxmox", "Intermediário"],
      ["TCP/IP", "Avançado"],
      ["DNS / DHCP", "Avançado"],
      ["Roteamento e Switching", "Avançado"],
      ["Firewalls", "Avançado"],
      ["VLANs", "Avançado"],
    ],
  },
  {
    title: "Dados & aprendizado",
    items: [
      ["Machine Learning", "Aprendendo"],
      ["Ciência de Dados", "Aprendendo"],
    ],
  },
];
export const projects = [
  {
    id: "neural",
    title: "Rede Neural do Zero",
    category: "Aprendizado de máquina",
    description:
      "Implementação de uma rede neural from scratch, sem frameworks, para entender os fundamentos de deep learning.",
    tags: ["Python", "Machine Learning", "Matemática"],
    href: "https://github.com/antonio-djls/RedeNeural",
  },
  {
    id: "code",
    title: "Programação Competitiva",
    category: "Algoritmos & otimização",
    description:
      "Coleção de soluções de problemas do Codeforces, CSES e outros juízes online, com foco em algoritmos e otimização.",
    tags: ["C++", "Algoritmos", "Competitive Programming"],
    href: "https://github.com/antonio-djls/CSES",
  },
  {
    id: "portfolio",
    title: "Portfólio Pessoal",
    category: "Experiência na web",
    description:
      "Meu espaço pessoal na internet. Construído com React e Vite, com uma pequena experiência gráfica em WebGPU.",
    tags: ["React", "WebGPU", "Vite"],
    href: "https://github.com/antonio-djls/antonio-djls.github.io",
  },
];
