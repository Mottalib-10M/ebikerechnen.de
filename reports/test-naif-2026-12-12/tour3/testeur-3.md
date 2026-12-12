# Test naïf ebikerechnen.de, testeur 3 : Helmut, 61 ans, près de Kassel

Persona : bientôt retraité, utilise son téléphone pour WhatsApp et la météo, lit lentement, se méfie des sites qui demandent des données, ne comprend pas les abréviations. On lui propose un E-Bike d'occasion de 4 ans à 1.500 € ; le neuf comparable coûte 3.000 €. Sa question : l'occasion est-elle une bonne affaire, ou vaut-il mieux acheter neuf ?

Avant le site, il n'a vu que le résultat Google « E-Bike gebraucht kaufen: Preis prüfen ».

Images ouvertes : les 40 du lot, dans l'ordre (son cas 10, menu 02, accueil 01, Dienstrad 03, S-Pedelec 04). Je n'ai ouvert aucune image de référence.

---

## 1. Concept

**Après 5 secondes** (capture `10-…-1.png`) : « E-Bike gebraucht: lohnt sich das ältere Rad wirklich? » C'est mot pour mot sa question. Il croit avoir trouvé un calculateur « occasion ou neuf ». Les trois champs (« Angebotspreis gebraucht », « Preis eines vergleichbaren neuen Rads », « Alter des Gebrauchten ») sont ceux qu'il a en tête. La promesse de Google (« Preis prüfen ») est tenue. C'est clair.

**Après 2 minutes** : il a son verdict en grand, « Nein, neu ist pro Jahr günstiger », puis il a fait défiler. Il comprend que le site est un ensemble de calculateurs autour de l'E-Bike : vélo de fonction, leasing, S-Pedelec, modèles, marques. Ce site s'adresse à quelqu'un qui achète un vélo électrique en Allemagne. La plupart des pages visent plutôt des salariés (« Dienstrad », « Bruttogehalt », « Steuerklasse ») ; un retraité s'y sent moins concerné. Pour lui, le bénéfice concret est un oui ou non chiffré sur une offre précise, sans rien donner de personnel. La phrase « Berechnet auf Ihrem Handy oder Computer, nichts wird gesendet » le rassure.

Concept : clair sur sa page d'arrivée. Il l'est nettement moins sur l'accueil, qui parle d'abord de trouver un modèle et du vélo de fonction.

## 2. « Tout le monde peut-il comprendre ? »

**Verdict : la question et la réponse, oui. Le raisonnement, non.** Tout le monde comprend le verdict rouge. Helmut décroche à trois endroits :

- **« pro verbleibendem Jahr »** : il raisonne en prix total, pas en prix par année restante. Il voit « Gebraucht insgesamt, mit neuem Akku 2.200 € » sous « Neu pro Jahr 500 € », et 2.200 € reste inférieur à 3.000 €. Pour lui, le verdict « neu ist günstiger » contredit les chiffres affichés juste en dessous.
- **L'hypothèse des 6 ans** : tout repose sur « Angenommen: ein E-Bike hält 6 Jahre. Bei 4 Jahren Alter bleiben 2 Jahre ». Cette phrase arrive après les chiffres, en petit. Or c'est elle qui fait basculer le verdict. Helmut peut très bien penser que son vélo durera 10 ans.
- **Le bouton « Ja » déjà enfoncé** sur « Einen neuen Akku mit einrechnen? » : il n'a rien choisi, mais 700 € sont ajoutés. Il ne sait pas que c'est un réglage par défaut qui change la réponse.

Mots qui coincent : « Abschlag gegenüber neu », « Akku … auslesen », « Ersatzakku », « Nutzungsdauer », et sur les autres pages « UVP », « Klasse AM », « Nm », « Wh », « 0,25-%-Regel ».

## 3. Parcours écran par écran

