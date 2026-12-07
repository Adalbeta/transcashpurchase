let app;
export function bindLocalizedContentRoot(element) { app = element; }

const translations = {
  de: {
    home: {
      html: { '.hero h1': 'Willkommen auf unserer sicheren Ticket<span>plattform</span>' },
      text: {
        '.hero-copy': 'Prüfen Sie Ihre Tickets und informieren Sie sich sicher über Rückerstattungen.',
        '.section-heading h2': 'Das sagen unsere Kundinnen und Kunden',
        '.section-heading p': 'Erfahrungen unserer Nutzerinnen und Nutzer',
      },
      many: {
        '.stats-row span': ['Geprüfte Tickets', 'Kundenzufriedenheit', 'Support verfügbar'],
        '.feature-card h3': ['Sicher', 'Schnell', 'Support'],
        '.feature-card p': ['Schutz Ihrer persönlichen Daten durch Ende-zu-Ende-Verschlüsselung', 'Bearbeitung in wenigen Minuten mit moderner Technologie', 'Unterstützung per Chat, E-Mail und Telefon rund um die Uhr'],
        '.quote-card blockquote': ['„Hervorragender Service! Meine Rückerstattung wurde in weniger als 24 Stunden bearbeitet. Sehr empfehlenswert!“', '„Die Oberfläche ist intuitiv und die Prüfung sehr einfach. Das spart viel Zeit.“', '„Der Kundenservice ist schnell und professionell. Mein Problem wurde rasch gelöst.“'],
        '.quote-card small': ['Nutzerin seit 2022', 'Nutzer seit 2021', 'Nutzerin seit 2023'],
      },
    },
    acheter: {
      html: { '.purchase-hero p': 'Wählen Sie eine Zahlungsplattform, um Ihr Ticket <span>sicher</span> zu erwerben' },
      text: {
        '.purchase-hero h1': 'Ticket kaufen', '.payment-panel h2': 'Zahlungsplattformen unserer Partner',
        '.payment-subtitle': 'Wählen Sie eine Plattform für diese Ticketkauf-Vorschau',
        '.buy-procedure h2': 'Nach dem Kauf', '.buy-section-subtitle': 'Folgen Sie diesen Schritten, um Ihr Ticket zu prüfen und zu nutzen',
        '.buy-benefits h2': 'Warum unsere Plattform wählen?',
      },
      buttons: { '.payment-option': ['Mein Ticket bei Eneba kaufen', 'Mein Ticket bei Refilled kaufen', 'Mein Ticket bei Carte Directe kaufen', 'Mein Ticket bei Recharge kaufen'] },
      many: {
        '.procedure-card h3': ['Kauf abschließen', 'Zu unserer Plattform zurückkehren', 'Echtheit prüfen', 'Ticket verwenden'],
        '.procedure-card p': ['Wählen Sie eine Option auf der offiziellen Partnerseite. Käufe werden über den jeweiligen Partner abgewickelt.', 'Nachdem der Anbieter den Kauf bestätigt hat, wenden Sie sich für die nächsten Schritte an den ursprünglichen Ticketaussteller.', 'Nur der Ticketaussteller kann die Echtheit bestätigen.', 'Folgen Sie den Anweisungen des Ausstellers, sobald Ihr Ticket bestätigt wurde.'],
        '.buy-benefits .benefit-card h3': ['Sicherheit', 'Schnelle Aktivierung', 'Premium-Support', 'Echtheit des Tickets'],
        '.buy-benefits .benefit-card p': ['Nutzen Sie die geschützten Zahlungs- und Ticketseiten des offiziellen Anbieters.', 'Verfügbarkeit und Aktivierung hängen vom Aussteller und Zahlungsanbieter ab.', 'Wenden Sie sich bei Fragen zu Ihrer Bestellung an den ursprünglichen Verkäufer oder Veranstalter.', 'Der ursprüngliche Ticketaussteller kann die Echtheit zuverlässig bestätigen.'],
      },
    },
    verification: {
      text: {
        '.verification-hero h1': 'Ticket prüfen', '.verification-hero p': 'Wählen Sie Ticketart und Betrag, um sichere Hinweise zur Prüfung zu erhalten.',
        '.hide-code-row small': 'Geben Sie Ihren Code hier ein', '.code-safety-note': 'Die eingegebenen Angaben werden nicht gespeichert oder gesendet.',
        '.verification-submit': 'Sichere Prüfschritte ansehen', '#verification-result': 'Für eine echte Prüfung besuchen Sie direkt die offizielle Website oder App des Gutscheinausstellers. Geben Sie Ihren Code oder Ihre PIN niemals weiter.',
        '.verify-benefits h2': 'Warum sollten Sie Ihr Ticket prüfen?',
      },
      html: { '.verification-form .inline-notice': '<strong>Sicherheitshinweis.</strong> Geben Sie Ihre Gutschein-PIN niemals auf einer Drittanbieter-Website ein. Nutzen Sie zur Prüfung die offizielle Website des Ausstellers.' },
      labels: { '.verification-form > label': ['Ticketart', 'Betrag', 'Ticketcode', 'E-Mail-Adresse'], '.hide-code-row label': ['Code ausblenden?'] },
      placeholders: { '.verification-form input': ['Ticketcode eingeben', 'E-Mail-Adresse eingeben'] },
      firstOptions: { '#voucher-type': 'Art auswählen', '#voucher-amount': 'Betrag auswählen', '#hide-code': 'Nein' },
      many: {
        '#hide-code option': ['Nein', 'Ja'],
        '.verify-benefits .benefit-card h3': ['Betrugsschutz', 'Zeit sparen', 'Gutscheinschutz', 'Zuverlässige Auskunft'],
        '.verify-benefits .benefit-card p': ['Prüfen Sie Ihren Gutschein auf der offiziellen Website des Ausstellers.', 'Befolgen Sie die veröffentlichten Schritte des Ausstellers.', 'Halten Sie Einlösecode und PIN geheim.', 'Nur der Aussteller kann die Gültigkeit eines Gutscheins bestätigen.'],
      },
    },
    remboursement: {
      text: {
        '.refund-hero h1': 'Rückerstattung beantragen', '.refund-hero p': 'Welche Angaben Sie für eine Rückerstattungsanfrage benötigen.',
        '.refund-submit': 'Anfrage senden', '.refund-conditions h2': 'Rückerstattungsbedingungen',
        '.refund-process h2': 'Bearbeitungszeiten', '.refund-process > p': 'Die Dauer hängt vom Verkäufer, Zahlungsanbieter und Ihrer Bank ab.',
      },
      html: { '.refund-form-preview .inline-notice': '<strong>Hinweis.</strong> Wenden Sie sich an den ursprünglichen Verkäufer, um Ihren Antrag einzureichen.' },
      labels: { '.refund-form-preview > label': ['Vollständiger Name', 'Telefonnummer', 'Ticketart', 'Betrag', 'Ticketcode', 'Kaufdatum', 'Grund der Rückerstattung', 'E-Mail-Adresse'] },
      placeholders: { '.refund-form-preview input': ['Vollständigen Namen eingeben', 'Telefonnummer eingeben', 'Ticketcode eingeben', '', 'E-Mail-Adresse eingeben'], '.refund-form-preview textarea': ['Beschreiben Sie Ihre Rückerstattungsanfrage'] },
      firstOptions: { '.refund-form-preview select:first-of-type': 'Art auswählen', '.refund-form-preview select:nth-of-type(2)': 'Betrag auswählen' },
      many: {
        '.refund-conditions .benefit-card h3': ['Rückerstattungsfrist', 'Kaufbeleg', 'Nicht verwendetes Ticket', 'Bestätigung des Ausstellers'],
        '.refund-conditions .benefit-card p': ['Prüfen Sie die Frist in den Rückerstattungsbedingungen des ursprünglichen Verkäufers.', 'Bewahren Sie die Bestellbestätigung oder den Beleg des Verkäufers auf.', 'Die Berechtigung hängt von den Bedingungen des Verkäufers und der Nutzung des Tickets ab.', 'Nur der ursprüngliche Aussteller kann die Gültigkeit des Tickets bestätigen.'],
        '.refund-step h3': ['Prüfung', 'Bearbeitung', 'Erstattung'],
        '.refund-step p': ['Der ursprüngliche Verkäufer prüft den Antrag gemäß seinen Bedingungen.', 'Genehmigte Rückerstattungen werden vom Verkäufer und Zahlungsanbieter abgewickelt.', 'Wann das Geld eingeht, hängt von der Zahlungsart und Ihrer Bank ab.'],
        '.faq-question span:first-child': ['Wen kontaktiere ich wegen einer Rückerstattung?', 'Welche Angaben sollte ich bereithalten?', 'Wie lange dauert eine Rückerstattung?'],
        '.faq-answer': ['Wenden Sie sich an den ursprünglichen Verkäufer oder Veranstalter, um die geltenden Bedingungen zu erfahren.', 'Halten Sie Bestellbestätigung und Kaufdatum bereit. Senden Sie keine Zahlungsdaten oder Passwörter per E-Mail oder Chat.', 'Die Dauer variiert je nach Verkäufer, Zahlungsanbieter und Bank. Der ursprüngliche Verkäufer kann Ihnen eine genaue Einschätzung geben.'],
      },
    },
    contact: {
      text: {
        '.contact-hero h1': 'Kontakt', '.contact-hero p': 'Unser Team beantwortet gerne Ihre Fragen.',
        '.contact-email-card h2': 'E-Mail', '.contact-email-card .contact-note': 'Kontaktieren Sie unser Team unter dieser Adresse.',
        '.contact-submit': 'Nachricht senden', '.contact-faq h2': 'Häufige Fragen',
      },
      html: { '.contact-form-preview .inline-notice': '<strong>Hinweis.</strong> Kontaktieren Sie unser Team über die oben angegebene E-Mail-Adresse.' },
      labels: { '.contact-form-preview > label': ['Vollständiger Name', 'E-Mail-Adresse', 'Betreff', 'Nachricht'] },
      placeholders: { '.contact-form-preview input': ['Vollständigen Namen eingeben', 'E-Mail-Adresse eingeben'], '.contact-form-preview textarea': ['Nachricht eingeben'] },
      firstOptions: { '.contact-form-preview select': 'Betreff auswählen' },
      many: {
        '.contact-form-preview select option': ['Betreff auswählen', 'Ticketprüfung', 'Rückerstattungsanfrage', 'Andere Frage'],
        '.contact-faq-grid h3': ['Wie kann ich ein Ticket prüfen?', 'Welche Gutscheinarten sind aufgeführt?', 'Wie lange dauert eine Rückerstattung?', 'Werden meine Angaben hier erfasst?'],
        '.contact-faq-grid p': ['Prüfen Sie das Ticket direkt beim ursprünglichen Aussteller über dessen offizielle Website oder App.', 'Die verfügbaren Gutscheinarten hängen vom jeweiligen Aussteller ab.', 'Berechtigung und Dauer hängen vom ursprünglichen Verkäufer und Zahlungsanbieter ab.', 'Sie können die Felder ausfüllen; es wird keine Nachricht gespeichert oder gesendet.'],
      },
    },
  },
  pt: {
    home: {
      html: { '.hero h1': 'Bem-vindo à nossa <span>plataforma</span> segura de bilhetes' },
      text: { '.hero-copy': 'Consulte os seus bilhetes e informe-se sobre reembolsos com segurança.', '.section-heading h2': 'O que dizem os nossos clientes', '.section-heading p': 'Conheça as experiências dos nossos utilizadores' },
      many: {
        '.stats-row span': ['Bilhetes consultados', 'Satisfação dos clientes', 'Apoio disponível'],
        '.feature-card h3': ['Segurança', 'Rapidez', 'Apoio'],
        '.feature-card p': ['Proteção dos seus dados pessoais com encriptação de ponta a ponta', 'Processamento em poucos minutos com tecnologia avançada', 'Apoio por chat, e-mail e telefone, 24 horas por dia'],
        '.quote-card blockquote': ['« Serviço excecional! O meu reembolso foi processado em menos de 24 horas. Recomendo! »', '« A interface é intuitiva e o processo de consulta é muito simples. Poupa bastante tempo. »', '« O apoio ao cliente é rápido e profissional. Ajudaram-me a resolver o problema rapidamente. »'],
        '.quote-card small': ['Utilizadora desde 2022', 'Utilizador desde 2021', 'Utilizadora desde 2023'],
      },
    },
    acheter: {
      html: { '.purchase-hero p': 'Escolha a plataforma de pagamento para adquirir o seu bilhete com <span>segurança</span>' },
      text: { '.purchase-hero h1': 'Comprar o seu bilhete', '.payment-panel h2': 'Plataformas de pagamento parceiras', '.payment-subtitle': 'Escolha uma plataforma para esta pré-visualização da compra', '.buy-procedure h2': 'Após a compra', '.buy-section-subtitle': 'Siga estes passos para consultar e utilizar o seu bilhete', '.buy-benefits h2': 'Porquê escolher a nossa plataforma?' },
      buttons: { '.payment-option': ['Comprar o meu bilhete - Eneba', 'Comprar o meu bilhete - Refilled', 'Comprar o meu bilhete - Carte Directe', 'Comprar o meu bilhete - Recharge'] },
      many: {
        '.procedure-card h3': ['Concluir a compra', 'Regressar à nossa plataforma', 'Confirmar a autenticidade', 'Utilizar o bilhete'],
        '.procedure-card p': ['Escolha uma opção no site oficial do parceiro. As compras são concluídas através do parceiro selecionado.', 'Após a confirmação do fornecedor, consulte o emissor original do bilhete para saber os próximos passos.', 'Só o emissor do bilhete pode confirmar a sua autenticidade.', 'Siga as instruções do emissor depois de o bilhete ser confirmado.'],
        '.buy-benefits .benefit-card h3': ['Segurança', 'Ativação rápida', 'Apoio premium', 'Autenticidade do bilhete'],
        '.buy-benefits .benefit-card p': ['Utilize as páginas oficiais e protegidas de pagamento e bilhetes do fornecedor.', 'A disponibilidade e a ativação dependem do emissor e do prestador de pagamento.', 'Para questões sobre uma encomenda, contacte o vendedor original ou o organizador.', 'O emissor original é a fonte fiável para confirmar a autenticidade do bilhete.'],
      },
    },
    verification: {
      text: { '.verification-hero h1': 'Consultar bilhete', '.verification-hero p': 'Escolha o tipo e o montante do bilhete para ver recomendações de segurança.', '.hide-code-row small': 'Introduza o código aqui', '.code-safety-note': 'Os dados introduzidos não são guardados nem enviados.', '.verification-submit': 'Ver recomendações de segurança', '#verification-result': 'Para uma consulta verdadeira, aceda diretamente ao site ou à aplicação oficial do emissor do voucher. Nunca partilhe o seu código ou PIN.', '.verify-benefits h2': 'Porquê consultar o seu bilhete?' },
      html: { '.verification-form .inline-notice': '<strong>Recomendação de segurança.</strong> Nunca introduza o PIN do voucher num site de terceiros. Para o consultar, utilize o site oficial do emissor.' },
      labels: { '.verification-form > label': ['Tipo de bilhete', 'Montante', 'Código do bilhete', 'Endereço de e-mail'], '.hide-code-row label': ['Ocultar o código?'] },
      placeholders: { '.verification-form input': ['Introduza o código do bilhete', 'Introduza o seu e-mail'] },
      firstOptions: { '#voucher-type': 'Selecione um tipo', '#voucher-amount': 'Selecione um montante', '#hide-code': 'Não' },
      many: { '#hide-code option': ['Não', 'Sim'], '.verify-benefits .benefit-card h3': ['Proteção contra fraude', 'Poupe tempo', 'Proteção do voucher', 'Resultado fiável'], '.verify-benefits .benefit-card p': ['Consulte o voucher no site oficial do emissor.', 'Siga as instruções publicadas pelo emissor.', 'Mantenha o código de resgate e o PIN em privado.', 'Só o emissor pode confirmar a validade de um voucher.'] },
    },
    remboursement: {
      text: { '.refund-hero h1': 'Pedido de reembolso', '.refund-hero p': 'Consulte as informações necessárias para pedir um reembolso.', '.refund-submit': 'Enviar pedido', '.refund-conditions h2': 'Condições de reembolso', '.refund-process h2': 'Prazos de processamento', '.refund-process > p': 'O prazo depende do vendedor, do prestador de pagamento e do seu banco.' },
      html: { '.refund-form-preview .inline-notice': '<strong>Nota.</strong> Contacte o vendedor original para enviar o seu pedido de reembolso.' },
      labels: { '.refund-form-preview > label': ['Nome completo', 'Número de telefone', 'Tipo de bilhete', 'Montante', 'Código do bilhete', 'Data da compra', 'Motivo do reembolso', 'Endereço de e-mail'] },
      placeholders: { '.refund-form-preview input': ['Introduza o seu nome completo', 'Introduza o seu número de telefone', 'Introduza o código do bilhete', '', 'Introduza o seu e-mail'], '.refund-form-preview textarea': ['Descreva o motivo do pedido de reembolso'] },
      firstOptions: { '.refund-form-preview select:first-of-type': 'Selecione um tipo', '.refund-form-preview select:nth-of-type(2)': 'Selecione um montante' },
      many: {
        '.refund-conditions .benefit-card h3': ['Prazo para reembolso', 'Comprovativo de compra', 'Bilhete não utilizado', 'Confirmação do emissor'],
        '.refund-conditions .benefit-card p': ['Consulte o prazo aplicável na política do vendedor original.', 'Guarde a confirmação da encomenda ou o recibo do vendedor.', 'A elegibilidade depende das condições do vendedor e da utilização do bilhete.', 'Só o emissor original pode confirmar a validade do bilhete.'],
        '.refund-step h3': ['Análise', 'Processamento', 'Receção'],
        '.refund-step p': ['O vendedor original analisa o pedido de acordo com a sua política.', 'Os reembolsos aprovados são processados pelo vendedor e pelo prestador de pagamento.', 'A data de receção dos fundos depende do método de pagamento e do banco.'],
        '.faq-question span:first-child': ['Quem devo contactar sobre um reembolso?', 'Que informações devo preparar?', 'Quanto tempo demora um reembolso?'],
        '.faq-answer': ['Contacte o vendedor original ou o organizador para conhecer as condições aplicáveis à reserva.', 'Tenha à mão a confirmação da encomenda e a data da compra. Não envie dados de pagamento nem palavras-passe por e-mail ou chat.', 'O prazo varia consoante o vendedor, o prestador de pagamento e o banco. O vendedor original poderá dar-lhe uma estimativa.'],
      },
    },
    contact: {
      text: { '.contact-hero h1': 'Contacte-nos', '.contact-hero p': 'A nossa equipa está disponível para responder às suas perguntas.', '.contact-email-card h2': 'E-mail', '.contact-email-card .contact-note': 'Contacte a nossa equipa através deste endereço.', '.contact-submit': 'Enviar mensagem', '.contact-faq h2': 'Perguntas frequentes' },
      html: { '.contact-form-preview .inline-notice': '<strong>Nota.</strong> Utilize o endereço de e-mail acima para contactar a nossa equipa.' },
      labels: { '.contact-form-preview > label': ['Nome completo', 'Endereço de e-mail', 'Assunto', 'Mensagem'] },
      placeholders: { '.contact-form-preview input': ['Introduza o seu nome completo', 'Introduza o seu e-mail'], '.contact-form-preview textarea': ['Escreva a sua mensagem'] },
      firstOptions: { '.contact-form-preview select': 'Selecione um assunto' },
      many: {
        '.contact-form-preview select option': ['Selecione um assunto', 'Consulta de bilhete', 'Pedido de reembolso', 'Outra questão'],
        '.contact-faq-grid h3': ['Como posso consultar um bilhete?', 'Que tipos de vouchers estão listados?', 'Quanto tempo demora um reembolso?', 'Os meus dados são recolhidos aqui?'],
        '.contact-faq-grid p': ['Consulte diretamente o emissor original através do site ou da aplicação oficial.', 'Os tipos de voucher disponíveis dependem do emissor.', 'A elegibilidade e o prazo dependem do vendedor original e do prestador de pagamento.', 'Pode preencher os campos, mas nenhuma mensagem é guardada ou enviada.'],
      },
    },
  },
};

