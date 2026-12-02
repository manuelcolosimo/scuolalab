/**
 * Scuola Lab — crea il modulo Google di contatto per scuole e docenti.
 *
 * COME SI USA (una volta sola, circa 3 minuti):
 * 1. Vai su script.google.com con il tuo account Google PERSONALE (non quello della scuola).
 * 2. Nuovo progetto → cancella il codice di esempio → incolla tutto questo file → salva.
 * 3. Controlla la riga EMAIL_AVVISI qui sotto: è l'indirizzo che riceve un avviso a ogni risposta.
 * 4. In alto scegli la funzione «creaModulo» e premi Esegui. Concedi le autorizzazioni richieste.
 * 5. Apri «Esecuzione» (log): trovi il link pubblico del modulo e il link del foglio delle risposte.
 * 6. Copia il link pubblico del modulo in app.json, alla voce "modulo_contatto".
 *
 * Non eseguire creaModulo due volte: creeresti un secondo modulo.
 */

const EMAIL_AVVISI = Session.getActiveUser().getEmail(); // oppure scrivi qui un indirizzo tra virgolette

function creaModulo() {
  const form = FormApp.create('Scuola Lab · Raccontami il problema della tua scuola');
  form.setDescription(
    'Progetto app dedicate per scuole e docenti: strumenti inclusivi, didattica più attiva e meno ore perse in burocrazia.\n' +
    'Raccontami il problema in due minuti: ti ricontatto per una prima chiacchierata, senza impegno.\n\n' +
    'Prof. Manuel Colosimo · Scuola Lab'
  );
  form.setConfirmationMessage('Grazie! Ho ricevuto il tuo messaggio e ti ricontatto appena possibile.');
  form.setAllowResponseEdits(false);
  form.setLimitOneResponsePerUser(false);
  form.setProgressBar(false);

  form.addTextItem().setTitle('Nome e cognome').setRequired(true);

  form.addTextItem()
    .setTitle('Email per ricontattarti')
    .setRequired(true)
    .setValidation(FormApp.createTextValidation().requireTextIsEmail().setHelpText('Scrivi un indirizzo email valido.').build());

  form.addMultipleChoiceItem()
    .setTitle('Chi sei?')
    .setChoiceValues(['Dirigente scolastico', 'Docente', 'Animatore digitale o team digitale', 'DSGA o segreteria', 'Studente o genitore'])
    .showOtherOption(true)
    .setRequired(true);

  form.addTextItem()
    .setTitle('Scuola e città')
    .setHelpText('Facoltativo, ma utile se scrivi per conto di un istituto.')
    .setRequired(false);

  form.addCheckboxItem()
    .setTitle('Di cosa avresti bisogno?')
    .setChoiceValues([
      'Un\'app su misura per la mia scuola',
      'Strumenti per l\'inclusione (DSA, BES, alunni stranieri)',
      'Ridurre il lavoro burocratico ripetitivo',
      'Formazione per i docenti',
      'Non lo so ancora: ne parliamo'
    ])
    .showOtherOption(true)
    .setRequired(false);

  form.addParagraphTextItem()
    .setTitle('Qual è il problema da risolvere?')
    .setHelpText('Chi lo vive, quando succede e quanto tempo vi costa oggi. Non scrivere nomi di studenti o dati personali di altre persone.')
    .setRequired(true);

  form.addMultipleChoiceItem()
    .setTitle('Come preferisci essere ricontattato?')
    .setChoiceValues(['Email', 'Telefono'])
    .setRequired(true);

  form.addTextItem()
    .setTitle('Telefono')
    .setHelpText('Solo se preferisci essere chiamato.')
    .setRequired(false);

  form.addCheckboxItem()
    .setTitle('Privacy')
    .setHelpText('I dati di questo modulo servono solo per ricontattarti sulla tua richiesta. Non vengono ceduti a terzi e puoi chiederne la cancellazione in qualsiasi momento rispondendo alla mia email.')
    .setChoiceValues(['Acconsento al trattamento dei miei dati per essere ricontattato'])
    .setRequired(true);

  const ss = SpreadsheetApp.create('Scuola Lab · Risposte modulo contatti');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, ss.getId());

  ScriptApp.newTrigger('avvisaNuovaRisposta').forForm(form).onFormSubmit().create();

  Logger.log('LINK PUBBLICO DEL MODULO (da mettere in app.json): ' + form.getPublishedUrl());
  Logger.log('Link per modificare il modulo: ' + form.getEditUrl());
  Logger.log('Foglio delle risposte: ' + ss.getUrl());
}

/** Ti manda una mail a ogni nuova risposta. Non va eseguita a mano. */
function avvisaNuovaRisposta(e) {
  const righe = e.response.getItemResponses().map(r => {
    const v = r.getResponse();
    return r.getItem().getTitle() + ': ' + (Array.isArray(v) ? v.join(', ') : v);
  });
  MailApp.sendEmail({
    to: EMAIL_AVVISI,
    subject: 'Scuola Lab · nuova richiesta dal modulo',
    body: righe.join('\n\n')
  });
}