| Capture | Ce qu'il croit, ce qu'il fait | Compris / coince |
|---|---|---|
| `10-…-1.png` | Titre = sa question. Il tape 1.500, 3.000, 4. Il voit « Einen neuen Akku mit einrechnen? » avec « Ja » déjà en rouge, et sous les boutons « Bei einem Rad, das schon einige Jahre alt ist, sicherer mit Ja. » | **Compris.** Petite hésitation : il n'a pas touché « Ja ». Le chapeau promet « den Zustand des Akkus » (l'état de la batterie), mais aucun champ ne demande cet état. |
| `10-…-suite1.png` | « Genauer rechnen: 2 weitere Angaben … Preis eines Ersatzakkus: 700 € / Gesamte Nutzungsdauer: 6 Jahre ». Puis le gros verdict « NEIN – Nein, neu ist pro Jahr günstiger », 1.100 € contre 500 €. | **Verdict compris.** Il coince sur « 2.200 € insgesamt » : c'est moins que 3.000 €, alors pourquoi « neu günstiger » ? « Abschlag gegenüber neu 50 % » : il ne voit pas ce que cela apporte. |
| `10-…-suite2.png` | « Angenommen: ein E-Bike hält 6 Jahre… (änderbar unter „Genauer rechnen“) ». « Nächster Schritt: Verhandeln Sie den Preis oder lassen Sie den Akku beim Händler auslesen ». | **À moitié.** C'est ici qu'il comprend la logique, mais après le verdict. « Verhandeln » : jusqu'à combien ? Le site ne le dit pas. « Beim Händler » : son vendeur est peut-être un particulier. Le texte du dessous (3 ans, 1.900 €, 633 € contre 667 €) donne un cas où l'occasion gagne : il confond un instant ce cas avec le sien. |
| `10-…-suite3.png` | Questions fréquentes : « Wie erkenne ich, ob der Akku … noch gut ist? », « … gestohlen ist? » | **Compris et utile** : ce sont exactement ses inquiétudes d'acheteur d'occasion. Les blocs « Ausführlich: Regeln, Ausnahmen, Beispiele » et « Gesetze, Erlasse und Datenblätter » ne lui parlent pas. |
| `10-…-suite4/5.png` | « Weiterrechnen » : Akku, günstig, Versicherung, kaufen. Encadré éditeur « Radif Partners », « Aktualisiert am 12. Dezember 2026 ». | **Compris.** La date récente le rassure. « Dienstrad netto nach der 0,25-%-Regel » : charabia pour lui. |
| `10-…-replis-1 à 3` | Il ouvre « Genauer rechnen » : « Preis eines Ersatzakkus 700 € – Beim Händler oder Hersteller für genau dieses Modell erfragen » et « Gesamte Nutzungsdauer, die Sie erwarten 6 Jahre ». | **Compris.** C'est là qu'il peut mettre 8 ou 10 ans. Encore faut-il qu'il comprenne que ce chiffre décide de tout. |
| `10-…-replis-suite3` | Texte déplié : facture d'origine, numéro de cadre, diagnostic de batterie, « Ein Rad ohne Rechnung … lassen Sie stehen ». | **Très utile et concret.** C'est une liste de contrôle d'achat. Elle est malheureusement cachée derrière « Den Rest dieser Antwort lesen ». |
| `02-menu-1 / suite1` | Long menu : Dienstrad, Kaufen, Radtypen, Lastenrad, Regeln & Akku, Marken. | **Compris** : « E-Bike gebraucht » est sous « Kaufen ». Le menu est long, avec beaucoup de noms de marques et de sigles (E-MTB, S-Pedelec). |
| `01-accueil-1` | « E-Bike 2026: das passende Rad finden und durchrechnen ». Un outil demande « Wofür vor allem? Einsatz wählen » et un budget de 3.999 €. | **Il coince.** Rien ne parle d'occasion ici. Le résultat dit seulement « Einsatz wählen – Wählen Sie, um das Ergebnis zu sehen ». S'il était arrivé par l'accueil, il ne saurait pas où aller. |
| `01-accueil-replis-1` | Liste « Trekking, City, SUV-E-Bike, E-MTB, Lastenrad, S-Pedelec ». | Il comprend « City » et « Trekking ». « SUV-E-Bike » et « E-MTB » ne lui disent rien. |
| `01-accueil-suite1/2`, `replis-suite2/3` | Encadrés « 63 € » (Dienstrad), « 0,24 € » (une charge), « 25 km/h ». | « 0,24 € pour une charge » lui parle. « 63 € statt 109 € Rate, bei 4.000 € brutto, Klasse I » ne le concerne pas, puisqu'il n'est bientôt plus salarié. |
| `01-accueil-suite3 à 6` | Modèles avec photo : Urban Arrow, Tern, Kalkhoff, Specialized… puis **deux grandes cartes blanches sans photo** (Stromer ST5, Diamant Suvea). | **Ça l'inquiète.** Pour lui, une image vide veut dire que « le site est cassé ». Les modèles listés sont chers (de 2.799 à 11.990 €) et rien ne parle d'occasion. |
| `01-accueil-suite7 à 10` | Rubriques en cartes, questions fréquentes, dont « Was ist ein fünf Jahre altes E-Bike noch wert? » | Cette question le concerne directement, mais elle est noyée tout en bas de l'accueil. |
| `03-de-dienstrad-rechner-*` | Vélo de fonction : salaire brut, Steuerklasse, UVP, Kirchensteuer, Krankenkasse, Sachsen. | **Hors sujet pour lui.** Bon point : le bandeau « Beispiel … — nicht Ihr Ergebnis ». Ce bandeau d'exemple n'existe pas sur la page occasion, mais là il a tapé ses propres chiffres, donc ce n'est pas gênant. |
| `04-de-s-pedelec-1 / replis-1` | « S-Pedelec: was Sie für 45 km/h brauchen », âge et permis. | Compris, mais pas sa question. « Kleinkraftrad » et « Mofa-Prüfbescheinigung » restent obscurs. |

