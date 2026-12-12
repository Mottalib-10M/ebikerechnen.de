# Test naïf ebikerechnen.de, testeur 2 (2026-12-12)

Persona : Jonas, 24 ans, étudiant à Leipzig, permis B, très rapide sur téléphone. Il pense acheter un S-Pedelec (45 km/h) pour aller à la fac et veut savoir s'il a le droit de le conduire et ce qu'il lui faut (plaque, casque, piste cyclable). Il vient du résultat Google « S-Pedelec: Führerschein, Kennzeichen, Helm ». Son cas : /de/s-pedelec/ avec Alter 24 et Klasse B (Auto).

## 1. Concept

**Après 5 s (09-de-s-pedelec-24-2-1)** : « C'est exactement ma question. » Le titre « S-Pedelec: was Sie für 45 km/h brauchen » reprend le résultat Google, et l'encadré « Darf ich ein S-Pedelec fahren, und was brauche ich? » pose sa question mot pour mot. Il voit deux champs (âge, permis) et, en bas de l'écran, déjà « Ja, Sie dürfen » en vert. Il comprend tout de suite que c'est un outil qui répond oui ou non selon son âge et son permis.

**Après 2 min** : il comprend que le site s'appelle « E-Bike Rechnen », qu'il couvre l'achat de vélos électriques en général (leasing, Dienstrad, modèles, batterie) et que la page S-Pedelec n'en est qu'une partie. Pour lui, le site sert à vérifier une règle avant d'acheter. Le reste (Dienstrad, Lastenrad, marques) ne le concerne pas : il est étudiant, sans employeur, donc sans vélo de fonction.

**Clair ?** Oui pour sa page, et très vite. **Pour qui ?** Quelqu'un qui hésite à acheter un vélo électrique en Allemagne. **Bénéfice concret pour lui** : en moins de 10 s, il sait qu'il a le droit de conduire avec son permis B, et il voit trois obligations (plaque d'assurance, casque, pas de piste cyclable) plus une première action à faire (souscrire l'assurance).

## 2. « Tout le monde peut-il comprendre ? »

Verdict : **oui pour le résultat, non pour les textes autour.** Le bloc résultat se lit sans effort. Trois points font décrocher :

- « Ihr Führerschein enthält Klasse AM. » Il a coché B, on lui parle de AM. Il lui faut une seconde, et ce n'est pas sûr qu'il comprenne, pour saisir que B inclut AM. Quelqu'un de moins vif pourrait croire qu'il lui manque quelque chose.
- La ligne « Versicherungskennzeichen » : « Pflicht; das aktuelle gilt bis zum Tag vor dem 1. März 2027, dann braucht es ein neues » est une phrase tortueuse. « Bis zum Tag vor dem 1. März » oblige à faire un calcul pour arriver au 28 février.
- Le texte sous le simulateur, fait pour les juristes : « Fahrraddefinition des § 1 Abs. 3 StVG », « Kleinkraftrad der Klasse L1e-B », « § 39 Abs. 7 StVO ». Jonas décroche à la deuxième ligne. Il n'en a pas besoin, mais ça montre que la page ne parle pas toujours comme lui.

## 3. Parcours écran par écran