function applyLocale(locale, key) {
  if (!app) return;
  const page = translations[locale][key];
  if (!page) return;
  const set = (selector, value) => { const node = app.querySelector(selector); if (node) node.textContent = value; };
  const setMany = (selector, values) => app.querySelectorAll(selector).forEach((node, index) => { if (values[index] !== undefined) node.textContent = values[index]; });
  const setHtml = (selector, value) => { const node = app.querySelector(selector); if (node) node.innerHTML = value; };
  const setLabels = (selector, values) => app.querySelectorAll(selector).forEach((label, index) => {
    const node = [...label.childNodes].find(child => child.nodeType === Node.TEXT_NODE);
    if (node && values[index] !== undefined) node.nodeValue = `${values[index]} `;
  });
  const setPlaceholders = (selector, values) => app.querySelectorAll(selector).forEach((node, index) => { if (values[index] !== undefined) node.placeholder = values[index]; });
  const setButtons = (selector, values) => app.querySelectorAll(selector).forEach((button, index) => {
    if (values[index] === undefined) return;
    const textNode = [...button.childNodes].reverse().find(child => child.nodeType === Node.TEXT_NODE);
    if (textNode) textNode.nodeValue = values[index]; else button.append(document.createTextNode(values[index]));
  });
  Object.entries(page.text || {}).forEach(([selector, value]) => set(selector, value));
  Object.entries(page.html || {}).forEach(([selector, value]) => setHtml(selector, value));
  Object.entries(page.many || {}).forEach(([selector, values]) => setMany(selector, values));
  Object.entries(page.labels || {}).forEach(([selector, values]) => setLabels(selector, values));
  Object.entries(page.placeholders || {}).forEach(([selector, values]) => setPlaceholders(selector, values));
  Object.entries(page.buttons || {}).forEach(([selector, values]) => setButtons(selector, values));
  Object.entries(page.firstOptions || {}).forEach(([selector, value]) => {
    const option = app.querySelector(`${selector} option:first-child`);
    if (option) option.textContent = value;
  });
  const footerText = document.querySelector('.site-footer > p');
  if (footerText) footerText.textContent = locale === 'de' ? 'Tickets einfach gemacht. Wir sind für Sie da.' : 'Bilhetes sem complicações. Estamos aqui para ajudar.';
  const footerSmall = document.querySelector('.site-footer > small');
  if (footerSmall) {
    const year = footerSmall.querySelector('#year')?.textContent || new Date().getFullYear();
    footerSmall.innerHTML = `© <span id="year">${year}</span> Transcash`;
  }
}

export const applyGerman = key => applyLocale('de', key);
export const applyPortuguese = key => applyLocale('pt', key);
