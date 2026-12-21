## 4.4.1 Où placer les capteurs ?

Trois capteurs (*IDS sensors*) typiques : deux surveillent le réseau interne, protégé par le filtre et la passerelle applicative ; le troisième surveille la DMZ, protégée par le filtre seul — une organisation qui déploie une DMZ (chapitre 3) place en général au moins un capteur de chaque côté.

## 4.4.2 Plusieurs capteurs, un processeur central

Quand une organisation déploie plusieurs capteurs, ils travaillent ensemble : ils envoient leurs informations à un **processeur central**, qui les rassemble et alerte les administrateurs.

**Pourquoi plusieurs capteurs ?** Comparer chaque paquet à des milliers de signatures demande beaucoup de calcul. Placé plus loin dans le réseau, chaque capteur ne voit qu'une partie du trafic et suit plus facilement.

**Et pourquoi pas un seul ?** Il existe aujourd'hui des IDS et IPS assez puissants pour qu'un seul capteur, placé près du routeur d'accès, suffise à beaucoup d'organisations.

## 4.4.3 Les étapes de mise en place

1. **Identifier** ce qu'il faut protéger : serveurs exposés, données sensibles.
2. **Choisir** le type d'IDPS et le mode : passif (IDS) ou en ligne (IPS).
3. **Placer** les capteurs : devant le pare-feu pour voir les tentatives, derrière pour voir ce qui est passé, dans la DMZ, devant les serveurs sensibles.
4. **Installer** une base de signatures et la tenir à jour : de nouvelles attaques apparaissent sans cesse.
5. **Régler** : désactiver ou adapter les règles qui produisent de fausses alertes dans son propre réseau.
6. **Suivre** les alertes au quotidien et décider de la réponse.
7. **Protéger l'IDS lui-même** : un IDS compromis ne voit plus rien, ou plus rien ne dit.

:::attention Une limite à connaître
Un IDS réseau ne lit pas le contenu d'un trafic **chiffré**, comme HTTPS : il n'en voit que les en-têtes. Pour ce trafic, on surveille plutôt sur le serveur lui-même, avec un **HIDS**.
:::

## 4.4.4 Le pot de miel (*honeypot*)

**Définition** : système leurre conçu pour attirer un attaquant loin des systèmes importants.

Un pot de miel sert à : détourner l'attaquant des systèmes critiques ; recueillir des informations sur ce qu'il fait ; le retenir assez longtemps pour que les administrateurs puissent réagir. Il contient de fausses informations qui semblent précieuses, mais qu'aucun utilisateur légitime n'a de raison de consulter. Toute connexion au pot de miel est donc suspecte.

:::exemple Pour l'école
Un faux « serveur des notes », bien visible depuis le Wi-Fi et bien surveillé : quiconque s'y connecte se signale tout seul.
:::

## 4.4.5 Retour au problème

| Risque pour l'école | Mesure |
|---|---|
| Balayage des machines depuis Internet | capteur NIDS devant le pare-feu, signatures de balayage |
| Balayage depuis le Wi-Fi des étudiants | capteur NIDS sur le réseau Wi-Fi ; pot de miel visible depuis ce réseau |
| Essais de mots de passe sur le site des inscriptions | le trafic est en HTTPS : HIDS sur le serveur, qui lit les journaux et compte les échecs de connexion |
| Accès anormal au serveur des notes | HIDS sur le serveur ; profil des connexions habituelles (heures, postes) |
| Attaque connue contre le serveur web | IPS en ligne devant la DMZ, règles en mode blocage après une période en mode alerte |
