# Testeurs naïfs — ebikerechnen.de — tour 2 du 2026-12-12 (commit 48dbac1)

Tour 1 (commit f4d8853, notes 8/8/8, 8/8/8, 7/7/7) et ses corrections : `tour1/synthese.md`.

| Testeur | Clarté | Facilité | Utilité |
|---|---|---|---|
| 1 Sabine, 45, Köln, Dienstrad 3.600 € / 3.299 € / 92 € | 8 | 8 | 7 |
| 2 Jonas, 24, Leipzig, S-Pedelec, permis B | 8 | 8 | 7 |
| 3 Helmut, 61, Kassel, occasion 1.500 € / neuf 3.000 € / 4 ans | 7 | 7 | 8 |

Moyennes : clarté 7,7 · facilité 7,7 · utilité 7,3.

## Difficultés et décisions

- Photos vides (Stromer ST5, Diamant Suvea, une troisième) sur l'accueil → **non retenu** : les 8 fichiers sont dans dist/ et se décodent ; `loading="lazy"` n'est pas déclenché par la capture pleine page (les cartes plus haut s'affichent).
- Listes déroulantes affichées ouvertes (enfants, usage) → **non retenu** : rendu d'un `<select>` dans la capture « replis » ; la trame impose la liste au-delà de 5 choix.
- Ligne retraite « 2,48 € weniger … ein Leben lang » sans échelle → **non retenu** : réponse dans la FAQ « Warum sinkt meine Rente » ; un cumul sur 20 ans supposerait une durée de retraite.
- Kirchensteuer « keine » par défaut, replié → **non retenu** : le résumé « Derzeit » l'affiche sous le formulaire ; défaut le plus fréquent (moins de la moitié des salariés la paient).
- Übernahme 17 % sans source, montant en € absent du résultat → **non retenu** : aide sous le champ (« steht im Angebot ») et montant dans le détail du calcul.
- « Ihr Führerschein enthält Klasse AM » alors qu'il a coché B → **non retenu** : la phrase est juste (B inclut AM) ; « Klasse B » est rappelé par le bouton coché juste au-dessus.
- Prix de la plaque absent du résultat, type de casque → **non retenu** : prix variable par assureur (FAQ), « geeigneter Schutzhelm » est le terme de § 21a StVO, sans norme imposée.
- « die sechs Pflichten » vs trois lignes au résultat → **non retenu** : le résultat montre les obligations qui dépendent de l'âge et du permis ; le texte liste aussi les trois communes.
- Occasion : hypothèses 6 ans / 700 € repliées → **non retenu** : elles sont dites dans la note du résultat depuis le tour 1 et modifiables dans le repli.
- « Verhandeln Sie den Preis » sans montant → **non retenu** : le prix d'équilibre dépend des deux hypothèses ; noté pour une version suivante.
- Akku « Ja » coché d'office → **non retenu** : choix prudent, expliqué par l'aide « sicherer mit Ja » ; « Nein » à un clic.
