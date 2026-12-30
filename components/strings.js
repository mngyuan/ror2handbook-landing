import {useRouter} from 'next/router';

const STRINGS = {
  en: {
    ogDescription: 'Complete guide for Risk of Rain 2 for iOS',
    logoAlt: 'RoR2 Handbook logo',
    privacyPolicy: 'Privacy Policy',
    support: 'Support',
    tagline: 'Info and stats on all items and equipment for Risk of Rain 2.',
    survivors: 'And survivors (and how to unlock them), too.',
    handheld: 'Your handheld RoR2 guide.',
    mock1Alt: 'RoR2 Handbook open on an iPhone',
    mock2Alt: 'Screenshot of RoR2 Handbook opened to a survivor detail screen',
    mock4Alt: 'RoR2 Handbook with Dark Mode enabled',
    googlePlayAlt: 'Get it on Google Play',
    subject: 'Subject',
    subjectPlaceholder: 'Descriptive and concise statement of issue',
    body: 'Body',
    bodyPlaceholder:
      'Whatever you like, but if you\'re describing an issue please mention which screen it occurs on, and how to reproduce',
    send: 'Send',
  },
  ru: {
    ogDescription: 'Полный справочник по Risk of Rain 2 для iOS',
    logoAlt: 'Логотип RoR2 Handbook',
    privacyPolicy: 'Политика конфиденциальности',
    support: 'Поддержка',
    tagline:
      'Описания и характеристики всех предметов и снаряжения Risk of Rain\u00a02.',
    survivors: 'А ещё выжившие — и как их открыть.',
    handheld: 'Справочник по RoR2 у вас в кармане.',
    mock1Alt: 'RoR2 Handbook, открытый на iPhone',
    mock2Alt: 'Снимок экрана RoR2 Handbook: страница выжившего',
    mock4Alt: 'RoR2 Handbook с тёмной темой',
    googlePlayAlt: 'Доступно в Google Play',
    subject: 'Тема',
    subjectPlaceholder: 'Кратко опишите проблему',
    body: 'Сообщение',
    bodyPlaceholder:
      'Пишите что угодно, но если сообщаете о проблеме, укажите, на каком экране она возникает и как её воспроизвести',
    send: 'Отправить',
  },
  'pt-BR': {
    ogDescription: 'Guia completo de Risk of Rain 2 para iOS',
    logoAlt: 'Logotipo do RoR2 Handbook',
    privacyPolicy: 'Política de Privacidade',
    support: 'Suporte',
    tagline:
      'Informações e atributos de todos os itens e equipamentos de Risk of Rain\u00a02.',
    survivors: 'E os sobreviventes também (e como desbloqueá-los).',
    handheld: 'Seu guia de RoR2 na palma da mão.',
    mock1Alt: 'RoR2 Handbook aberto em um iPhone',
    mock2Alt: 'Captura de tela do RoR2 Handbook na página de um sobrevivente',
    mock4Alt: 'RoR2 Handbook com o modo escuro ativado',
    googlePlayAlt: 'Disponível no Google Play',
    subject: 'Assunto',
    subjectPlaceholder: 'Descreva o problema de forma breve e clara',
    body: 'Mensagem',
    bodyPlaceholder:
      'Escreva o que quiser, mas, se estiver relatando um problema, diga em qual tela ele acontece e como reproduzi-lo',
    send: 'Enviar',
  },
};

export const useStrings = () => STRINGS[useRouter().locale] || STRINGS.en;
