# Video Prevoditelj — web-stranica

Javna informativna stranica neovisnog projekta Video Prevoditelj.

## Sadržaj

- Višejezično usmjerenje proizvoda: prijevod između odabranih izvornih i ciljnih jezika.
- Hrvatski i engleski jezik sučelja web-stranice.
- Planirane mogućnosti: više govornika, generiranje govora, prijevod teksta ugrađenog u sliku, sinkronizacija i očuvanje izvornog zvuka.
- Opis automatskih provjera kvalitete prijevoda, govora i vremenske usklađenosti.

Stranica je statična i trenutačno ne obrađuje niti prenosi videozapise. Opisane mogućnosti predstavljaju smjer razvoja proizvoda, a ne tvrdnju da su sve funkcije već dostupne.

## Lokalni pregled

Otvorite `index.html` u pregledniku. Stranica ne zahtijeva instalaciju ni poslužitelj.

## Git grane

- `main` — trenutačna javna verzija.
- `website/multilingual` — razvoj višejezične web-stranice.

Promjene se najprije razvijaju i provjeravaju na razvojnoj grani. U `main` se prenose tek nakon pregleda.

## Objavljivanje putem GitHub Pages

1. U repozitoriju otvorite **Settings → Pages**.
2. Pod **Build and deployment** odaberite **Deploy from a branch**.
3. Odaberite granu `main` i mapu `/ (root)), zatim kliknite **Save**.
4. Nakon objave GitHub će prikazati adresu stranice.

## Sigurnost

Ne pohranjujte API ključeve, lozinke, privatne podatke ni korisničke datoteke u javni repozitorij. Lokalni `.env` zapisi i privremene razvojne datoteke ignoriraju se putem `.gitignore`.
