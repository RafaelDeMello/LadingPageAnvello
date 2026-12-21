// Gerado a partir do código do app (identity/core/termos.ts e privacidade.ts, commit 3a4494a).
// Não edite o texto aqui: mude no app e gere de novo, para os dois ficarem iguais.

export interface TextoLegal {
  titulo: string;
  versao: string;
  secoes: { titulo: string; paragrafos: string[] }[];
}

export const termos: TextoLegal = {
  "titulo": "Termos de Uso do ReceitasAI",
  "versao": "2026-12-20",
  "secoes": [
    {
      "titulo": "1. O que é a plataforma",
      "paragrafos": [
        "O ReceitasAI é uma ferramenta para organizar modelos de receita e calcular doses por peso. Ele não é um serviço médico."
      ]
    },
    {
      "titulo": "2. O que a plataforma não faz",
      "paragrafos": [
        "A plataforma não dá diagnóstico, não indica tratamento e não substitui o julgamento clínico do médico."
      ]
    },
    {
      "titulo": "3. Responsabilidade do médico",
      "paragrafos": [
        "As prescrições, as doses e o uso dos modelos e dos cálculos são de responsabilidade exclusiva do médico, que deve conferir tudo antes de usar."
      ]
    },
    {
      "titulo": "4. Dados de pacientes",
      "paragrafos": [
        "É proibido inserir dados de pacientes na plataforma. O peso digitado para o cálculo é usado só na tela e não é guardado."
      ]
    },
    {
      "titulo": "5. Sua conta e seus dados",
      "paragrafos": [
        "Usamos seu nome, e-mail, celular, UF e cidade para criar e manter a conta, dar suporte e cobrar o plano, como explicado na Política de Privacidade. O CRM é opcional; se você informar, também o guardamos. A conta é pessoal: não compartilhe a senha.",
        "Seu e-mail, celular, CRM, UF e cidade não aparecem para outros médicos. Seu nome e sua foto só aparecem se você publicar algo no feed."
      ]
    },
    {
      "titulo": "6. Teste gratuito",
      "paragrafos": [
        "O teste dura 5 dias e começa quando você clica para começar, na primeira tela depois do acesso. Não pede cartão. O dia do vencimento vale inteiro.",
        "O teste gratuito é um por pessoa."
      ]
    },
    {
      "titulo": "7. Plano, preço e formas de pagamento",
      "paragrafos": [
        "Há dois planos: mensal, por R$ 14,99 por mês, e anual, por R$ 119,88 por ano, pagos de uma vez. Os dois dão acesso aos modelos, aos cálculos de dose, aos modelos prontos e ao feed.",
        "Estes são preços de lançamento: quem assina agora mantém o valor enquanto a assinatura seguir sem interrupção.",
        "Cartão de crédito: assinatura mensal ou anual, renovada automaticamente até você cancelar. Quem assina durante o teste só é cobrado quando ele acaba. O cartão é digitado na página do Asaas, que processa o pagamento; não guardamos os dados do cartão.",
        "Pix: combinado pelo WhatsApp. Cada pagamento mensal vale 30 dias e o anual, 365 dias, somados ao prazo que você ainda tiver. Não há cobrança automática. A liberação acontece depois da conferência, em horário comercial."
      ]
    },
    {
      "titulo": "8. Vencimento e falta de pagamento",
      "paragrafos": [
        "Vencido o teste ou o plano, o acesso fica bloqueado até o pagamento, e só a tela de assinar fica disponível. Seus modelos e cálculos continuam salvos.",
        "Se o cartão for recusado numa renovação, você tem 3 dias para atualizá-lo antes do bloqueio."
      ]
    },
    {
      "titulo": "9. Cancelamento e reembolso",
      "paragrafos": [
        "Você cancela a assinatura quando quiser, em Configurações, sem multa. O acesso continua até o fim do período já pago e não há nova cobrança. Não devolvemos valores proporcionais do mês ou do ano em andamento, fora o direito de arrependimento.",
        "Direito de arrependimento: em até 7 dias da contratação, você pode desistir e receber de volta o valor pago (art. 49 do Código de Defesa do Consumidor). Peça pelo canal de suporte; a devolução é feita pelo mesmo meio de pagamento."
      ]
    },
    {
      "titulo": "10. Suspensão da conta",
      "paragrafos": [
        "Podemos suspender a conta que descumprir estes Termos, em especial se inserir dados de pacientes. A assinatura no cartão é cancelada junto.",
        "Se a suspensão não for por descumprimento, devolvemos o valor dos dias pagos e não usados."
      ]
    },
    {
      "titulo": "11. Disponibilidade",
      "paragrafos": [
        "Trabalhamos para o aplicativo ficar disponível, mas pode haver interrupções para manutenção ou por falha de fornecedores. Guarde uma cópia dos textos que forem essenciais para você."
      ]
    },
    {
      "titulo": "12. Mudanças e contato",
      "paragrafos": [
        "Podemos atualizar estes Termos e avisaremos pelo próprio aplicativo. Mudança de preço é avisada com 30 dias de antecedência, e você pode cancelar antes de ela valer.",
        "Para falar com a gente, use o canal de suporte por WhatsApp."
      ]
    },
    {
      "titulo": "13. Quem somos e foro",
      "paragrafos": [
        "ReceitasAI, um produto Anvello",
        "Fica eleito o foro da comarca de Santa Rosa (RS), sem afastar o direito do consumidor de usar o foro do seu domicílio."
      ]
    }
  ]
};