| Écran | Ce qu'il comprend / ce qui coince |
|---|---|
| 09-de-s-pedelec-24-2-1 | **Compris.** Le titre et la question collent à sa recherche. Il a tapé 24, et « Klasse B (Auto) » est déjà en rouge, donc sélectionné. « Ja, Sie dürfen » est visible sans faire défiler. **Coince un peu** : « Ihr Führerschein enthält Klasse AM », alors qu'il a choisi B. Le mot « Kleinkraftrad » dans le chapeau l'inquiète (« donc c'est une moto ? »), sans plus d'explication à cet endroit. |
| 09-…-suite1 | **Compris** : Helm « Pflicht », Radweg « nicht erlaubt, Sie fahren auf der Fahrbahn ». C'est net. **Coince** : la ligne plaque, écrite en gras et entièrement de la même façon (le libellé « Versicherungskennzeichen » n'est pas en gris comme « Helm » et « Radweg », donc on ne distingue pas l'étiquette de la réponse). Il ne sait pas combien ça coûte. « Geeigneter Schutzhelm » : un casque de vélo suffit-il ? Rien ne le dit. Le lien « Versicherung und Zeitwert → » : « Zeitwert ? Je veux une plaque, pas assurer la valeur de mon vélo. » Il hésite à cliquer. |
| 09-…-suite2 | « S-Pedelec im Straßenverkehr: die sechs Pflichten ». Il en a vu trois dans le résultat. Lesquelles sont les six ? Il ne compte pas, il fait défiler. Le paragraphe juridique le perd. Il voit « Den Rest dieser Antwort lesen ». |
| 09-…-suite3 | **Utile** : FAQ « Reicht mein Autoführerschein für ein S-Pedelec? » (confirmation) et surtout « Was kostet das Versicherungskennzeichen für ein S-Pedelec? », c'est ce qui lui manquait. Mais c'est replié, tout en bas. « Weiterrechnen » : Pedelec, E-Bike-Versicherung, cartes claires. |
| 09-…-suite4 / suite5 | Dienstrad-Rechner et Akku : pas pour lui. Bloc éditeur, « Aktualisiert am 12. Dezember 2026 », ça rassure sur la fraîcheur. Pied de page replié. |
| 09-…-replis-1 / replis-suite1 | « Quellen » ouvert : « § 6 Abs. 3 und § 10 FeV; § 3 Abs. 3, § 4 Abs. 3 und § 52 FZV (Verkehrsjahr ab 1. März)… ». Il ne lit pas, mais le fait que ce soit sourcé rassure. « Verkehrsjahr ab 1. März » explique enfin pourquoi la date de la plaque est le 1er mars, sauf que c'est caché ici. |
| 09-…-replis-suite2 | Le texte complet énumère : AM, âge minimum 15 ans, plaque qui change chaque 1er mars, casque, pas de pistes cyclables. Il compte 5 choses, pas 6. Phrase utile : « die in jedem Autoführerschein der Klasse B enthalten ist », c'est la réponse claire qui manquait en haut. |
| 09-…-replis-suite3 | Tableau « Die Pflichten auf einen Blick », avec Führerschein, Mindestalter, Zulassung, Versicherungskennzeichen… Lisible, mais il répète le résultat sous forme juridique (« Rechtsgrundlage § 6 FeV »). |
| 02-menu-1 / suite1 | Menu clair, rubriques avec sous-titre. Il trouve « S-Pedelec » sous « Regeln & Akku ». C'est logique, mais il ne l'aurait pas cherché là spontanément, une règle de conduite n'ayant rien à voir avec une batterie. |
| 01-accueil-1 | « E-Bike 2026: das passende Rad finden und durchrechnen ». Il comprend que c'est un site d'aide à l'achat. Le simulateur demande « Wofür vor allem? » et un budget de 3.999 €. Rien ne parle de sa question de permis. |
| 01-accueil-replis-1 | La liste déroulante contient « S-Pedelec » en dernier. Il pourrait le choisir, mais ce simulateur propose des modèles, pas les règles. |
| 01-accueil-replis-suite1 / suite2 | Texte : « Wer schneller will, fährt ein S-Pedelec mit Führerschein der Klasse AM, Versicherungskennzeichen und Helm. » Bon résumé. Les chiffres clés (63 €, 0,24 €) sont pour d'autres profils. |
| 01-accueil-replis-suite3 / suite2 | Carte « Darüber gelten Kennzeichen und Helmpflicht (S-Pedelec) » puis « 25 km/h » en gros. L'ordre l'embrouille : « darüber », au-dessus de quoi ? Le chiffre vient après la phrase qui le désigne. |
| 01-accueil-suite3 à suite6 | Modèles avec photo et prix. **Coince** : le seul S-Pedelec de la liste, « Stromer ST5 · ab 11.990 € · 45 km/h », a un cadre photo **vide** (blanc), tout comme « Diamant Suvea ». Ça fait site pas fini, et c'est justement le modèle qui l'intéresse. Le prix de 11.990 € le refroidit sans qu'on lui montre d'alternative moins chère. |
| 01-accueil-suite7 à suite10 | Liste des rubriques, puis FAQ générales. Rien de nouveau pour lui. |
| 03-de-dienstrad-rechner-* | Compris (salaire, leasing via employeur), mais hors sujet : il est étudiant. Bon point : le bandeau jaune « Beispiel: … — nicht Ihr Ergebnis » est très clair. |
| 04-de-s-pedelec-1 / replis-1 | La même page avant sa saisie : 34 ans, permis B, bandeau « Beispiel: 34 Jahre, Autoführerschein Klasse B — nicht Ihr Ergebnis ». Clair. Dans son cas, le bandeau disparaît après la saisie de 24, ce qui est cohérent. |

## 4. Chaque fonction

| Fonction | Trouvée ? | Comprise ? | Utile pour lui ? | Évidence /5 |
|---|---|---|---|---|
| Simulateur S-Pedelec (âge + permis) | Oui, premier écran | Oui | Oui, c'est sa question | 5 |
| Résultat (Ja/Nein + plaque, casque, Radweg) | Oui | Oui, sauf la phrase « enthält Klasse AM » et la date de la plaque | Oui | 4 |
| « Nächster Schritt » + lien | Oui | L'action oui, le lien « Versicherung und Zeitwert » non | Moyen | 3 |
| « Quellen » | Oui | Non (juridique) | Rassurant seulement | 3 |
| Texte « die sechs Pflichten » + « Ausführlich » | Oui | Partiellement (jargon, 6 annoncées, 3 ou 5 visibles) | Faible | 2 |
| FAQ (coût de la plaque, permis auto) | Oui, mais tout en bas | Oui | Oui, surtout le coût | 3 |
| Weiterrechnen (cartes) | Oui | Oui | « E-Bike-Versicherung » un peu | 4 |
| Menu | Oui | Oui | S-Pedelec rangé sous « Regeln & Akku » | 4 |
| Simulateur d'accueil (modèles) | Oui | Oui | Non pour sa question | 4 |
| Galerie de modèles | Oui | Oui | Non (Stromer sans photo) | 3 |
| Dienstrad-Rechner | Oui | Oui | Non (étudiant) | 4 |
| Bouton EN | Oui | Oui | Non | 5 |

## 5. Enchaînement et navigation

- L'entrée par Google est excellente : la page d'arrivée est la bonne, et la réponse s'affiche sans faire défiler.
- Le fil d'Ariane « Start / S-Pedelec » et le logo ramènent à l'accueil. Le menu est complet.
- La suite logique après « Ja, Sie dürfen » serait : combien coûte la plaque et où l'acheter, quel casque, quels modèles S-Pedelec. Or le lien proposé mène vers « Versicherung und Zeitwert » (libellé hors sujet). Le coût est caché dans une FAQ repliée. Les modèles S-Pedelec ne sont pas proposés depuis cette page (aucune carte « S-Pedelec-Modelle »).
- L'accueil est centré sur l'achat et le leasing. Quelqu'un qui arriverait par l'accueil avec sa question devrait passer par le menu « Regeln & Akku » ou par le lien dans une carte chiffrée, ce qui n'est pas immédiat.

## 6. Difficultés classées

1. **Coût de la plaque absent du résultat** (09-…-suite1). Jonas, étudiant, veut savoir combien ça coûte en tout. Le résultat dit « Pflicht » mais aucun montant. Il faut descendre jusqu'à une FAQ repliée. Recommandation : ajouter une fourchette de prix dans la ligne du résultat, ou au moins un lien direct. Texte : « Versicherungskennzeichen: Pflicht – kostet rund X–Y € im Jahr (siehe unten) ».
2. **Phrase de date incompréhensible** (09-…-suite1). « das aktuelle gilt bis zum Tag vor dem 1. März 2027, dann braucht es ein neues ». Il ne comprend pas si l'acheter en décembre vaut le coup. Texte de remplacement : « Pflicht. Ein Kennzeichen gilt immer bis Ende Februar: wer jetzt kauft, braucht ab 1. März 2027 ein neues. »
3. **« Ihr Führerschein enthält Klasse AM »** (09-1). Il a choisi B, on lui répond AM : petite panique. Texte de remplacement : « Ihr Autoführerschein (Klasse B) schließt Klasse AM ein. Mehr Führerschein brauchen Sie nicht. »
4. **Lien « Versicherung und Zeitwert → » hors sujet** (09-…-suite1). Il cherche où obtenir la plaque. « Zeitwert » évoque une assurance vol ou dommages. Texte de remplacement : « Wo Sie das Kennzeichen bekommen und was es kostet → ».
5. **Casque flou** (09-…-suite1). « Pflicht (geeigneter Schutzhelm) » : il ne sait pas si son casque de vélo suffit, ce qui est précisément sa question. Recommandation : dire en une ligne quel casque est accepté et si un casque vélo suffit ou non, avec la source.
6. **Photo vide du seul S-Pedelec** (01-accueil-suite5/suite6). Les cadres de « Stromer ST5 » (le seul modèle 45 km/h) et de « Diamant Suvea » sont blancs. Ça fait site cassé. Recommandation : mettre une photo, ou retirer le cadre image quand il n'y en a pas. Ajouter aussi un lien « S-Pedelec-Modelle » sur la page S-Pedelec.
7. **« die sechs Pflichten » sans les six** (09-…-suite2, replis-suite2). Le résultat en montre 3, le texte en énumère 5. Il se demande ce qu'il rate. Recommandation : soit lister les 6 en puces numérotées, soit retirer le chiffre. Texte : « S-Pedelec im Straßenverkehr: was Pflicht ist ».
8. **Carte d'accueil inversée et jargon** (01-accueil-replis-suite3 ; 09-…-suite2). « Darüber gelten Kennzeichen und Helmpflicht (S-Pedelec) » au-dessus de « 25 km/h » : l'ordre de lecture est faux. Le paragraphe « § 1 Abs. 3 StVG … L1e-B » perd le lecteur. Texte de remplacement pour la carte : « Ab 25 km/h Unterstützung: S-Pedelec mit Kennzeichen und Helmpflicht ». Pour le paragraphe, commencer par la phrase simple (« Mit Autoführerschein dürfen Sie fahren, brauchen aber Kennzeichen und Helm und dürfen nicht auf den Radweg ») et renvoyer les paragraphes de loi dans « Quellen ».

## 7. À garder

- Le titre et la question du simulateur, qui reprennent mot pour mot la recherche Google.
- « Klasse B (Auto) » : le permis est nommé avec son usage courant.
- La réponse visible sans défiler, en vert, avec « Ja, Sie dürfen » énorme.
- Les trois lignes plaque, casque, Radweg : c'est exactement sa liste.
- « Nächster Schritt: Schließen Sie die Versicherung ab, bevor Sie losfahren: ohne Kennzeichen ist die Fahrt nicht erlaubt. » Concret et actionnable.
- « Radweg: nicht erlaubt, Sie fahren auf der Fahrbahn » : impossible à mal comprendre.
- Le bandeau « Beispiel … — nicht Ihr Ergebnis », qui disparaît une fois les données saisies.
- Les FAQ formulées comme lui les poserait (« Reicht mein Autoführerschein für ein S-Pedelec? »).
- « Aktualisiert am 12. Dezember 2026 » et les sources : ça inspire confiance.

## 8. Notes

Clarté : 8/10
Facilité : 8/10
Utilité : 8/10

(Utilité à 8 parce que sa question, droit + plaque + casque + Radweg, a sa réponse. Il reste à ajouter le coût de la plaque et le type de casque pour que ce soit complet.)
