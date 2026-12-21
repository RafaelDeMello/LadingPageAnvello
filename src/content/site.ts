// Todo o texto da landing fica aqui. Edite sem mexer nos componentes.

export const APP_URL = 'https://app.anvello.com.br/entrar';
export const APP_SIGNUP_URL = 'https://app.anvello.com.br/cadastro';
export const SITE_URL = 'https://anvello.com.br';
export const PRODUCT = 'ReceitasAI';
/** Contato público: DDI 55 + DDD 55 + número. */
export const WHATSAPP_URL = 'https://wa.me/5555996471089';

export const meta = {
  title: 'ReceitasAI — modelos de receita para médicos | Anvello',
  description:
    'Guarde seus modelos de receita, encontre pelo quadro clínico, calcule a dose e copie o texto pronto para o prontuário. Nenhum dado de paciente é salvo.',
};

export const disclaimer =
  'O ReceitasAI é uma ferramenta de organização de texto. A prescrição e a decisão clínica são sempre responsabilidade do médico.';

// Mesma ordem das seções na página (src/pages/index.astro).
export const nav = [
  { label: 'Como funciona', href: '/#como' },
  { label: 'Modelos', href: '/#modelos' },
  { label: 'Cálculo de dose', href: '/#dose' },
  { label: 'Feed', href: '/#feed' },
  { label: 'Plantão', href: '/#cuidado' },
  { label: 'Privacidade', href: '/#conta' },
  { label: 'Planos', href: '/#planos' },
  { label: 'Dúvidas', href: '/#faq' },
  { label: 'Contato', href: '/#contato' },
];

export const hero = {
  eyebrow: 'Modelos de receita para médicos',
  // O título é montado em três pedaços: fino, negrito e negrito em destaque.
  title: { light: 'Menos digitação.', bold: 'Mais tempo para quem está', accent: 'na sua frente.' },
  text: 'Guarde seus modelos por quadro clínico, calcule a dose pelo peso e copie para o prontuário do hospital em um clique. Funciona em qualquer sistema, porque é só copiar e colar.',
  /** Botão curto do header; o do hero e o do fim anunciam o teste. */
  primary: 'Começar',
  primaryLong: 'Começar — teste de 5 dias',
  secondary: 'Ver como funciona',
  note: 'Sem integração com o hospital e sem instalar nada.',
  approval: 'Cadastro para médicos. Confirme o e-mail para entrar.',
};

export const steps = {
  eyebrow: 'Como funciona',
  title: { light: 'Você escreve uma vez.', bold: 'Reusa em todo plantão.' },
  items: [
    {
      n: '01',
      title: 'Crie o modelo — ou use um pronto',
      text: 'Medicamentos, posologia e orientações do jeito que você prescreve, organizados por quadro clínico. Ou adicione um modelo pronto, preparado pela equipe, à sua biblioteca.',
    },
    {
      n: '02',
      title: 'Encontre pelo quadro clínico',
      text: 'Chegou um quadro que você já tratou? Busque pelo sintoma, pelo medicamento ou por parte da palavra — o modelo certo abre na hora.',
    },
    {
      n: '03',
      title: 'Calcule e copie',
      text: 'Informe o peso ou a idade. A dose sai calculada, com a posologia pronta no texto. Um clique copia. Cole no sistema do hospital, ajuste o que for do paciente e siga.',
    },
  ],
};

export const library = {
  eyebrow: 'Modelos de receita',
  title: { light: 'Sua biblioteca,', bold: 'do seu jeito.' },
  models: {
    title: 'Seus modelos',
    points: [
      'Criar, editar e excluir modelos, em modo rápido (só o texto) ou avançado.',
      'Organizar por perfil (adulto, pediátrico ou outro) e por palavras-chave.',
      'Inserir cálculos dentro do texto da receita.',
      'Ver os mais usados e os usados há pouco.',
      'Copiar a receita pronta em um clique.',
    ],
    note: 'Seus modelos acompanham você, não a instituição.',
  },
  ready: {
    title: 'Prontos',
    lead: 'Para começar sem montar do zero.',
    text: 'Modelos e cálculos prontos, preparados pela equipe, para você adicionar aos seus.',
    note: 'Adulto e pediatria, prontos para usar e adaptar ao seu jeito de prescrever.',
  },
};