## 4. Chaque fonction

| Fonction | Trouvée ? | Comprise ? | Utile pour lui ? | Évidence /5 |
|---|---|---|---|---|
| Calculateur « E-Bike gebraucht » (sa page) | Oui, arrivée directe depuis Google | Le verdict oui ; la logique « par année restante », non | Oui, c'est sa question | 4 |
| Option « neuen Akku mit einrechnen » | Oui | À moitié : il ignore que « Ja » est pré-choisi et pèse 700 € | Oui | 3 |
| « Genauer rechnen » (prix batterie, durée de vie) | Oui, cadre rouge visible | Oui une fois ouvert, mais il ne mesure pas que la durée décide du verdict | Oui, décisif | 3 |
| « Nächster Schritt » | Oui | Oui, sauf « auslesen » | Oui, mais sans prix cible | 3 |
| Texte déplié (facture, numéro de cadre, diagnostic) | Seulement s'il touche « Den Rest dieser Antwort lesen » | Oui | Très utile | 2 |
| Questions fréquentes (batterie, vol, garantie) | Oui en défilant | Oui | Oui | 4 |
| Calculateur de l'accueil (choix d'un modèle) | Oui | Oui | Non, il a déjà son vélo en vue | 3 |
| Menu | Oui | Oui, mais long et plein de sigles | Moyen | 3 |
| Dienstrad-Rechner | Oui | Non, trop technique pour lui | Non, il n'est plus salarié | 2 |
| S-Pedelec | Oui | Moyennement | Non | 3 |

## 5. Enchaînement et navigation

- Depuis Google, l'arrivée est directe et juste : sa page, son outil, sa question en titre. C'est le point fort.
- Le fil d'Ariane « Start / E-Bike gebraucht » est clair.
- Du verdict, la page renvoie vers « Was der Akku kostet → » : c'est logique, puisque la batterie est le nœud du problème.
- « Weiterrechnen » propose des pistes cohérentes (Akku, günstig, Versicherung, kaufen).
- Rupture à l'accueil : l'outil principal sert à choisir un modèle neuf. Rien ne renvoie vers « gebraucht » en haut de page. Un visiteur arrivé par l'accueil avec une offre d'occasion doit passer par le menu ou descendre jusqu'aux cartes « Kaufen ».
- Le pied de page « Über diese Website, Impressum und alle Seiten » est replié. Il le trouve, mais il faut l'ouvrir.

## 6. Difficultés classées

1. **Le verdict semble contredire les chiffres** (`10-…-suite1.png`)
   - Vécu : « Gebraucht insgesamt 2.200 € », c'est moins que 3.000 € neuf, et pourtant « neu ist günstiger ». Il doute du calcul, ou de lui-même.
   - Recommandation : mettre l'explication avant les chiffres, juste sous le verdict, en une phrase de bon sens.
   - Texte de remplacement : « Das gebrauchte Rad kostet mit neuem Akku 2.200 €, hält aber voraussichtlich nur noch 2 Jahre. Das neue kostet 3.000 € und hält 6 Jahre. Pro Jahr zahlen Sie gebraucht 1.100 €, neu 500 €. »

2. **L'hypothèse des 6 ans décide de tout, mais arrive après le verdict, en petit** (`10-…-suite2.png`)
   - Vécu : il ne sait pas que s'il compte 8 ou 10 ans de vie, la réponse peut s'inverser.
   - Recommandation : sortir « Wie viele Jahre hält ein E-Bike insgesamt? » de « Genauer rechnen » et le placer dans les champs visibles. Sinon, écrire sous le verdict : « Bei 8 Jahren Lebensdauer wäre das Ergebnis: … ».

