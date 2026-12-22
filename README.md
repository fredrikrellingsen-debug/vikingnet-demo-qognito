# vikingnet-demo-qognito

Dedikert GitHub Pages-repo for **Qognito**-kundedemoer fra Vikingnet.

## URL-mønster

Hver kundedemo publiseres i sin egen undermappe og blir tilgjengelig på:

`https://fredrikrellingsen-debug.github.io/vikingnet-demo-qognito/<slug>/`

Eksempel:
- `piritucoffee-com-demo/` → `https://fredrikrellingsen-debug.github.io/vikingnet-demo-qognito/piritucoffee-com-demo/`

## Kuratert bildebank (`assets/curated/`)

Mappen `assets/curated/<vertikal>/` inneholder **152** kvalitetssikrede lokale bilder fordelt på **19** bransjevertikaler (`advokat`, `anlegg`, `arkitekt`, `b2b_generell`, `bygg`, `eiendom`, `elektro`, `frisor`, `hage`, `helse`, `hotell_mat`, `industri`, `it`, `radgivning`, `regnskap`, `rekruttering`, `renhold`, `transport`, `vvs`).

- Alle bilder er ferdig nedlastet og har bredde `>= 600px`.
- Bruk alltid lokale kopier eller relative stier fra `assets/curated/<vertikal>/` – aldri eksterne hotlinks.

## Valideringskrav

Før commit og publisering skal hele repoet passere streng deterministisk validering uten kritiske feil eller advarsler:

```bash
python D:\Agenter\kundekontakt\scripts\validate_demos.py --root D:\Github\vikingnet-demo-qognito --strict
```

Kravene inkluderer:
- `0` dupliserte bilde-URL-er og `0` dupliserte bilde-SHA-256-hasher per HTML-side
- `0` eksterne bilde-hotlinks og `0` manglende lokale bildefiler
- Alle rasterbilder `>= 600px` bredde og `< 500 KB`
- Eksplisitte dimensjoner (`width`/`height` eller `aspect-*`), `<meta name="viewport">`, `<html lang="nb">` og skreddersydd favicon