export const dose = {
  eyebrow: 'Cálculo de dose',
  title: { light: 'Informe só o peso.', bold: 'A dose sai calculada.' },
  text: 'Cadastre uma vez as suas regras de cálculo e reutilize em qualquer modelo. Na hora de usar, você informa o peso ou a idade: a dose aparece calculada, com a memória de cálculo à vista para você conferir.',
  points: [
    'Dose fixa, mg/kg por dose, mg/kg por dia, gotas por kg, por idade e combinado (um produto com dois componentes).',
    'Dose máxima e mínima, arredondamento e apresentação: comprimido com frações, mL ou gotas.',
    'Posologia pronta no texto, como “Tomar 1 cp de 8/8h por 5 dias”.',
    'Aviso quando o peso ou a idade ficam fora da faixa.',
    'Simulador para testar o cálculo antes de usar, e aviso de quais modelos uma mudança afeta.',
    'Memória de cálculo sempre visível, conta por conta, para você conferir.',
  ],
  demo: {
    label: 'Exemplo ilustrativo',
    drug: 'Medicamento exemplo',
    rule: 'Regra cadastrada: 10 mg/kg por dose, máximo de 500 mg, a cada 6 horas. Suspensão de 100 mg por 5 mL.',
    weightLabel: 'Peso do paciente (kg)',
    weightDefault: 18,
    privacy: 'Valores fictícios, só para demonstração. O peso não sai deste navegador.',
  },
};

export const community = {
  eyebrow: 'Feed e busca',
  title: { light: 'Aprenda com colegas.', bold: 'Ache em segundos.' },
  feed: {
    title: 'Feed: o que outros médicos estão usando',
    points: [
      'Ver receitas e cálculos publicados por outros médicos.',
      'Publicar os seus, curtir, favoritar e filtrar.',
      'Adicionar à sua biblioteca ou abrir e copiar com o peso.',
    ],
    note: 'O Feed é de modelos genéricos, nunca de pacientes.',
  },
  search: {
    title: 'Busca, mesmo com a fila na porta',
    points: [
      'A busca no Início procura em modelos, cálculos, texto das receitas e Feed.',
      'Aceita parte da palavra.',
      'Atalhos de teclado para buscar e copiar.',
    ],
  },
};

export const care = {
  eyebrow: 'Feito para o plantão',
  title: { light: 'Calmo quando', bold: 'o dia não está.' },
  text: 'Telas tranquilas, poucos botões e nada que pisque. Você decide o que entra na receita.',
  items: [
    {
      title: 'Funciona em qualquer prontuário',
      text: 'Texto limpo, sem formatação que quebra no sistema do hospital.',
      highlight: true,
    },
    {
      title: 'Um login, vários hospitais',
      text: 'Seus modelos acompanham você, não a instituição.',
      highlight: false,
    },
    {
      title: 'No computador e no celular',
      text: 'Use no plantão, na tela que estiver à mão.',
      highlight: false,
    },
    {
      title: 'Copie e cole no seu prontuário',
      text: 'Um clique copia a receita pronta. É só colar e seguir o atendimento.',
      highlight: false,
    },
  ],
};

export const account = {
  eyebrow: 'Privacidade',
  title: { light: 'Seus dados ficam seus.', bold: 'O do paciente, fora.' },
  privacy: {
    title: 'Privacidade e segurança',
    points: [
      'Nenhum dado de paciente é salvo. Peso e idade são usados só na tela, na hora do cálculo.',
      'A sessão expira após 2 horas sem uso e ao fechar o navegador.',
      'Modelos são textos genéricos por quadro clínico. Nome, idade e outros dados do paciente ficam só no sistema do hospital.',
    ],
  },
};