3. **Pas de prix cible pour négocier** (`10-…-suite2.png`)
   - Vécu : « Verhandeln Sie den Preis ». Il veut savoir jusqu'à combien.
   - Recommandation : afficher le prix d'équilibre.
   - Texte de remplacement : « Damit sich das gebrauchte Rad lohnt, dürfte es höchstens 300 € kosten (mit neuem Akku) bzw. 1.000 € (ohne neuen Akku). »

4. **« Ja » pré-coché pour la nouvelle batterie** (`10-…-1.png`)
   - Vécu : il n'a rien choisi, mais 700 € sont ajoutés en silence. Il ne voit pas le résultat avec « Nein ».
   - Recommandation : afficher les deux résultats côte à côte (« mit neuem Akku / ohne neuen Akku »). Le texte de la page promet d'ailleurs déjà : « Der Rechner zeigt, ob sich das Angebot für Sie lohnt, mit und ohne neuen Akku. »

5. **Le chapeau promet « den Zustand des Akkus », mais aucun champ ne le demande** (`10-…-1.png`)
   - Vécu : il cherche où indiquer que la batterie « tient encore bien », et ne trouve pas.
   - Recommandation : soit ajouter un choix « Akku: gut / schwach / unbekannt », soit corriger le chapeau.
   - Texte de remplacement : « Geben Sie Angebotspreis, Neupreis und Alter ein und ob ein neuer Akku fällig wird. »

6. **Mots techniques sans explication** (`10-…-suite1/2.png`)
   - « Abschlag gegenüber neu » → « Wie viel billiger als neu ».
   - « den Akku beim Händler auslesen lassen » → « den Akku in einer Fahrradwerkstatt prüfen lassen (Ladezyklen und Restkapazität) ».

7. **La liste de contrôle d'achat est cachée** (`10-…-suite2.png` → `replis-suite3`)
   - Vécu : la partie la plus concrète (facture d'origine, numéro de cadre, diagnostic, « lassen Sie stehen ») est repliée sous « Den Rest dieser Antwort lesen ».
   - Recommandation : la mettre en liste visible de 4 points sous « Nächster Schritt ».

8. **Accueil : cartes sans photo et aucune entrée « occasion »** (`01-accueil-suite5/6`, `01-accueil-1`)
   - Vécu : deux grands cadres blancs vides (Stromer ST5, Diamant Suvea) lui font croire à une panne. L'outil de l'accueil ne parle que de choisir un modèle neuf.
   - Recommandation : corriger ou retirer les images manquantes, et ajouter sous le chapeau de l'accueil un lien direct.
   - Texte : « Gebrauchtes Angebot? Prüfen Sie hier, ob es sich lohnt → »

## 7. À garder

- Le titre de la page occasion, qui reprend mot pour mot la question de l'utilisateur.
- Trois champs seulement, en clair, avec l'unité dans la case (€, Jahre).
- Le verdict en très gros et en couleur, « Nein, neu ist pro Jahr günstiger » : on ne peut pas le rater.
- « Berechnet auf Ihrem Handy oder Computer, nichts wird gesendet » et « unabhängig von Händlern, Herstellern und Leasinganbietern » : décisif pour quelqu'un qui se méfie.
- « Genauer rechnen » qui affiche les valeurs utilisées même fermé (« Derzeit: … 700 € … 6 Jahre »).
- Les questions fréquentes sur la batterie, le vol, la garantie et les retours de leasing : ce sont les vraies inquiétudes d'un acheteur d'occasion.
- Le bandeau « Beispiel … — nicht Ihr Ergebnis » des autres calculateurs.
- La date « Aktualisiert am 12. Dezember 2026 ».

## 8. Notes

Clarté : 8/10
Facilité : 7/10
Utilité : 7/10

- **Clarté** : dès le premier écran de sa page, il sait ce que fait l'outil et que c'est pour lui. Ce serait moins vrai s'il arrivait par l'accueil.
- **Facilité** : il obtient seul un verdict en moins d'une minute. Il hésite toutefois sur le « Ja » pré-choisi et sur la contradiction apparente entre 2.200 € et 3.000 €.
- **Utilité** : la réponse à sa question est là, chiffrée. Mais elle repose sur une durée de vie supposée qu'il n'a pas choisie, et elle ne lui donne pas le prix à négocier.
