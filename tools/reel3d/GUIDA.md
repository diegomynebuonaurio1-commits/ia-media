# Reel 3D "da grezzo a finito" - come farne uno

Formula fissa: 2-4 s di risultato finito (gancio), stacco sulla versione grezza, consiglio, 6 passaggi numerati che
trasformano la scena, finale a tempo di musica, scheda con le 6 richieste da salvare. 38-44 s, 1080x1920, 30 fps.
Tema: SOLO mondo dello spettacolo dal vivo. Grafica, testi e soggetti originali, mai marchi, loghi, modelli o persone reali.

## Passi
1. `bash tools/reel3d/setup.sh` (una volta per sessione).
2. Scegli il soggetto da STRATEGIA.md. Scrivi `postNN/spec.json` copiando la struttura di `post23/spec.json`.
3. Scrivi la scena `tools/reel3d/scenes/<nome>.js`. Leggi prima `scenes/mixer.js` (la piu' completa) e `lib.js`.
   Una scena esporta `create({r,TL,T,S})` e restituisce `{scene,camera,update(t),captionY?(t)}`; `update` restituisce `{bloom,exposure}`.
   `T.raw/T.tip/S[0..5]/T.drop/T.card/T.end` sono i tempi in secondi; `TL.beat` la durata di un battito; `TL.spec[fotogramma][0..15]` lo spettro vero della musica (0-1).
   Per t<T.raw la scena deve essere FINITA e accesa. `palco.js` si puo' riusare come sfondo (vedi mixer.js).
4. `cd tools/reel3d; D=lavoro/NN; mkdir -p $D; python3 voce.py ../../postNN/spec.json $D && python3 audio.py ../../postNN/spec.json $D`
   voce.py riascolta ogni frase: se segna ERR (a parte numeri in cifre) riscrivi la frase o aggiungi "pron". Voce 8, frasi corte, niente parole inglesi se c'e' quella italiana.
5. Prove: `node rec.cjs still $D 1 <un istante per ogni passaggio> ...` e GUARDA i fotogrammi (s_*.jpg) a dimensione leggibile. Correggi finche' sono belli:
   soggetto ben inquadrato, niente zone tutte nere, titolo leggibile, sottotitoli che non coprono il soggetto, ogni passaggio si nota subito.
6. Render (10-20 minuti): `nohup node rec.cjs vid $D > $D/log 2>&1 &` e poi attendi in primo piano con cicli di `sleep` da meno di 10 minuti finche' il log dice REEL PRONTO.
   Se si interrompe, rilancia lo stesso comando: riparte dai pezzi mancanti. Se cambi la scena, cancella prima i `seg_*.mp4` interessati (150 fotogrammi l'uno).
7. `python3 controlla.py $D` e guarda `foglio.jpg`. Poi copia `$D/reel.mp4` in `postNN/reel.mp4`.

Varia sempre: musica (`bpm` 100-132, `seed`, `accordi` am/dm/em/fm, `arp` e `basso` a/b/c, `tono` -3..4), gancio, consiglio, movimento di camera, colori delle luci.
Onesta': i testi non devono dichiarare cose false (es. "6 frasi dopo" se non e' andata cosi'); i consigli devono essere utili davvero.
