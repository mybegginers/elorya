/* =====================================================================
   CONTEÚDO DO SITE — é aqui que você edita tudo.
   Regras: mantenha as aspas "" e as vírgulas. Para esconder um campo,
   deixe-o vazio (""). Campos vazios não aparecem no site.
   ===================================================================== */
window.CONTEUDO = {

  marca: { nome: "Elorya", responsavel: "Stephanie Attamah", assinatura: "Mentoria e carreira", credito: "Desenvolvido por Davis Attamah" },

  /* ---- CONTATO (troque pelos seus dados oficiais) ---- */
  contato: {
    linkedin: "https://linkedin.com/in/stephanie-attamah-497490289",
    instagram: "https://www.instagram.com/elorya_society/",
    email: "stephanieattamah@gmail.com"       // recebe os envios da lista de espera e aparece no aviso de privacidade
  },

  /* ---- FOTOS (coloque os arquivos na pasta /fotos com estes nomes) ---- */
  fotos: {
    inicio: "inicio.jpg",           // braços cruzados
    sobre: "sobre.jpeg"            // foto da seção Sobre mim (alternativa: jaleco.jpg)
  },

  faixa: "Representatividade, competência e oportunidades caminham juntas.",

  inicio: {
    titulo: "Conhecimento abre caminhos. Estratégia transforma trajetórias.",
    subtitulo: "Mentoria e desenvolvimento profissional para quem deseja construir novas oportunidades no mercado farmacêutico.",
    botao1: "Conheça as mentorias",
    botao2: "Conheça minha trajetória"
  },

  sobre: {
    titulo: "Minha trajetória. Seu próximo passo.",
    destaques: [
      "21 anos, farmacêutica",
      "Clinical Study Coordinator em pesquisa clínica",
      "Experiência em indústria farmacêutica, educação em saúde, biologia molecular e pesquisa clínica"
    ],
    texto: [
      "Prazer, sou Stephanie.",
      "Farmacêutica, profissional da pesquisa clínica e apaixonada por conectar pessoas a oportunidades no mercado farmacêutico.",
      "Minha trajetória profissional foi construída a partir de experiências em diferentes contextos, incluindo indústria farmacêutica, educação em saúde, biologia molecular e pesquisa clínica.",
      "Ao longo desse percurso, tive a oportunidade de conhecer diferentes ambientes profissionais, desenvolver networking e compreender os desafios de ingressar e crescer no mercado.",
      "Mas uma parte especialmente importante da minha trajetória aconteceu além das minhas próprias conquistas: ajudar outras pessoas a construírem as delas.",
      "Por meio de orientações, networking e compartilhamento de experiências, tive a oportunidade de auxiliar estudantes e profissionais de Farmácia a se prepararem para novas oportunidades e ingressarem no mercado farmacêutico.",
      "Foi dessa experiência que nasceu este projeto.",
      "Acredito que conhecimento, direcionamento e conexões estratégicas podem transformar trajetórias profissionais."
    ],
    identidade: "Sou uma mulher negra no mercado farmacêutico, e levo isso comigo para a mentoria: representatividade, competência e oportunidades podem e devem caminhar juntas."
  },

  /* ---- TRAJETÓRIA (sem períodos/datas, de propósito) ---- */
  trajetoria: {
    titulo: "Minha trajetória profissional",
    intro: "Trabalhei em empresas grandes como:",
    aviso: "Os nomes das empresas indicam onde atuei profissionalmente. Este projeto é independente e não possui parceria, representação ou endosso de nenhuma delas.",
    competenciasTitulo: "Competências que levo desta trajetória",
    competencias: ["Comunicação", "Liderança", "Gestão de projetos", "Agilidade"],
    experiencias: [
      { empresa: "Teleperformance", vinculo: "Prestando serviços para o Grupo L’Oréal", cargo: "Consultora de dermocosméticos", descricao: "" },
      { empresa: "Humania", vinculo: "Prestando serviços para a Takeda", cargo: "Educadora da Saúde I", descricao: "" },
      { empresa: "Eli Lilly", vinculo: "", cargo: "Estagiária da área médica", descricao: "" },
      { empresa: "Cepheid", vinculo: "Empresa do segmento de biologia molecular", cargo: "Nível Pleno/Sênior", descricao: "" },
      { empresa: "Pesquisa clínica", vinculo: "", cargo: "Clinical Study Coordinator", descricao: "", atual: true }
    ]
  },

  /* ---- MENTORIAS ---- */
  mentorias: {
    titulo: "Duas mentorias, sempre individuais.",
    intro: "Acompanhamento personalizado, com vagas limitadas. Cada ciclo tem 3 encontros em até 90 dias.",
    faseValores: "Valores promocionais de lançamento. Podem ser reajustados no futuro.",
    modalidades: [
      {
        id: "conecta", nome: "Conecta Saúde",
        subtitulo: "Desenvolvimento e posicionamento profissional",
        preco: "R$ 80", detalhe: "3 encontros individuais de cerca de 45 min",
        publico: ["Estudantes e profissionais da saúde", "Estudantes de Farmácia", "Farmacêuticos em busca de recolocação", "Quem quer melhorar seu posicionamento no mercado"],
        temas: ["Networking estratégico", "LinkedIn", "Currículo", "Comunicação profissional", "Marca pessoal", "Busca de oportunidades", "Preparação para entrevistas", "Recolocação profissional"],
      },
      {
        id: "pharma", nome: "Pharma Career",
        subtitulo: "Mentoria direcionada ao mercado farmacêutico",
        preco: "R$ 135", detalhe: "3 encontros individuais de cerca de 60 min",
        publico: ["Farmacêuticos que querem ingressar ou crescer em áreas específicas: indústria farmacêutica, CROs, pesquisa clínica, farmacovigilância, assuntos regulatórios e Medical Affairs"],
        temas: ["Entendimento do mercado farmacêutico", "Possibilidades de carreira", "Estratégias para ingressar nas áreas", "Posicionamento e networking", "Currículo direcionado e LinkedIn", "Preparação para entrevistas", "Plano individual de desenvolvimento"],
        nota: "Minha experiência prática vem da indústria farmacêutica, da pesquisa clínica e de outros segmentos da saúde. Nas demais áreas, ofereço orientação sobre possibilidades de carreira, não atuação técnica.",
      }
    ],
    encontros: ["Diagnóstico profissional", "Desenvolvimento da estratégia individual", "Acompanhamento e revisão do plano de ação"],
    aviso: "Não há garantia de contratação ou recolocação. Encontros e entregas são combinados previamente."
  },

  comoFunciona: {
    titulo: "Como funciona",
    passos: [
      "Você conhece as modalidades.",
      "Escolhe a que corresponde aos seus objetivos.",
      "Preenche o formulário de interesse.",
      "Eu analiso as informações.",
      "Você recebe contato para combinarmos condições e disponibilidade.",
      "A mentoria começa após a confirmação."
    ],
    destaque: "As vagas são limitadas porque o acompanhamento é individual."
  },

  /* ---- DEPOIMENTOS ----
     Para publicar um feedback: copie o modelo abaixo para dentro de "itens",
     preencha com as palavras da pessoa e troque autorizado para true
     SOMENTE depois de ela confirmar por escrito que pode publicar.
     Enquanto autorizado for false, o feedback fica escondido do site. */
  depoimentos: {
    mostrar: false,   // mude para true quando tiver depoimentos autorizados: a seção e o item do menu voltam
    titulo: "Histórias que inspiram novas trajetórias.",
    intro: "Feedbacks de quem recebeu minhas orientações, publicados com autorização.",
    vazio: "Os primeiros relatos chegam em breve.",
    itens: [
      // {
      //   autorizado: false,
      //   foto: "nome.jpg",   (opcional; use a foto só com autorização)
      //   nome: "Nome autorizado (ou só o primeiro nome)",
      //   area: "Ex.: Farmacêutica, pesquisa clínica",
      //   texto: "O que a pessoa disse, nas palavras dela.",
      //   contribuicao: "O que a orientação mudou (opcional)"
      // },
    ]
  },

  lista: {
    titulo: "Entre na lista de espera",
    intro: "Preencha o formulário. Entro em contato para entender seu objetivo, as condições e a disponibilidade de vagas.",
    sucesso: "Recebi suas informações. Vou analisá-las e entrar em contato pelo e-mail ou WhatsApp informados."
  },

  privacidade: "Os dados enviados neste formulário (nome, e-mail, WhatsApp e informações profissionais) são usados apenas para avaliar seu interesse na mentoria e entrar em contato com você, conforme a Lei Geral de Proteção de Dados (LGPD). Não são vendidos nem compartilhados para fins de publicidade. Você pode pedir acesso, correção ou exclusão dos seus dados a qualquer momento pelo e-mail de contato do site. Os dados são enviados ao e-mail da mentora por um serviço de envio de formulários (FormSubmit) e ficam guardados nesse e-mail até o fim do processo de seleção ou até você pedir a exclusão."
};
