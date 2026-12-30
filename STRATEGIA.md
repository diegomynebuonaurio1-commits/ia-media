# @ia.senzafuffa – istruzioni operative

## DAL 30/12/2026: SOLO REEL 3D SUL MONDO DELLO SPETTACOLO DAL VIVO (decisione di Diego)
Questa sezione vale piu' di tutto quello che segue. Niente piu' caroselli, post statici o reel di soli testi.
- Formato unico: reel 3D "da grezzo a finito" (riferimento: post22 palco, post23 mixer). Guida completa: `tools/reel3d/GUIDA.md`.
- Tema: palco, audio, luci, video, backstage, teatro, festival, club, mestieri dello spettacolo. L'IA e' il modo in cui il video e' fatto e il consiglio che da'.
- Orari invariati: martedi', mercoledi', giovedi', sabato alle 10:00 (Europe/Rome). Massimo 20 post al mese (piano gratuito Metricool).
- Metricool: Instagram, type REEL (mai TRIAL_REEL), autoPublish true, isAiGenerated true, videoCoverMilliseconds 1000.
- Voce: Supertonic 3, voce 8 (accento italiano). Ogni frase va riascoltata da voce.py. Mai tornare alla vecchia voce.
- Didascalia: gancio, il consiglio in 2 righe, le 6 richieste, una domanda a chi lavora nello spettacolo, 5-8 hashtag misti (spettacolo + IA). Non promettere materiali in privato se non esistono.
- Mai marchi, loghi o modelli reali, mai persone reali, mai copiare altre pagine.

### Idee 3D (segna [x] quando programmata)
- [x] palco da concerto (post22)
- [x] banco mixer in regia (post23)
- [ ] line array: dalla scatola alla cassa appesa, con la copertura sul pubblico
- [ ] testa mobile: cosa c'e' dentro, dal guscio al fascio
- [ ] batteria microfonata
- [ ] teatro all'italiana: dal cubo al sipario che si apre
- [ ] flight case e carico del camion
- [ ] console da DJ in un club
- [ ] microfono e radiomicrofono, con il segnale che viaggia
- [ ] festival al tramonto visto dall'alto
- [ ] ledwall: dai singoli pixel all'immagine
- [ ] sala di registrazione
- [ ] rack di finali e cablaggio
- [ ] regia luci
- [ ] orchestra in buca
- [ ] backstage: camerino, monitor di palco, personale
- [ ] in-ear monitor, dall'orecchio al mixer
- [ ] americana e motori: il montaggio in accelerata (solo effetto visivo, niente istruzioni di sicurezza)

---
(Da qui in giu' e' lo storico del vecchio formato.)


Pagina Instagram italiana "senza volto" sull'IA usata davvero: prompt pronti e strumenti testati. Tono diretto, pratico, un filo ironico, mai da "guru". Vietato: promesse di guadagno facile, contenuti presi da altre pagine, prompt mai provati.

## Formato standard (carosello)
- Generatore: `python3 tools/make_carousel.py postNN/spec.json postNN` (Playwright + font Inter; 1080x1350 PNG), poi conversione in JPG qualità 92 (`slide_XX.jpg`).
- Struttura spec: cover (sticker, huge, line con *evidenziato*, sub, chips), 8-10 items (emoji, title con *evidenziato*, prompt con [segnaposto], time, for), end (title, kw "PROMPT", sub).
- Slide finale: invito a commentare PROMPT. Didascalia: hook breve, come usarlo, 3 call to action (salva, manda a, commenta PROMPT), 6-8 hashtag italiani.
- Guida gratuita per chi commenta PROMPT: https://diegomynebuonaurio1-commits.github.io/ia-media/

## Calendario
- PIANO GRATUITO METRICOOL: massimo 20 post programmati al mese (controlla con getScheduledPosts quanti ce ne sono già nel mese prima di programmarne altri).
- 4 post a settimana: 2 caroselli (mar, gio) e 2 reel (mer, sab). Reel: `python3 tools/make_reel.py postNN/spec.json postNN/reel.mp4 4` (spec con 4 prompt brevi, 1080x1920, ~25 s, con musica originale generata da tools/music.py, senza copyright), su Metricool type REEL con videoCoverMilliseconds 500. Un reel su due può essere TRIAL_REEL per raggiungere chi non segue. ATTENZIONE: il 12/12 il trial reel post09 è stato rifiutato da Instagram (account sotto la soglia di follower richiesta): usare solo REEL finché l'account non cresce.
- Vecchia regola sostituita: 4 caroselli a settimana (mar, mer, gio, sab) all'orario migliore indicato da Metricool (getBestTimeToPostByNetwork), brand Metricool 7555398, fuso Europe/Rome.
- Immagini: caricate in questo repo, URL https://raw.githubusercontent.com/diegomynebuonaurio1-commits/ia-media/main/postNN/slide_XX.jpg

## Serie fissa "L'IA per il tuo mestiere" (ispirata ai profili che crescono di più)
Un post su due della serie: "Cosa farei con l'IA se fossi un/una [mestiere]" con sottotitolo "dal [input] al [risultato]" (es. dal vocale al preventivo). Mestieri fatti: elettricista (post04), ristoratore (post08), parrucchiere (post13). Mestieri: commercialista, elettricista, idraulico, parrucchiere, centro estetico, ristoratore, agente immobiliare, fotografo, personal trainer, avvocato, insegnante, fonico/service audio. Solo flussi realistici con strumenti esistenti e prompt concreti; niente promesse di guadagno.

