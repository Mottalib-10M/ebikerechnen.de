# Tour 1 des testeurs naïfs — ebikerechnen.de — 2026-12-12 (commit f4d8853)

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 Sabine, 45, Köln, Dienstrad 3.600 € / 3.299 € / 92 € | 8 | 8 | 8 |
| 2 Jonas, 24, Leipzig, S-Pedelec, permis B | 8 | 8 | 8 |
| 3 Helmut, 61, Kassel, occasion 1.500 € / neuf 3.000 € / 4 ans | 7 | 7 | 7 |

Seuils atteints, mais des défauts réels corrigés (tour 2 sur la version corrigée) :
- occasion : « Braucht es bald einen neuen Akku? » coché Ja se lisait comme une réponse → **corrigé** (« Einen neuen Akku mit einrechnen? » + aide) ; durée de vie 6 ans cachée → **corrigé** (note du résultat dit l'hypothèse et le calcul) ; « Gebraucht mit Akku-Rücklage » ambigu → **corrigé** (« Gebraucht insgesamt, mit/ohne neuen Akku ») ; « Nächster Schritt » vers le Dienstrad hors sujet → **corrigé** (négocier, faire lire la batterie).
- accueil : carte « was netto bleibt 63 € » contraire au calcul → **corrigé** (« so viel weniger netto im Monat ») ; carte « Ab dieser Geschwindigkeit … 25 km/h » → **corrigé** (« Darüber gelten … »).
- S-Pedelec : « Ihr Führerschein deckt Klasse AM ab: » → **corrigé** (« enthält Klasse AM. Das brauchen Sie noch ») ; « neues Kennzeichen ab 1. März 2027 » → **corrigé** (l'actuel vaut jusqu'à la veille).
- Dienstrad : « Arbeitsort in Sachsen » incompris → **corrigé** (aide d'une ligne).
- Photos vides Stromer/Diamant sur l'accueil → **non retenu** : fichiers présents et lisibles, `loading="lazy"` non déclenché par la capture pleine page.
- Liste « Kinder unter 25 » affichée ouverte → **non retenu** : rendu du select dans la capture « replis » ; 6 choix, la trame impose une liste au-delà de 5.
- Fiche modèle : rate en % de l'UVP vs € dans le Dienstrad-Rechner → **non retenu** : la fiche compare des offres au même prix (le % est le format des loueurs) ; le Dienstrad-Rechner prend l'euro.
- Verdict « lohnt sich » en clair, échelle de la perte de retraite → **non retenu** : la ligne « Ersparnis gegenüber dem Kauf » et la FAQ « Warum sinkt meine Rente » le disent déjà.