export const privacidade: TextoLegal = {
  "titulo": "Política de Privacidade do ReceitasAI",
  "versao": "2026-12-20",
  "secoes": [
    {
      "titulo": "1. Quem é o responsável",
      "paragrafos": [
        "ReceitasAI, um produto Anvello. O contato é pelo canal de suporte por WhatsApp."
      ]
    },
    {
      "titulo": "2. O que coletamos",
      "paragrafos": [
        "Cadastro: nome, sobrenome, e-mail, celular, UF, cidade e, se você quiser, CRM e foto.",
        "Senha: guardada só em forma cifrada (hash); não temos como lê-la.",
        "O que você cria: modelos de receita, cálculos e publicações no feed.",
        "Uso da conta: datas de cadastro, do último acesso, do aceite dos Termos e do teste.",
        "Pagamentos: data, valor, forma de pagamento e os identificadores da assinatura no processador. Não recebemos os dados do seu cartão."
      ]
    },
    {
      "titulo": "3. Dados de pacientes",
      "paragrafos": [
        "Não coletamos. É proibido inseri-los. O peso digitado no cálculo fica só na sua tela e não é enviado nem guardado."
      ]
    },
    {
      "titulo": "4. Para que usamos",
      "paragrafos": [
        "Para criar e manter sua conta, entregar o serviço, cobrar o plano, enviar e-mails de confirmação e de senha, dar suporte e proteger contra abuso.",
        "As bases legais são a execução do contrato, o cumprimento de obrigação legal e o interesse legítimo na segurança. Não vendemos seus dados nem os usamos para publicidade de terceiros."
      ]
    },
    {
      "titulo": "5. Com quem compartilhamos",
      "paragrafos": [
        "Asaas: processa o pagamento com cartão. Os dados pedidos na página de pagamento (como nome, CPF e endereço) são informados diretamente a ele.",
        "Resend: envia os e-mails. Provedor do servidor: hospeda o aplicativo e o banco de dados. WhatsApp: quando você escolhe falar com a gente por lá.",
        "Também podemos informar autoridades, quando a lei exigir. Alguns desses fornecedores podem tratar dados fora do Brasil."
      ]
    },
    {
      "titulo": "6. Cookies",
      "paragrafos": [
        "Usamos apenas os cookies necessários para manter o login com segurança. Não usamos cookies de publicidade nem de rastreamento."
      ]
    },
    {
      "titulo": "7. Por quanto tempo guardamos",
      "paragrafos": [
        "Enquanto a conta existir. Depois de um pedido de exclusão, apagamos os dados em até 30 dias, menos o que a lei manda guardar, como registros de pagamento."
      ]
    },
    {
      "titulo": "8. Seus direitos",
      "paragrafos": [
        "Pela LGPD, você pode confirmar se tratamos seus dados, pedir acesso, correção, exclusão, portabilidade e informações sobre o compartilhamento. Peça pelo canal de suporte."
      ]
    },
    {
      "titulo": "9. Segurança",
      "paragrafos": [
        "Usamos conexão cifrada, senhas com hash e acesso restrito. Nenhum sistema é totalmente imune; se houver incidente relevante, avisaremos como a lei determina."
      ]
    },
    {
      "titulo": "10. Mudanças",
      "paragrafos": [
        "Avisaremos pelo aplicativo quando esta política mudar."
      ]
    }
  ]
};