## Idee (segna [x] quando pubblicata, numerazione del piano di lancio)
- [x] 1 I 10 prompt che uso ogni giorno (post01)
- [ ] 2 (da verificare con Diego: piani gratuiti attuali dei tool, titolo meno "clickbait") 5 tool IA gratuiti che sembrano illegali
- [ ] 3 Come usare questa pagina (in parte coperta da post00 Comincia da qui)
- [x] 5 Il prompt che riassume un PDF di 50 pagine (post07, reel)
- [x] 6 Smetti di scrivere "fammi un testo": scrivi così (post06)
- [x] 7 Curriculum riscritto dall'IA: prima e dopo (post09, trial reel)
- [x] 10 La tua settimana pianificata in 2 minuti (post10)
- [x] 11 Come capire se un testo l'ha scritto l'IA (post18)
- [x] 12 7 prompt per chi ha una partita IVA (post02)
- [x] 13 Rispondi alle recensioni negative senza perdere la calma (post12)
- [x] 15 Studia il doppio più veloce con questo metodo (post11, reel)
- [ ] 16 ChatGPT, Claude o Gemini: quale usare per cosa
- [x] 18 Trova un nome per il tuo progetto in 1 minuto (post17, reel)
- [x] 20 Prompt per preparare un colloquio (post03, reel)
- [x] 21 L'IA ha fatto i conti di casa: ecco come (post14)
- [x] 22 Quello che l'IA NON deve sapere di te (post16)
- [x] 26 10 domande da fare all'IA prima di un acquisto (post15, reel)
- [ ] 27 (non pubblicato) Scrivi post per la tua attività per un mese (post20)
- [ ] 28 Gli strumenti IA del mese: cosa vale la pena provare
- [x] 30 Il prompt più utile che conosco (post19, reel: 4 prompt più utili)
- [ ] 31 (non pubblicato) Propositi 2027 che durano: 4 prompt (post21, reel)
(I reel 4, 8, 9, 14, 17, 19, 23, 24, 25, 29 richiedono registrazioni di Diego: preparare solo i copioni.)

## Registro pubblicazioni
| Data | Post | Idea |
| --- | --- | --- |
| 2026-10-21 10:00 | post01 carosello | 1 |
| 2026-10-22 10:00 | post02 carosello | 12 |
| 2026-10-24 10:00 | post03 reel | 20 |
| 2026-10-21 19:30 | post00 Comincia da qui (da fissare) | - |
| 2026-10-23 18:00 | post04 reel | serie mestieri: elettricista |
| 2026-10-25 18:00 | post05 trial reel | 4 trucchi ChatGPT |
| 2026-12-08 10:00 | post06 carosello | 6 |
| 2026-12-09 10:00 | post07 reel | 5 |
| 2026-12-10 10:00 | post08 carosello | serie mestieri: ristoratore |
| 2026-12-12 10:00 | post09 trial reel (ERRORE: non pubblicato, soglia follower trial reel) | 7 |
| 2026-12-15 10:00 | post10 carosello | 10 |
| 2026-12-16 10:00 | post11 reel | 15 |
| 2026-12-17 10:00 | post12 carosello | 13 |
| 2026-12-19 10:00 | post13 reel | serie mestieri: parrucchiere |
| 2026-12-22 10:00 | post14 carosello | 21 |
| 2026-12-23 10:00 | post15 reel | 26 |
| 2026-12-24 10:00 | post16 carosello | 22 |
| 2026-12-26 10:00 | post17 reel | 18 |
| 2026-12-29 10:00 | post18 carosello | 11 |
| 2026-12-30 10:00 | post19 reel | 30 |
| 2026-12-31 10:00 | post22 reel 3D (al posto del carosello post20, mai pubblicato) | palco |
| 2027-01-02 10:00 | post23 reel 3D (al posto del reel post21, mai pubblicato) | mixer |

Nota 07/12/2026: nessun post pubblicato tra il 26/10 e il 6/12. Dicembre: 4/20 post usati. Statistiche finora: reel colloquio 21 copertura, reel elettricista 8, caroselli 0; salvataggi e condivisioni ancora a zero.

Nota 14/12/2026: settimana 7-13/12 → follower 0 (nessun nuovo), reel PDF 14 copertura e 0 salvataggi, caroselli 0 copertura. Dicembre: 8/20 post usati (incluso post09 in errore). I reel rendono più dei caroselli: dare priorità ai reel.

Nota 21/12/2026: settimana 14-20/12 → 0 follower nuovi; reel studio (post11) 76 copertura e 82 visualizzazioni ma tempo medio di visione 2,3 s; reel parrucchiere 1 copertura; caroselli 0 copertura; salvataggi e condivisioni ancora a zero. Questa settimana nessun post della serie mestieri (finora rende meno) e solo REEL, niente trial reel. Dicembre: 12/20 post usati (incluso post09 in errore).

Nota 28/12/2026: settimana 21-27/12 → 0 follower nuovi; copertura totale 4 (solo reel nomi post17: 4 copertura, tempo medio di visione 0,9 s, skip rate 100%); reel acquisti post15 0, caroselli post14 e post16 0 copertura; salvataggi e condivisioni ancora a zero. Programmati post18-21 tutti come REEL/POST normali (niente trial reel: soglia follower). Dicembre: 15/20 post usati (incluso post09 in errore); gennaio: 1/20.