export const plans = {
  eyebrow: 'Planos',
  title: { light: 'Comece de graça.', bold: 'Continue se fizer sentido.' },
  cards: [
    {
      name: 'Teste gratuito',
      badge: '5 dias',
      price: 'R$ 0',
      unit: 'por 5 dias',
      text: 'Use a plataforma por 5 dias, sem informar cartão. A contagem funciona assim:',
      items: [
        'Você cria a conta e confirma o e-mail.',
        'Os 5 dias começam quando você clica em começar o teste.',
        'O Início mostra quantos dias restam.',
        'Quando os 5 dias acabam, o app fica bloqueado até você assinar. Seus modelos e cálculos continuam salvos.',
      ],
      ordered: true,
      button: 'Começar teste gratuito',
      href: APP_SIGNUP_URL,
    },
    {
      name: 'Mensal',
      price: 'R$ 14,99',
      unit: 'por mês',
      text: 'Tudo o que a plataforma tem hoje:',
      items: [
        'Tenha acesso aos modelos de receita do app.',
        'Acesso a todos os cálculos do app.',
        'Pode criar até 100 modelos personalizáveis.',
        'Pode criar até 50 cálculos personalizáveis.',
        'Feed: veja, publique e adicione modelos de outros médicos.',
        'Busca e atalhos de teclado, no computador e no celular.',
        'Cartão ou Pix, sem fidelidade.',
        'Preço de lançamento.',
      ],
      button: 'Assinar',
      href: APP_SIGNUP_URL,
    },
    {
      name: 'Anual',
      badge: '4 meses grátis',
      price: 'R$ 9,99',
      unit: 'por mês',
      total: 'Total de R$ 119,88 por ano, em um pagamento.',
      text: 'Os mesmos acessos do plano mensal:',
      items: [
        'Modelos, cálculos, modelos prontos e Feed.',
        'Pago de uma vez, no cartão ou por Pix.',
        'Preço de lançamento: o valor se mantém enquanto a assinatura seguir sem interrupção.',
      ],
      button: 'Assinar',
      href: APP_SIGNUP_URL,
      highlight: true,
    },
    {
      name: 'Planos com IA',
      badge: 'Em breve',
      price: 'Em breve',
      unit: '',
      text: 'Os próximos planos vão trazer inteligência artificial para dentro da plataforma:',
      items: [
        'Descrever o quadro e receber uma sugestão de modelo de receita.',
        'Um segundo olhar nos seus modelos, apontando pontos de atenção.',
        'A prescrição e a decisão clínica continuam sendo suas.',
      ],
      note: 'Recursos, valores e data ainda em definição.',
      button: 'Em breve',
    },
  ],
};

export const faq = {
  eyebrow: 'Dúvidas',
  title: 'Perguntas frequentes',
  items: [
    {
      q: 'Preciso integrar com o sistema do hospital?',
      a: 'Não. O ReceitasAI funciona por copiar e colar, então roda ao lado de qualquer prontuário, sem integração, instalação ou aval da TI. O app termina no “copiar”.',
    },
    {
      q: 'Os modelos guardam dados de pacientes?',
      a: 'Não. Modelos são textos genéricos por quadro clínico. Nome, idade e outros dados do paciente ficam apenas no sistema do hospital.',
    },
    {
      q: 'O peso que eu informo no cálculo de dose fica salvo?',
      a: 'Não. O peso é usado só no seu navegador, na hora do cálculo, e nenhum dado de paciente é armazenado.',
    },
    {
      q: 'Quanto custa?',
      a: 'O teste é gratuito por 5 dias, sem informar cartão. Depois, o plano mensal custa R$ 14,99 por mês, e o anual, R$ 119,88 por ano, em um pagamento. São preços de lançamento. Planos com IA estão a caminho.',
    },
    {
      q: 'Esqueci minha senha, como recupero?',
      a: 'Na tela de entrar, use “Esqueci minha senha” e siga o link enviado ao seu e-mail.',
    },
    {
      q: 'O que acontece quando o teste acaba?',
      a: 'O app fica bloqueado até você assinar. Seus modelos e cálculos continuam salvos.',
    },
    {
      q: 'Posso cancelar a assinatura?',
      a: 'Sim, quando quiser, em Configurações, sem multa. O acesso continua até o fim do período já pago e não há nova cobrança. Em até 7 dias da contratação, você pode desistir e receber o valor de volta.',
    },
  ],
};

export const contact = {
  eyebrow: 'Contato',
  title: { light: 'Ficou com alguma dúvida?', bold: 'Entre em contato.' },
  text: 'Cadastro, senha ou planos: fale com a gente pelo WhatsApp.',
  button: 'Chamar no WhatsApp',
  number: '(55) 99647-1089',
};

export const cta = {
  title: { light: 'Seu próximo modelo', accent: 'leva dois minutos.' },
  button: 'Começar — teste de 5 dias',
  approval: 'Cadastro para médicos. Confirme o e-mail para entrar.',
};

export const labels = {
  enter: 'Entrar',
  menu: 'Menu',
  soon: 'Em breve',
  newTab: '(abre em nova aba)',
};

export const footer = {
  copyright: '© 2026 Anvello',
  privacy: 'Privacidade',
  terms: 'Termos',
  contact: 'Contato',
};
