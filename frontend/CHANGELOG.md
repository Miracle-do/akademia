# Journal des changements d'Akademia

Format : `MAJEUR.MINEUR.CORRECTIF`. MAJEUR = refonte ou changement qui casse quelque chose ; MINEUR = nouveauté visible (module, formation, fonctionnalité) ; CORRECTIF = correction ou retouche de contenu.
Les nouveautés en cours s'écrivent sous « Non publié » ; la commande `npm run release -- minor` les range sous un nouveau numéro.

## [Non publié]

### Ajouté
- **Lecture audio des chapitres, pour les étudiants qui ont du mal à lire un long cours à l'écran.** Nouveau bouton « Écouter ce chapitre » en haut de chaque page de chapitre, utilisant la synthèse vocale native du navigateur (Web Speech API, gratuite, sans backend ni coût par caractère — la qualité de la voix dépend donc du navigateur/système de l'utilisateur). Le contenu réellement affiché (titres, paragraphes, listes, citations, légendes de figures, lignes de tableau — lues cellule par cellule plutôt que comme un bloc de texte brut) est découpé en segments lus un par un ; le segment en cours de lecture est surligné et l'écran défile automatiquement pour le garder visible, sans sursauts si le segment est déjà dans la zone confortable. Contrôles : lecture/pause/reprise, arrêt, et un bouton de vitesse cyclant entre 0.85×, 1×, 1.25× et 1.5×. La lecture s'arrête automatiquement en changeant de chapitre. Voix française sélectionnée automatiquement si disponible ; le bouton ne s'affiche pas du tout si le navigateur ne supporte pas la synthèse vocale. Première étape volontairement low-cost ; une version ultérieure pourrait pré-générer de vrais fichiers audio (meilleure qualité de voix, comme les schémas SVG déjà stockés une fois par chapitre) si le besoin se confirme.
- **Nouveau module « Déontologie médicale » (Médecine 1, FSS)**, à partir de 10 supports réels : 8 décks de cours scannés (sans couche texte exploitable — extraits par OCR français après rastérisation à 120 dpi, 291 pages traitées), un contrôle de connaissances de 20 QCM et son corrigé (manuscrit, quasi illisible après OCR, donc non exploité comme source d'auto-correction — chaque réponse du quiz a été redéterminée indépendamment à partir des cours), et l'**Ordonnance n° 73-14 du 8 février 1973** elle-même (scan ancien à la qualité d'OCR très dégradée malgré une couche de texte native, relue et recoupée phrase par phrase). 2 parties / 8 chapitres : **Partie 1 « Éthique et relation de soin »** (1 éthique médicale et principisme de Beauchamp et Childress ; 2 relation médecin-patient et les 4 modèles d'Emanuel & Emanuel ; 3 acte médical et contrat médical, ses 7 caractères et l'obligation de moyens) et **Partie 2 « Déontologie médicale au Bénin »** (4 fondements et sources — serment d'Hippocrate, structure en 7 titres du Code béninois ; 5 secret médical, ses 6 caractéristiques et ses dérogations obligatoires/facultatives ; 6 indépendance professionnelle et ses 6 dimensions pratiques, 5 cas cliniques discutés ; 7 confraternité médicale ; 8 relecture de l'ordonnance elle-même — médecine non commerciale, devoirs envers les malades dont l'avortement thérapeutique, sanctions pénales, dispositions diverses). 45 questions de QCM et 32 cartes mémoire ; `features.exams` reste à `false`, cette première version se limitant au quiz et aux flashcards. Deux numéros de la série de cours (« Donto_2 » et « Donto_6 ») n'ont pas été fournis et ne sont donc couverts par aucun chapitre ; trois sujets testés par le contrôle de connaissances (droit objectif/subjectif, droits humains en santé, Déclaration universelle des droits de l'homme) n'ayant aucun support de cours fourni, ils ont été délibérément exclus du quiz plutôt que traités à partir de connaissances générales non vérifiées contre un cours, à la demande explicite de l'utilisateur.
- **Module « Anatomie générale » (Médecine 1, FSS) : 15 schémas SVG illustrant les 11 chapitres.** Le contenu étant entièrement rédigé en texte jusqu'ici, chaque chapitre reçoit désormais au moins un schéma annoté (style diagramme, cohérent avec les figures déjà utilisées ailleurs sur la plateforme, et non des photos/planches d'atlas) : plans anatomiques et axes de direction, classification des os et des articulations, clavicule, scapula, humérus, radius/ulna, squelette de la main, plexus brachial (racines → troncs → divisions → faisceaux → branches), chaîne artérielle du membre thoracique, os coxal, fémur, patella, tibia/fibula, squelette du pied. Les fichiers SVG vivent dans `frontend/public/figures/anatomie-generale-med1/` et sont référencés en markdown standard (`![alt](/figures/...)`), validés par le script de contenu existant (vérification que chaque image référencée existe bien sur disque).
- **Module « Anatomie générale » (Médecine 1, FSS) : nouveau chapitre 2.5 « Muscles, nerfs et artères du membre thoracique », complétant l'ostéologie par la myologie, le plexus brachial et la vascularisation artérielle.** Deux fichiers complémentaires fournis après coup (un cours dédié sur l'ulna, et un travail dirigé « TD ANACONDA N°1 » centré sur la myologie/neuro-vascularisation du membre supérieur, hors périmètre initial) ont motivé, à la demande explicite de l'utilisateur, une extension raisonnée du périmètre. Le chapitre 2.3 (radius et ulna) est enrichi des insertions musculaires détaillées de la diaphyse ulnaire (versants de la face postérieure, bords) et de la description complète de l'extrémité proximale (olécrane, processus coronoïde, incisure radiale, ligament carré). Le nouveau chapitre 2.5 couvre la coiffe des rotateurs et les muscles du bras, la constitution complète du plexus brachial (racines C5-T1 → troncs → divisions → faisceaux nommés par rapport à l'artère axillaire → 5 branches terminales) avec la clinique de chaque nerf (main tombante du nerf radial, vulnérabilité du nerf axillaire au col chirurgical, du nerf ulnaire à l'épicondyle médial), et la chaîne artérielle complète du membre thoracique (subclavière → axillaire en 3 parties délimitées par le petit pectoral → brachiale → radiale/ulnaire → arcades palmaires). N'ayant aucun support de cours structuré pour ce chapitre (seulement une banque de QCM), chaque fait anatomique a été vérifié par recherche web avant rédaction (structure du plexus brachial, limites et branches de l'artère axillaire, trajet de l'artère brachiale profonde avec le nerf radial, terminologie clinique « main tombante en col de cygne »). Le module passe de 10 à 11 chapitres, de 31 à 41 questions de QCM et de 28 à 34 cartes mémoire ; `estimatedHours` passe à 11. Les deux fichiers de « Physicochimie générale » également transmis (cours et épreuve de chimie des solutions) n'ont, eux, aucun lien avec l'anatomie et n'ont pas été intégrés à ce module, à la demande de l'utilisateur.
- **Nouveau module « Anatomie générale » (Médecine 1, FSS)**, à partir de 12 supports de cours réels sur l'ostéologie des membres (clavicule, scapula, humérus, radius, ulna, main, os coxal, fémur, patella, tibia, fibula, pied) et d'une banque de QCM de travaux dirigés (« TD ANACONDA », Laboratoire d'Anatomie Humaine). Cette banque de TD couvrant aussi des systèmes sans aucun support de cours fourni (cardiovasculaire, endocrinien, reproducteur, hépatique), le périmètre du module a été limité, à la demande explicite de l'utilisateur, à l'ostéologie et l'arthrologie des membres plus une introduction générale — aucun chapitre n'a été inventé sur un système non documenté. 3 parties / 10 chapitres : **Partie 1 « Généralités »** (1.1 position anatomique et plans, classification des os, composition osseuse à 69 % minérale/31 % organique, les deux mécanismes d'ossification — enchondrale et intramembranaire, l'« ossification diaphysaire » n'étant qu'un stade du premier et non un 3ᵉ mode —, classification des articulations fibreuses/cartilagineuses/synoviales/syssarcoses), **Partie 2 « Membre thoracique »** (2.1 ceinture scapulaire — clavicule et scapula ; 2.2 humérus, avec les trois nerfs vulnérables selon le site de fracture ; 2.3 radius et ulna ; 2.4 squelette de la main, 27 os) et **Partie 3 « Membre pelvien »** (3.1 os coxal, fusion ilium/ischium/pubis ; 3.2 fémur, vascularisation de la tête et risque de nécrose ; 3.3 patella ; 3.4 tibia et fibula, vulnérabilité du nerf fibulaire commun ; 3.5 squelette du pied, 26 os, comparé aux 27 de la main). 31 questions de QCM et 28 cartes mémoire, dont plusieurs items repris des TD ANACONDA mais chacun revérifié indépendamment par rapport au cours rédigé plutôt que recopié tel quel du corrigé fourni (seuls les QCM strictement dans le périmètre retenu ont été gardés, conformément au choix de l'utilisateur) ; `features.exams` reste à `false`, cette première version se limitant au quiz et aux flashcards.
- **Nouveau module « Mathématiques » (Médecine 1, FSS)**, à partir d'un support de cours réel (Université de Parakou, Médecine 1 -FM, C. Ogouyandjou). 3 parties / 8 chapitres — **Partie 1 « Algèbre linéaire »** (1.1 calcul matriciel : typologie des matrices, opérations, déterminant par cofacteurs, inverse via la comatrice, résolution de systèmes par pivot de Gauss/méthode matricielle/règle de Cramer, avec un exemple où le pivot de Gauss révèle un système incompatible), **Partie 2 « Analyse »** (2.1 fonctions équivalentes et développements limités — formule de Taylor-Young, DL usuels, piège de la non-additivité des équivalents ; 3.1 primitives et intégration — intégration par parties, aires entre courbes, intégrales généralisées et critère de Riemann ; 4.1 équations différentielles linéaires du premier ordre — équation homogène, variation de la constante, problème de Cauchy ; 5.1 séries numériques — série géométrique, critères de d'Alembert et de Riemann, séries alternées et semi-convergence) et **Partie 3 « Probabilités »** (6.1 langage probabiliste, probabilités conditionnelles et indépendance ; 7.1 loi normale centrée réduite avec sa table complète et les approximations d'une loi binomiale/Poisson, avec correction de continuité ; 8.1 sensibilité, spécificité, valeurs prédictives et formule de Bayes d'un test diagnostique, avec l'effet de la prévalence sur la VPP). 26 questions de QCM et 26 cartes mémoire. Chaque exemple numérique du cours (déterminants, inverses, limites de DL, intégrales, solutions d'équations différentielles, sommes de séries, probabilités conditionnelles, valeurs de la loi normale) a été revérifié indépendamment par calcul symbolique (`sympy`/`scipy`) avant rédaction ; `features.exams` reste à `false` faute de banque de QCM source pour ce module (les deux exercices de fin de cours sur les tests diagnostiques ont servi d'« Exercice du cours » plutôt que de futures questions d'épreuve).
- **Module « Génétique » (Médecine 1, FSS) : première épreuve d'entraînement, 30 questions QCM à réponses multiples.** Le module avait déjà son cours (6 chapitres), un quiz et des flashcards, mais `features.exams` était désactivé faute d'épreuve (`exams-index.json` vide). À partir de deux QCM fournis par un moniteur de biologie humaine (même banque de 30 questions, l'un avec un corrigé couleur, l'autre sans réponses visibles — donc fusionnés en une seule épreuve plutôt que dupliqués), **Épreuve n° 1** (30 points, 40 min, format `choices`/`correctIndices` déjà utilisé dans les modules IT) couvre en 3 parties la biologie moléculaire/épigénétique (11 Q), la cytogénétique et les anomalies chromosomiques (15 Q) et l'hérédité/génétique des populations (4 Q). Chaque réponse a été revérifiée par rapport au cours déjà publié du module plutôt que recopiée telle quelle depuis le corrigé couleur fourni, qui contenait plusieurs erreurs ou oublis : le corrigé source inversait l'origine parentale du syndrome d'Angelman (indiquée paternelle, alors que le cours et la référence médicale standard l'attribuent à la perte de la région **maternelle** — Prader-Willi étant l'inverse, paternelle), marquait à tort la méthylation de l'ADN comme une modification « très instable » (elle est stable), et omettait l'isochromosome parmi les anomalies de structure déséquilibrées et le caractère héritable des modifications épigénétiques. `features.exams` passe à `true` pour ce module.
- **Vraies questions QCM cliquables dans les épreuves.** Beaucoup de questions à choix multiples des épreuves avaient leurs options noyées dans le texte de l'énoncé (voire totalement absentes), donc impossibles à sélectionner — seulement lisibles, pas « jouables ». `ExamQuestion` porte désormais des champs `choices`/`correctIndices` optionnels, rendus par un nouveau composant `ExamChoices` (boutons A/B/C…, réponse correcte en vert, choix erroné en rouge au clic ou à l'ouverture du corrigé) aussi bien dans le nouveau mode « lecture » que dans l'ancien mode entraînement noté (où la bonne/mauvaise réponse s'auto-note, sans passage par l'auto-évaluation manuelle). 106 questions QCM ont été migrées vers ce format structuré, à partir du texte déjà présent dans leur énoncé/corrigé, sur les modules Crypto­graphie, Réseaux avancés, BDD Oracle, BDD IG2, Web IG2 et Linux Admin.
- **Refonte de la section « Épreuves d'examen » : consultation directe du sujet et du corrigé type, schémas de topologie intégrés.** Les retours montraient que les étudiants cherchent surtout à lire le sujet et son corrigé officiel, pas à rédiger puis s'auto-noter directement sur la plateforme — et les épreuves nécessitant un schéma (topologie réseau, etc.) n'en affichaient aucun. La page d'une épreuve propose désormais en premier un mode « Consulter le sujet et le corrigé » : lecture de l'énoncé question par question, avec un bouton « Voir le corrigé type » qui révèle le corrigé officiel à la demande (et un raccourci « Tout corriger » pour tout révéler d'un coup) — sans chrono ni auto-évaluation imposés. L'ancien mode (rédaction chronométrée ou libre, puis auto-évaluation notée sur 5 paliers) reste disponible, replié sous « Autre mode : s'entraîner et me noter moi-même », pour qui veut une note enregistrée dans sa progression. Nouveau composant `ExamDiagram` (type `ExamPart.diagram`, SVG de confiance porté par le contenu, lisible en clair comme en sombre grâce aux variables de thème) pour afficher un schéma au sein d'une partie d'épreuve ; un badge « schéma » apparaît sur la fiche de l'épreuve (liste) et dans son résumé dès qu'une partie en comporte un (`ExamIndexItem.hasDiagram`). Trois épreuves du module « Réseaux avancés » illustrent le mécanisme avec un schéma inédit, redessiné d'après le sujet réel : les épreuves n° 29 et 31 (topologie à 6 routeurs + commutateur d'un centre universitaire) et l'épreuve n° 30 (topologie à 9 commutateurs et 2 concentrateurs pour l'exercice Spanning Tree).
- **Module « Réseaux avancés » (IG3) : nouvelle Partie 8 « Routage d'entreprise avancé »**, première étape d'une mise à niveau vers un niveau expert inspiré des référentiels CCNP/CCIE et des cours de réseaux des grandes universités. Le module ne couvrait que le routage statique et OSPF comme protocole dynamique ; il gagne six chapitres au même niveau de détail (tableaux, formules, exemples chiffrés Cisco) : **8.1 EIGRP** (métrique composite, DUAL, successeur et successeur potentiel), **8.2 IS-IS** (niveaux L1/L2, adresse NET, comparaison avec OSPF), **8.3 BGP : fondamentaux** (AS, eBGP/iBGP, attributs essentiels), **8.4 BGP : sélection de route et politiques** (les 11 critères de sélection, route-maps, communities, route reflectors, confederations, RPKI), **8.5 Redistribution multi-protocoles** (distance administrative entre protocoles, boucles de redistribution, marquage par tag) et **8.6 Multicast** (IGMP, PIM dense/sparse, RP, SSM, RPF check). Le module passe de 35 à 41 chapitres, de 552 à 629 questions QCM et de 174 à 250 cartes de révision ; `estimatedHours` et la description du module sont mis à jour en conséquence. Valeurs techniques clés (algorithme de sélection BGP, formule de métrique EIGRP) vérifiées par recherche web avant rédaction.
- **Module « Réseaux avancés » (IG3) : deux nouvelles quêtes pratiques sur le routage d'entreprise**, « EIGRP en interne, BGP vers deux fournisseurs » (calcul de métrique composite EIGRP, configuration eBGP avec annonce via route Null0, choix de la Local Preference pour préférer un fournisseur) et « Fusion de deux campus : redistribution et vidéo multicast » (marquage anti-boucle par tag entre OSPF et EIGRP, départage par distance administrative, choix entre PIM-DM/PIM-SM/SSM pour une diffusion vidéo). Ces deux quêtes raisonnent sur plan et sur configuration (écriture et relecture, comme les TP du module sécurité) plutôt que sur le simulateur réseau interactif, qui ne modélise pour l'instant que le routage statique et OSPF.
- **Module « Réseaux avancés » (IG3) : nouvelle Partie 9 « Haute disponibilité et data center »**, deuxième étape de la mise à niveau vers un niveau expert. Six nouveaux chapitres : **9.1 HSRP, VRRP, GLBP** (redondance de passerelle, preempt, équilibrage de charge GLBP via AVG/AVF), **9.2 STP avancé** (RSTP, rôles de ports alternatif/backup, MSTP et régions, PortFast/BPDU Guard/Root Guard), **9.3 Agrégation de liens** (PAgP vs LACP, cohérence des membres, algorithme de répartition de charge), **9.4 QoS** (CoS vs DSCP, DiffServ, LLQ, policing vs shaping, politique MQC), **9.5 VXLAN** (VNI 24 bits, VTEP, structure du paquet, BUM traffic, overhead et MTU) et **9.6 EVPN et architecture spine-leaf** (plan de contrôle BGP pour VXLAN, routes Type 2/3/5, spine-leaf et ECMP). Le module passe de 41 à 47 chapitres, de 629 à 678 questions QCM et de 250 à 295 cartes de révision. Deux nouvelles quêtes pratiques l'accompagnent : « Redondance de campus : passerelles, STP et agrégats » (choix du FHRP, configuration GLBP, calcul de coût STP, agrégation LACP) et « Petit data center coopératif : VXLAN et priorité à la voix » (justification de la migration VLAN → VXLAN, calcul d'overhead et de MTU, dimensionnement d'une classe LLQ, choix d'une architecture spine-leaf). Valeurs techniques clés (timers et MAC virtuelles FHRP, port UDP et overhead VXLAN) vérifiées par recherche web avant rédaction.
- **Module « Réseaux avancés » (IG3) : nouvelle Partie 10 « Sécurité et automatisation réseau »**, troisième et dernière étape de la mise à niveau vers un niveau expert inspiré des référentiels CCNP/CCIE. Six nouveaux chapitres : **10.1 IPsec en détail** (IKE phases 1/2, AH vs ESP, mode tunnel vs transport), **10.2 Zero Trust et 802.1X/NAC** (limites du modèle périmétrique, supplicant/authenticator/RADIUS, EAP, NAC), **10.3 SDN et OpenFlow** (séparation plan de contrôle/données, tables de flux, Packet-In/Flow-Mod), **10.4 NETCONF et YANG** (protocole de gestion structuré, modèle candidate/running, RESTCONF), **10.5 Automatisation réseau : Ansible et Python/Netmiko** (impératif vs déclaratif, idempotence) et **10.6 SD-WAN** (overlay sur liens hétérogènes, routage applicatif, zero-touch provisioning, local breakout/SASE). Le module passe de 47 à 53 chapitres, de 678 à 714 questions QCM et de 295 à 326 cartes de révision ; `estimatedHours` passe à 26. Une nouvelle quête pratique, « Sécuriser et automatiser le réseau d'une mutuelle d'épargne » (choix du mode IPsec, configuration d'un VPN site à site, diagnostic 802.1X, choix entre script impératif et playbook idempotent), complète l'ensemble. Valeurs techniques clés (protocoles AH/ESP, port NETCONF) vérifiées par recherche web avant rédaction.
- **Module « Réseaux avancés » (IG3) : nouvelle Partie 11 « MPLS, sécurité périmétrique et WLAN d'entreprise »**, poursuite de la mise à niveau vers un niveau expert au-delà des trois blocs initialement prévus. Six nouveaux chapitres : **11.1 MPLS : commutation par labels** (push/swap/pop, LDP, Penultimate Hop Popping, ingénierie de trafic RSVP-TE/CSPF), **11.2 MPLS L3VPN et L2VPN** (CE/PE/P, VRF, Route Distinguisher vs Route Target, double label de transport/VPN, VPWS/VPLS, comparaison avec IPsec), **11.3 Pare-feu nouvelle génération (NGFW) et IPS** (DPI, contrôle applicatif, inspection SSL/TLS, sensibilisation à l'identité, IDS vs IPS, zones de sécurité), **11.4 Segmentation réseau avancée et micro-segmentation** (au-delà du VLAN, groupes de sécurité par tags, trafic est-ouest vs nord-sud, Network Policies Kubernetes, démarche de déploiement progressive), **11.5 Architecture WLAN d'entreprise** (split-MAC, CAPWAP, RRM, itinérance intra/inter-contrôleur de couche 2/3, groupes de mobilité, cloud-managed et mesh) et **11.6 Sécurité RF avancée et WIPS** (rogue AP, Evil Twin, attaque de désauthentification, 802.11w/MFP, triangulation RSSI, jamming). Le module passe de 53 à 59 chapitres, de 714 à 749 questions QCM et de 326 à 357 cartes de révision ; `estimatedHours` passe à 30. Une nouvelle quête pratique, « Interconnecter et sécuriser une chaîne de boutiques multi-sites » (architecture MPLS L3VPN hub-and-spoke, distinction RD/RT, détection de trafic applicatif dissimulé par un NGFW, diagnostic d'itinérance Wi-Fi intra-contrôleur), complète l'ensemble. Valeurs techniques clés (format RD/RT, ports CAPWAP, différence NGFW/UTM) vérifiées par recherche web avant rédaction.
- **Module « Réseaux avancés » : audit de complétude des sujets réels déjà intégrés, deux lacunes comblées.** L'épreuve n° 29 (Réseau Avancé RIM 2018) ne reprenait que le QCM et l'analyse de trame du sujet réel, sans le problème de synthèse (identique à celui du sujet ARI 2018) : ses parties A (pare-feu et adressage, plan d'adressage, NAT/DNAT iptables, découpage IPv6) et B (routage, tables agrégées) sont désormais ajoutées, portant l'épreuve de 20 à 33 points. L'épreuve n° 30 (ENEAM 2024) traitait l'exercice Spanning Tree de façon purement conceptuelle alors que le schéma réel (9 commutateurs, 2 concentrateurs) est maintenant entièrement reconstitué : la réponse donne désormais le calcul concret des coûts depuis la racine, la liste exacte des 8 ports bloqués, et l'illustration chiffrée du cas « trafic majoritaire entre les commutateurs 2 et 4 » (chemin de 5 sauts via l'arbre actif contre 1 seul sur la liaison directe bloquée, et la correction par ajustement du coût de port).
- **Module « Réseaux avancés » (IG3) : nouvelle épreuve n° 31, sujet réel « Réseau Avancé ARI » (ENEAM 2018, 3h30), complétant le sujet jumeau RIM 2018 déjà présent (n° 29).** Couvre les points propres à ce sujet non encore traités : QCM sur la modulation/démodulation (émetteur vs récepteur), le masque du bloc privé 172.16.0.0/12 et la subdivision de l'adresse IPv6 AC00::/9, puis la classification de cinq signaux modulés (ASK simple, FSK simple ×2, modulation combinée amplitude+phase type QAM, modulation combinée amplitude+fréquence). Ajoute surtout l'intégralité du problème de synthèse resté non couvert jusqu'ici (plan d'adressage et NAT/DNAT iptables d'un schéma réseau de centre universitaire à 6 routeurs reconstitué à partir du schéma fourni, tables de routage avec agrégation, décodage complet d'une trame Ethernet/IPv4/TCP capturant un segment de données HTTPS). Le module passe de 30 à 31 épreuves.
- **Module « Cryptographie et sécurité informatique » (ENEAM, Licence 3 ARI/AIP) : deux nouvelles épreuves tirées de sujets réels.** **Épreuve n° 5** (« Examen final », 20 points, 2h00) reprend l'intégralité d'un examen réel : Exercice 1 (protocole Alice/Bob, erreur d'échange de clés publiques non authentifiées exposant à une attaque de l'homme du milieu, et mesure de sécurité par PKI), Exercice 2 (MAC et fonctions impliquées, entités d'une PKI, définitions chiffrer/déchiffrer/décrypter, puis chiffrement de César à décalage 5, chiffrement de Vigenère avec la clé « TRICHEUR » et cryptanalyse par analyse fréquentielle du français — calculs entièrement détaillés), et un problème (7 points) sur l'étude de cas « BBK » (analyse de risques et anonymisation après une fuite de données personnelles, vulnérabilités du télétravail en Wi-Fi, sécurisation d'un point d'accès Wi-Fi 5, commentaire ligne à ligne de deux commandes OpenSSL de génération/protection de clé RSA), complété d'un QCM de 5 points sur les fondamentals du piratage (phases d'intrusion, risque des employés mécontents, atteinte à la confidentialité par écoute passive, bombe logique, texte à trous sur le hachage et le chiffrement). **Épreuve n° 6** (« rattrapage », 20 points, 1h30) reprend les 20 questions à choix multiples du rattrapage réel, couvrant clé publique/privée, AES/RSA, fonctions de hachage, SSL/TLS, et en détail les composantes d'une PKI (CA, RA, dépôt de certificats, OCSP) et la signature numérique (rôle, algorithme, vérification, avantage sur la signature manuscrite). Le module passe de 4 à 6 épreuves d'entraînement.
- **Mode Noël : esprit festif renforcé sur l'ensemble de la plateforme.** Guirlande lumineuse scintillante ajoutée à la barre d'en-tête (visible sur toutes les pages), au bas de la navigation mobile, à la bannière de Noël et aux cartes de profil/paliers de badges. Nouvelle lueur dorée pulsante (`xmas-tree-glow`, plus marquée en mode sombre) sur les sapins de la page d'accueil, du tableau de bord et du coin bas-gauche de l'overlay global. Bonnets de Père Noël ajoutés sur les mascottes de nombreuses pages jusqu'ici oubliées (modules, chapitres, notifications, fil d'actualité, classement, examens, flashcards, contact, quiz/examen en cours, écran de résultats, page de profil) ainsi que sur le logo mobile et les composants partagés `PageTitle` et `Empty`, utilisés par la quasi-totalité des pages de l'application — garantissant qu'aucune page ne reste sans décor de Noël.


- **Module « Physiologie » (Médecine 1, FSS) : sortie de la version pilote, 4 nouveaux systèmes complets.** Le module ne couvrait que la physiologie respiratoire et le système nerveux. Ajoute, au même niveau de détail (tableaux de valeurs normales, formules, encadrés retenir/attention/exemple/examen) : **1.3 Physiologie cardiovasculaire** (cycle cardiaque, débit cardiaque et ses déterminants, ECG de base, pression artérielle, baroréflexe, SRAA, choc circulatoire), **1.4 Sang et hémostase** (groupes sanguins ABO/Rhésus, anémies par VGM, hémostase primaire/secondaire, fibrinolyse, CIVD), **1.5 Physiologie rénale** (néphron, filtration glomérulaire et auto-régulation, anse de Henlé, ADH, aldostérone, équilibre acido-basique rénal), **1.6 Physiologie digestive** (hormones digestives, sécrétions gastrique/pancréatique/biliaire, digestion-absorption, microbiote), **1.7 Physiologie endocrinienne** (axe hypothalamo-hypophysaire, thyroïde, parathyroïdes, corticosurrénale, pancréas endocrine, grands syndromes) et **1.8 Physiologie musculaire** (sarcomère, couplage excitation-contraction, jonction neuromusculaire, types de fibres). Le module passe de 2 à 8 chapitres, de 28 à 108 questions QCM et de 29 à 116 cartes de révision ; `estimatedHours` et la description du module sont mis à jour en conséquence (retrait de la mention « version pilote »). Valeurs physiologiques clés vérifiées par recherche web en complément des connaissances de référence (Guyton & Hall).
- **Habillage visuel « Le Staff Fantôme » propre aux modules FSS (médecine, pharmacie, kiné…), dans les écrans de quêtes.** Jusqu'ici, toute quête — quel que soit le module — affichait le même contact « CONTACT INCONNU » en sweat à capuche, vert hacker, radar et étincelles : un habillage hérité des modules informatiques, inadapté à un cas clinique. Un module dont le `cursus` pointe vers la FSS (déduit automatiquement, `institutionForModule`) affiche désormais le Dr Carmen Assogba (nouveau composant `ClinicianFigure` : calot chirurgical teal, teint chaud, masque abaissé sur le nez et la bouche, blouse blanche à liseré rouge FSS — même technique de couches SVG en profondeur que le contact hacker, habillage entièrement différent) et un vocabulaire d'hôpital plutôt que d'informatique : « NUMÉRO INCONNU » au lieu de « CONTACT INCONNU », « Le Staff Fantôme » au lieu de « Missions secrètes », « dossier de garde » au lieu de « mission », « urgence » au lieu de « risque », jusque dans les textes d'ambiance (règles de jeu, messages de réussite/échec, écran de debrief). Les modules non-FSS (réseaux, Linux, bases de données, etc.) gardent exactement l'identité hacker existante — rien n'y change. Composants touchés : `QuestEncounter`, `QuestMapPage`, `QuestPage`, l'onglet « quêtes » de `ModulePage`.
- **Module « Physiologie » (Médecine 1, FSS) : première quête pratique « Garde-0417 : une détresse respiratoire aux urgences »**, inaugurant un habillage narratif propre à la FSS — un dossier de garde clinique plutôt qu'un ticket informatique, porté par une nouvelle narratrice (Dr Carmen Assogba, urgentiste). Le cas (BPCO en décompensation) fait travailler le calcul de ventilation alvéolaire, la lecture d'un gaz du sang par Henderson-Hasselbalch, la cible de SpO₂ chez l'hypercapnique chronique et la distinction espace mort/shunt/normal sur le rapport V/Q — 5 étapes (QCM, calculs chiffrés, classification), entièrement ancrées dans le chapitre 1.1 déjà publié.
- **Module « Physiologie » (Médecine 1, FSS) : deux nouveaux dossiers de garde, « Garde-0583 : un choc aux urgences » et « Garde-0629 : une acidocétose diabétique »**, pour mettre en pratique les systèmes cardiovasculaire, rénal et endocrinien ajoutés ce mois-ci. Garde-0583 (M. Adjovi, infarctus non traité) fait distinguer un choc cardiogénique d'un choc hypovolémique sur les signes cliniques, calculer la pression artérielle moyenne et le débit cardiaque à partir des volumes télédiastolique/télésystolique, juger qu'un remplissage vasculaire agressif serait une erreur (VTD déjà correct, râles de congestion), puis classer quatre vignettes selon les quatre grands types de choc. Garde-0629 (Mlle Houngbo, 19 ans, diabète inaugural) fait reconnaître la triade hyperglycémie/cétose/acidose, calculer un trou anionique, interpréter une gazométrie artérielle (pH, PaCO2, bicarbonates) et comprendre le paradoxe du potassium (kaliémie mesurée normale ou haute malgré un stock total effondré, par transfert transcellulaire lié au déficit en insuline). Chaque quête, 5 étapes, reprend le schéma narratif de Garde-0417.
- **Nouveau module « Sécurité des réseaux informatiques » (IG3, ouvert aux deux spécialités ARI et AIP)** : basé sur le support de cours réel (ECUE Sécurité des réseaux informatiques, ENEAM, semestre 5) et ses quatre travaux pratiques (Wireshark, OpenSSL, iptables, Suricata). 4 chapitres / 19 sous-chapitres — Chapitre 1 « Introduction à la sécurité des réseaux » (triade CIA, architecture de sécurité OSI X.800, menaces passives/actives, malwares et DoS/DDoS, vulnérabilités réseau — sniffing, IP spoofing —, défense en profondeur et évaluation des risques FIPS 199), Chapitre 2 « Cryptographie appliquée aux réseaux » (chiffrement symétrique/asymétrique, AES et RSA pas à pas, Diffie-Hellman, hachage et intégrité, MAC/HMAC et signature numérique, TLS/IPSec, gestion des clés et PKI), Chapitre 3 « Pare-feu et contrôle des accès réseau » (fonctionnement et politiques par défaut, inspection avec état, types de pare-feu et NGFW, listes de contrôle d'accès, proxys et bastion, DMZ et configuration iptables) et Chapitre 4 « Détection et prévention des intrusions, IDS/IPS » (classes d'intrus, faux positifs/négatifs et erreur du taux de base, IDS passif vs IPS en ligne, détection par signatures et par anomalies, placement des capteurs et honeypot, Snort et Suricata) — 56 questions de QCM, 56 cartes mémoire, 4 épreuves d'entraînement, 4 formations guidées et 4 quêtes pratiques reprenant les commandes exactes des TP (Wireshark, OpenSSL, iptables, Suricata). Le support fourni couvre désormais les chapitres 1 à 4 du programme officiel (sur 7 au total) ; les chapitres suivants (VPN, sécurité Wi-Fi, gestion des incidents) seront ajoutés dès que leur matériau source sera disponible.
- **Landing page : section « établissements partenaires » allégée.** Avec l'arrivée de la FSS (5 filières), la section affichait les 3 logos en petit puis les 14 filières côte à côte en permanence : surchargé. Les logos passent au premier plan (grandes cartes cliquables, avec le nombre de filières), et seules les filières de l'établissement sélectionné s'affichent, sous forme de puces compactes sur une seule ligne (React pur, aucun appel réseau).
- **Module « Réseaux avancés » (IG3) : nouvelle formation guidée « Wi-Fi : architecture radio et sous-couche MAC »** comblant le seul vrai trou de pratique du module — les sous-chapitres 5-2 (équipements, terminologie 802.11, bandes/canaux, MIMO) et 5-4 (CSMA/CA, nœud caché, RTS/CTS, connexion et roaming 802.11k/v/r) n'avaient jusqu'ici ni formation guidée ni quête pratique, contrairement au reste du module. 5 leçons, 6 exercices.
- **Nouveau module « Théorie des systèmes d'exploitation » (IG3)** : 7 parties / 14 chapitres (introduction, structure et architecture, gestion des processus, de la mémoire, des systèmes de fichiers, des entrées/sorties, sécurité et protection), basés sur le cours IG3 fourni ; 42 questions de QCM, 30 cartes mémoire et une épreuve d'entraînement de 20 points.
- **Nouvel établissement « GAZA FORMATION »**, en plus de l'ENEAM : une filière générique (`GAZA`, années 1 à 3) et un nouveau thème visuel « Marine & Or ». `content/cursus.json` gagne un établissement (`institution`) par filière — source unique, lue par le frontend et le backend, aucune colonne supplémentaire en base (l'établissement se déduit de la filière, comme le thème). Le formulaire d'inscription propose désormais un choix d'établissement (logos ENEAM / GAZA FORMATION) avant la filière — sauté automatiquement pour GAZA FORMATION, qui n'a qu'une seule filière pour l'instant — et la page d'accueil (section « Filières ») présente les deux établissements partenaires avec leurs logos et leurs filières respectives.

- **Nouvel établissement « FSS » (Faculté des Sciences de la Santé, Cotonou)**, en plus de l'ENEAM et de GAZA FORMATION : cinq filières (`KINE` Kinésithérapie, `NUTRI` Nutrition diététique, `ESAS` École Supérieure des Assistants Sociaux, `MED` Médecine, `PHARMA` Pharmacie), un nouveau thème visuel rouge « FSS » (clair et sombre) et le logo de la faculté. **Durées d'études propres à chaque filière** : 3 ans pour KINE, NUTRI et ESAS, 6 ans pour PHARMA, 7 ans pour MED (les autres établissements restent à 3 ans). La landing page (accroche, chiffres, filières, pied de page) et le formulaire d'inscription s'adaptent : trois établissements en grille, et les années proposées dépendent de la filière choisie (l'année déjà cochée est conservée si elle existe dans la nouvelle filière, sinon réinitialisée). Les cours ciblent une classe avec `"cursus": ["MED1"]`. Rien n'est à changer dans le contenu existant.
  - **Années 1 à 7 partout** : la limite « 1 à 3 » était codée en dur (`normalizeAnnee`, `isValidAnnee`, `parseClasse`, le type `AnneeId`, le validateur de contenu, le Centre de contrôle, les contraintes SQL et le portage Rust), et aurait ramené un étudiant de Médecine 4 en 3ᵉ année sans le dire. Une année doit désormais exister dans la filière (`isValidAnnee(valeur, filière)`) : un profil ne peut plus être « Gestion 5 » ni « Pharmacie 7 », ni via l'API, ni via le Centre de contrôle, ni directement en base (contrainte `profiles_annee_programme_check`).
  - **Migration à exécuter AVANT de déployer** : `frontend/supabase/migration-fss.sql` (après `migration-gaza-formation.sql`). Sans elle, la base remplace silencieusement une inscription Médecine par une inscription IG. Rejouable sans risque. `schema.sql` est réaligné.
  - **Application mobile** : seule la normalisation des années est élargie (1 à 7). Le thème « FSS » n'y existe pas encore (retombe sur « Ciel », comme GAZA FORMATION aujourd'hui) et ces changements Rust n'ont pas pu être compilés par l'auteur : à vérifier par la CI de l'APK.
  - Tests : nouvelle suite `backend/test/cursus-fss.test.js` (6 tests) ; le test `normalizeAnnee` est adapté (la 5ᵉ année existe désormais).

### Corrigé
- **`schema.sql` obsolète depuis l'ajout du multi-filières** : le fichier de bootstrap Supabase n'avait jamais été remis à jour après `migration-cursus.sql` — il recréait encore l'ancien schéma à une seule filière (`filiere` ARI/AIP, `annee` 2 ou 3 uniquement, pas de colonne `programme`) et son ancien `handle_new_user()`. Pire, le backfill de secours forçait `filiere = 'ARI'` sur **tout** compte sans spécialité, y compris les filières GRH/GBA/etc. qui n'en ont légitimement pas. Réaligné sur l'état réel (colonne `programme`, contrainte `annee in (1,2,3)`, `handle_new_user()` et backfill à jour, GAZA inclus) : `schema.sql` est de nouveau une base de bootstrap fiable pour un nouveau projet ou une reprise après sinistre. `migration-cursus.sql` et `migration-gaza-formation.sql` restent disponibles séparément pour un déploiement existant sur une version antérieure de ce schéma.
- **En-têtes de sécurité absents sur le frontend** (suite au rapport de test d'intrusion du 16/12) : ajout d'une Content-Security-Policy ainsi que de `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` et `Permissions-Policy` dans `vercel.json`. (Le verrouillage de l'écriture directe de l'XP/niveau/streak côté Supabase a déjà été corrigé séparément par l'équipe — `migration-security-xp.sql` — et n'est pas repris ici.)
- **Build cassé sur `main` (Centre de contrôle → Boîte à idées)** : les types `Feedback*` de `src/lib/adminApi.ts` avaient été réécrits avec des champs et des statuts inventés (`in_progress`/`resolved`/`spam`, `created_at`, `admin_note`…) qui ne correspondaient plus du tout à l'API réelle (`backend/services/feedbackService.js` : statuts `new`/`read`/`planned`/`done`/`archived`, champs `user`/`contact`/`path`/`note`/`repliedAt`/`createdAt`, page avec `pages`/`counts`/`settings`). `AdminCenterPage.tsx`, lui, utilisait bien la vraie forme — d'où ~29 erreurs TypeScript et un déploiement Vercel en échec. Les types sont réalignés sur l'API réelle ; `tsc --noEmit` et `npm run build` passent à nouveau.
- **Messagerie privée : insertion vers destinataire arbitraire sans aucune limite de débit** (point laissé « hors scope » par l'audit du 16/12). La policy RLS `messages_insert_sender` autorise un envoi vers n'importe quel `recipient_id` ; comme les profils sont publics en lecture, récupérer des `user_id` est trivial, et un appel direct à l'API Supabase avec son propre jeton contourne entièrement le rate-limit du backend (`/api/messages`). Ajout d'un trigger `messages_rate_limit` côté base (`frontend/supabase/migration-messages-antispam.sql`, replié aussi dans `schema.sql`) : 20 messages/minute max par expéditeur, et 15 messages non lus max vers un même destinataire — impossible à contourner même en passant à côté du backend. Testé en local (Postgres éphémère) avant envoi.
- **2FA du Centre de contrôle** : ajout d'une légende clarifiant que le champ attend le code à 6 chiffres généré par une app d'authentification à partir du secret `ADMIN_TOTP_SECRET`, et non le secret lui-même (source de confusion lors de la mise en place).
- **Suite au rapport d'audit du 17/12** (tests actifs non destructifs sur le site public) :
  - `/api/health` ne renvoie plus l'état de configuration interne (Supabase/push/persistance) à un appelant anonyme ; ces indicateurs vivent désormais sur `/api/admin/health`, derrière l'authentification admin.
  - CORS : un oubli de `CORS_ORIGINS` en production ne rouvre plus l'API à n'importe quelle origine. Elle se replie désormais sur le domaine de production connu (`akademia.monitor.sarl`) plutôt que d'accepter tout le monde ; `CORS_ORIGINS` reste la façon recommandée d'ajouter d'autres domaines (prévisualisations…). Comportement en développement inchangé.
  - Révocation des sessions admin (`POST /api/admin/logout`) : jusqu'ici en mémoire uniquement, donc perdue à chaque redémarrage/redéploiement Render — un jeton déconnecté juste avant un redémarrage redevenait valide jusqu'à son expiration (2h max). Répliquée désormais dans `app_kv` (hydratation au démarrage), testé localement (process A révoque, process B — simulant un redémarrage — refuse bien le jeton).
  - Politique de mot de passe relevée de 6 à 10 caractères minimum (inscription, changement, réinitialisation), côté backend et frontend.
  - Vérifié et classé non exploitable : le payload `<img src=x onerror=alert(1)>` observé dans les suggestions publiques (`/api/feedback/public`) est rendu en texte échappé partout (bannière publique et page admin), jamais interprété comme HTML.
  - Laissés tels quels, en connaissance de cause : l'énumération d'e-mails à l'inscription (`409` explicite — compromis UX répandu, gravité faible) ; `ADMIN_TOTP_SECRET`/`CORS_ORIGINS` à définir sur Render (action ops, hors du code).

## [1.71.0] — 2026-12-16

### Ajouté
- **3 formations pour le module Comptabilité générale (IG1)**, une par partie du cours (patrimoine/bilan/partie double, enregistrer les opérations avec journal/grand livre/TVA, clôture de l'exercice avec amortissements et compte de résultat) : le module n'avait ni formation ni quête jusqu'ici, c'est sa première couche d'apprentissage guidé.

## [1.70.0] — 2026-12-15

### Ajouté
- **10 formations pour le module Cryptographie et sécurité informatique**, une par partie du cours (sécurité de l'info et cadre légal béninois, introduction à la cryptologie, outils mathématiques, chiffrements classiques, symétrique moderne, asymétrique, hachage/MAC/signature, PKI/TLS, sécurisation des réseaux, crypto moderne et éthique) : le module passe de 11 quêtes sans aucune formation à une vraie couche d'apprentissage guidé pas à pas, avant la mise en pratique en quête.

## [1.69.0] — 2026-12-14

### Ajouté
- **Boîte à idées devenue sociale** : les idées et améliorations proposées sont désormais consultables par tous (onglet « Voir les idées des autres » dans le bandeau), avec le prénom de leur auteur, leur statut (nouveau / prévu / réalisé) et un bouton « Moi aussi » pour voter pour celles qui comptent. Les signalements de souci et les messages privés restent réservés à l'équipe. Deuxième brique du lien plus direct avec les élèves, après les notes en étoiles.

## [1.68.0] — 2026-12-14

### Ajouté
- **Notes en étoiles (1 à 5)** à la fin d'un chapitre, d'une formation ou d'une quête, réservées aux élèves connectés ; la moyenne et le nombre d'avis s'affichent désormais sur les cartes de chapitre de chaque module. Première brique vers un lien plus direct avec les élèves (les propositions de la « Boîte à idées » recevaient déjà une réponse visible dans les notifications).

## [1.67.0] — 2026-12-13

### Ajouté
- **4 nouvelles formations et 2 nouvelles quêtes pour la Partie 6 « Services réseau Linux (approfondi) » du module « Réseaux avancés »** : « Services réseau Linux : les fondements » (sockets, systemd, Netplan, DHCP/DHCPv6/NTP), « Accès distant sécurisé » (Telnet vs SSH, OpenVPN/WireGuard, bastion), « DNS approfondi et DNSSEC » (hiérarchie, bind9 maître/esclave, zones, chaîne ZSK→KSK→DS) et « Partage de fichiers et supervision » (NFS/SAMBA, Prometheus/Grafana) ; plus les quêtes « Durcissement de l'accès distant d'un cabinet de conseil » et « Infrastructure DNS et supervision d'un campus universitaire », qui comblent le seul grand vide restant du module (5 chapitres sans aucune pratique guidée).

## [1.66.0] — 2026-12-13

### Ajouté
- **4 nouvelles formations pour le module « Mathématiques pour l'informatique » (IG1)** : « Logique et ensembles », « Relations et fonctions », « Dénombrement et arithmétique » et « Introduction aux graphes », chacune avec 4 leçons interactives (cours, questions, exercice) couvrant l'ensemble des 6 chapitres du module.

## [1.65.0] — 2026-12-13

### Ajouté
- **Nouvelle formation « IPv6 : l'entraînement intensif » pour le module « Réseaux avancés »** : 4 leçons 100 % drill sur la compression/décompression, la reconnaissance de type d'adresse, le découpage de préfixe /48 → /56 → /64 et le calcul d'un identifiant EUI-64, en complément de la formation « IPv6 complet ».
- **2 nouvelles quêtes IPv6 pour le module « Réseaux avancés »** : « Délégation IPv6 d'un groupe hôtelier multi-sites » (hiérarchie /48 → /56 → /64) et « Passage en double pile au cybercafé international » (dual stack, tunnels, NAT64/DNS64, absence de NAT en IPv6).

## [1.64.0] — 2026-12-12

### Ajouté
- **4 nouvelles formations pour le module « Réseaux avancés »** : « RAID et LVM », « Vim, sed, awk et crontab », « Virtualisation et conteneurisation » et « Programmation Bash », chacune avec 4 leçons interactives (cours, questions, exercice).
- **2 nouvelles quêtes pour le module « Réseaux avancés »** : « Stockage et virtualisation pour le Centre des Impôts de Parakou » (RAID 5, chaîne LVM, isolation par VM, /boot hors LVM) et « Automatisation shell pour le réseau de cybercafés Clic-Bénin » (sed, awk, crontab, script bash sécurisé).

## [1.63.0] — 2026-12-12

### Ajouté
- **Nouveau chapitre « Programmation Bash » (Réseaux avancés, IG3)** : les commandes `find` et `xargs`, variables et arguments positionnels, sous-exécution et arithmétique, structures de contrôle (if/case), boucles (for/while/until) et fonctions (portée avec `local`). 8 nouvelles questions de quiz — le module compte désormais 34 chapitres.

## [1.62.0] — 2026-12-12

### Ajouté
- **Nouveau chapitre « Virtualisation et conteneurisation » (Réseaux avancés, IG3)** : hyperviseurs type 1/type 2, pile KVM/QEMU/libvirt (virsh, virt-install, virt-manager…), approfondissement Docker (images, volumes, docker-compose), et gestion de cluster de virtualisation avec Ganeti et Proxmox. 9 nouvelles questions de quiz.

## [1.61.0] — 2026-12-12

### Ajouté
- **Nouveau chapitre « Vim, sed, awk et crontab » (Réseaux avancés, IG3)** : l'éditeur modal Vim (modes normal/insertion/remplacement/ex), le filtrage ligne par ligne avec sed (`-i`, `-n`, substitutions), le filtrage par champs avec awk (NR, NF, tableaux associatifs, blocs BEGIN/END), et la planification de tâches avec crontab (syntaxe à 5 champs, astuce pour descendre sous la minute). 12 nouvelles questions de quiz.
- **Nouveau module de 2ᵉ année IG : « Droit »** (`droit-ig2`). 10 chapitres (règle de droit et autres règles de conduite, droit objectif et subjectif, droits patrimoniaux et extrapatrimoniaux, actes juridiques et testaments, personnes, tutelle et contentieux, droit numérique, données personnelles, cybersécurité et souveraineté numérique, questions corrigées, méthode d'examen), 99 QCM, 39 cartes, 2 épreuves d'entraînement, 3 formations et 3 missions. Les références juridiques béninoises (Code des personnes et de la famille, Code du numérique, APDP, ANSSI) ont été vérifiées dans les textes ; le numéro d'article cité par le cours pour le domicile est signalé comme à vérifier.

## [1.60.0] — 2026-12-12

### Ajouté
- **Nouvelle épreuve réelle pour le module « Réseaux avancés »** : Réseaux avancés (ENEAM 2024, 2 h 30) — méthodologie du protocole Spanning Tree, décodage d'une trame Ethernet/IPv4/UDP/DNS capturée (requête A réelle pour `ecosia.org`), agrandissement d'un sous-réseau /28 en /27 en conservant les adresses déjà utilisées, et un large QCM réseau/Linux (sed/awk, iptables, routage point à point, IGP vs EGP…). Le module compte désormais 30 épreuves.

## [1.59.0] — 2026-12-12

### Ajouté
- **Nouvelle épreuve réelle pour le module « Réseaux avancés »** : Réseau Avancé RIM (ENEAM 2018) — QCM de culture réseau (masques, iptables/DNAT, compression IPv6, ports bien connus, mythes sur les adresses MAC) et analyse pas-à-pas d'une trame Ethernet/IPv4/UDP capturée (décodage d'une requête DNS AAAA réelle pour `w4.web.whatsapp.com`, avec vérification de cohérence des longueurs d'en-têtes). Le module compte désormais 29 épreuves.

## [1.58.0] — 2026-12-12

### Ajouté
- **Nouveau chapitre « RAID et LVM » (Réseaux avancés, IG3)** : disques et partitions (MBR/GPT, systèmes de fichiers, pseudo-systèmes de fichiers Linux), niveaux de RAID (0/1/5/6/10) avec arbitrage capacité/tolérance de panne, vocabulaire et avantages du LVM (PV/VG/LV, redimensionnement à chaud, snapshots). Nouvelle « Partie 7 · Administration système avancée » du module, avec 14 nouvelles questions de quiz.
- **Nouvelle épreuve réelle pour le module « Réseaux avancés »** : Rattrapage Réseaux Avancés 2019 (1 h 30) — classement de protocoles par couche TCP/IP, tableaux d'adressage IPv4 et IPv6 à compléter, et 10 questions de culture réseau (longest-prefix-match, classes d'adresses, zones DNS inverses, appartenance à un sous-réseau IPv6, adresses hôte valides). Le module compte désormais 28 épreuves.
- **Nouveau module de 2ᵉ année IG : « Probabilités et statistiques »** (`probabilites-statistiques-ig2`). 10 chapitres (variables aléatoires, lois discrètes et continues, loi normale, échantillonnage, estimation et intervalles de confiance, lois du khi-deux, de Student et de Fisher, tests d'hypothèses, exercices corrigés, méthode d'examen), 96 QCM, 41 cartes, 2 épreuves d'entraînement, 3 formations et 3 missions. Les résultats des deux corrigés du cours ont été recalculés : trois erreurs de calcul sont corrigées et signalées dans le texte (écart-type de l'intervalle de Student, statistique de Fisher, arrondis).

## [1.57.0] — 2026-12-11

### Modifié
- **Mot de passe oublié : un code à 6 chiffres remplace le lien par e-mail.** L'utilisateur saisit son e-mail, reçoit un code à 6 chiffres, puis le saisit avec son nouveau mot de passe directement dans l'application (plus besoin de changer d'onglet ni de cliquer sur un lien) — il est ensuite connecté automatiquement. Durcissement associé côté serveur : le code expire après 10 minutes, se verrouille après 5 essais incorrects, et aucune réponse ne permet de deviner si un e-mail correspond à un compte existant.

## [1.56.0] — 2026-12-10

### Ajouté
- **Nouvelle épreuve pour le module « Intelligence Artificielle »** : épreuve réelle de session normale ENEAM (L3 AIP/ARI, 30/11/2024) couvrant QCM de notions fondamentales, énigme de logique des trois commerçants, preuve par chaînage avant, prédicat Prolog de longueur de liste et tableau des tâches de Machine Learning. Le module compte désormais 7 épreuves.
- **Nouvelle formation « Maîtriser la récursivité en Prolog » (IA)** : 4 leçons dédiées aux prédicats récursifs sur les listes (cas de base/cas récursif, somme, maximum, concaténation, inversion, pièges d'ordre des clauses et de terminaison), en complément de la formation Prolog existante.
- **Nouvelle formation « Maîtriser les tableaux » (Initiation à l'algorithmique, IG1)** : 4 leçons sur la déclaration et le parcours, le calcul de statistiques en un seul passage, l'insertion/suppression par décalage, et la vérification d'une propriété sur tous les éléments ou sur au moins un.

## [1.55.0] — 2026-12-10

### Ajouté
- **Nouvelle formation « Applications linéaires et déterminants » (IG1, Algèbre linéaire)** : 4 leçons guidées (définition et linéarité, noyau/image et théorème du rang, matrice d'une application linéaire, déterminants et règle de Cramer) pour compléter la formation « Matrices, systèmes et diagonalisation » déjà existante. Le module compte désormais 2 formations.
- **Boîte à idées et bandeau « Équipe Akademia »** : un bandeau chaleureux, affiché en haut de toutes les pages (hors Centre de contrôle), invite les étudiants et les visiteurs à proposer des améliorations (idée, amélioration, souci, autre). Les propositions arrivent dans la nouvelle section **Suggestions** du Centre de contrôle : filtres, recherche, statuts (nouvelle, lue, prévue, réalisée, archivée), note interne, réponse directe dans les notifications de l'élève et compteur de nouveautés dans le menu. Un interrupteur permet de désactiver le bandeau à tout moment. Protections : limite d'envois par heure, champ piège anti-robots, textes nettoyés, doublons ignorés.

## [1.54.0] — 2026-12-10

### Ajouté
- **2 nouvelles épreuves pour « Algèbre linéaire » (IG1)** : « Sous-espaces vectoriels et diagonalisation » et « Matrices, systèmes et changement de base », inspirées d'épreuves réelles d'IG1 du recueil (intersection/somme de sous-espaces, diagonalisation d'une matrice 3×3 et réduction d'une forme quadratique, vrai/faux justifiés, système linéaire appliqué, changement de base par comatrice, sous-espace des matrices de trace nulle). Le module compte désormais 4 épreuves d'entraînement.

## [1.53.0] — 2026-12-10

### Ajouté
- **Message urgent plein écran** : depuis le Centre de contrôle (Communication), l'administrateur peut diffuser un message qui s'affiche immédiatement (sondage toutes les 15 s) en plein écran, fond bleu, chez tous les élèves connectés, et qui ne peut être refermé qu'en cliquant sur « J'ai compris ». Pensé pour les informations qui ne doivent pas être manquées, en complément de la bannière globale et de la diffusion en boîte de réception déjà existantes.

## [1.52.0] — 2026-12-09

### Ajouté
- **Nouveau module de 2ᵉ année IG : « Réseaux informatiques »** (`reseaux-ig2`). 9 chapitres sur les fondamentaux (notions, architectures, topologies, supports et équipements, protocoles et modèles OSI/TCP/IP, adressage IP par classes, Internet et Web, exercices corrigés, méthode d'examen), 86 QCM, 46 cartes, 2 épreuves d'entraînement, 3 formations et 3 missions.

### Amélioré
- **Module « Algèbre linéaire » (IG1) aligné sur le cours effectivement suivi à l'ENEAM**, à partir du support de cours fourni. Les chapitres existants (matrices, systèmes et Gauss, espaces vectoriels) sont enrichis (matrices élémentaires, rang d'un système, exemples hors de Rⁿ), et deux nouveaux chapitres rejoignent le module : « Applications linéaires » (noyau, image, injectivité/surjectivité, théorème du rang, matrice d'une application linéaire) et « Déterminants » (déterminant 2×2/3×3, cofacteurs, propriétés, critère d'inversibilité, règle de Cramer). Le module passe de 4 à 6 chapitres, de 14 à 24 QCM, de 12 à 22 cartes, et gagne une seconde épreuve d'entraînement dédiée aux deux nouveaux chapitres.

### Corrigé
- Module « Programmation évènementielle en Python » : les bonnes réponses des formations et des missions n'étaient plus toujours en première position ; elles sont maintenant réparties.

## [1.51.0] — 2026-12-09

### Ajouté
- **Nouveau module de 1ʳᵉ année IG : « Mathématiques pour l'informatique »** (`mathematiques-informatique-ig1`). 6 chapitres (logique propositionnelle et raisonnement, théorie des ensembles, relations et fonctions, dénombrement et combinatoire, arithmétique et congruences, introduction aux graphes), 25 QCM, 28 cartes et 1 épreuve d'entraînement corrigée. Ce module pose le socle formel (logique, ensembles, dénombrement, arithmétique modulaire, graphes) utile aux modules d'algorithmique, de bases de données et de cryptographie.

## [1.50.0] — 2026-12-09

### Ajouté
- **Nouveau module de 2ᵉ année IG : « Programmation évènementielle en Python »** (`evenementielle-python-ig2`). 10 chapitres tirés des cours 1 à 6 (paradigmes séquentiel et évènementiel, rappel de POO, Tkinter avec widgets, `command`/`bind` et `grid`, SQLite avec CRUD et sécurité, projet gestionnaire de bibliothèque, méthode d'examen), 83 QCM, 50 cartes, 2 épreuves d'entraînement corrigées, 3 formations (POO, Tkinter et évènements, SQLite CRUD) et 3 missions (formulaire client bancaire, fiche d'inscription en grille, couche données d'une bibliothèque).
- **Deux nouveaux modules de 1ʳᵉ année IG : « Statistiques descriptives » et « Comptabilité générale »** (`statistiques-descriptives-ig1`, `comptabilite-generale-ig1`). Statistiques descriptives (5 chapitres : vocabulaire statistique, tableaux et représentations, tendance centrale, dispersion, statistique bivariée) avec 22 QCM, 21 cartes et 1 épreuve d'entraînement corrigée. Comptabilité générale (6 chapitres : patrimoine et bilan, le compte et la partie double, journal/grand livre/balance, achats-ventes et TVA, amortissements et inventaire, compte de résultat) avec 24 QCM, 30 cartes et 1 épreuve d'entraînement corrigée.

## [1.49.0] — 2026-12-08

### Modifié
- **Onglet « Formations » d'un module repensé** : la vignette-carrousel unique est remplacée par une liste complète des formations du module, chacune avec son badge, sa progression et un accès direct à la discussion avec Nimbo. Nimbo flotte maintenant en permanence à l'écran et commente la formation survolée (ou activée au clavier) avec un petit effet de frappe, plutôt que de se contenter d'annoncer un titre qui change tout seul.

## [1.48.0] — 2026-12-07

### Ajouté
- **Formations et missions pour tout le module Intelligence Artificielle (IG3)**, jusqu'ici limité à 3 formations et aucune mission. 5 nouvelles formations guidées comblent chaque partie qui en manquait : espaces d'états et modélisation (Tours de Hanoï, touristes et terroristes, bidons d'eau, monde des 4 pions, coloration de carte, Taquin), recherche non informée (DFS, BFS, UCS), jeux à deux joueurs et algorithmes génétiques (Min-Max, Alpha-Bêta, croisement et mutation sur f(x)=x²+1 et le voyageur de commerce), programmation en logique avec Prolog (clauses de Horn, termes, faits, règles, récursivité et listes), et introduction au Machine Learning (objectifs, supervisé/non supervisé, généralisation, matrice de confusion). 9 nouvelles missions couvrent désormais l'intégralité du module, y compris les parties qui avaient déjà une formation : un plan d'évacuation à modéliser, une tournée de coursiers à router (DFS/BFS/UCS), un taxi guidé par A*, un Morpion rendu imbattable (Min-Max/Alpha-Bêta), une tournée de camions optimisée par algorithme génétique, un audit d'une base de règles d'admission, un règlement intérieur traduit en logique des prédicats, un annuaire Prolog à débugger, et un modèle d'octroi de crédit à évaluer.

## [1.47.0] — 2026-12-07

### Ajouté
- **Nouveau chapitre « Programmation en logique : le langage Prolog »** (5.5) dans le module Intelligence Artificielle (IG3), à la suite du chapitre sur la logique des prédicats : clauses de Horn, termes et variables, faits et règles, interrogation d'un programme (`consult`, `setof`), récursivité et listes en Prolog.

## [1.46.0] — 2026-12-07

### Ajouté
- **Un vrai simulateur d'exécution pour le pseudo-code** (module initiation à l'algorithme) : le code tapé par l'élève est désormais réellement exécuté par un mini-interpréteur (boucles, conditions, fonctions récursives, tableaux, Lire/Ecrire), avec une trace ligne par ligne façon terminal, au lieu d'une simple revue par motif de texte. Les 3 missions du module en profitent directement.
- **Un tableau de bord de classement pour l'économie générale** : certaines étapes (agents économiques, flux/stock, écoles de pensée) se répondent maintenant en rangeant des éléments dans des catégories d'un clic, plutôt qu'en tapant une réponse en texte libre.
- **Un décor visuel propre à chaque module de mission** : la couleur d'accent et l'icône du module s'appliquent désormais à l'environnement de mission (algèbre linéaire, analyse mathématique, initiation à l'algorithme, économie générale, et tous les autres modules).

## [1.45.0] — 2026-12-07

### Ajouté
- **Formations et missions pour les 4 modules de 1ʳᵉ année IG** (algèbre linéaire, analyse mathématique, initiation à l'algorithme, économie générale), jusqu'ici limités aux chapitres, QCM et cartes. Chaque module reçoit une formation guidée complète (4 à 5 leçons) et 3 nouvelles missions ancrées dans des situations concrètes : en algèbre linéaire, un inventaire d'atelier de menuiserie (matrices, systèmes), une étude de charpente (espaces vectoriels) et un essai de matériaux (diagonalisation) ; en analyse mathématique, l'optimisation de la production d'une savonnerie (limites, dérivées), la cartographie de température d'une serre (fonctions à plusieurs variables) et le dimensionnement d'un réservoir d'irrigation (intégrales, équations différentielles) ; en initiation à l'algorithme, l'admission d'un centre de formation (conditions), les statistiques d'un examen blanc (boucles, tableaux) et une boîte à outils de fonctions réutilisables (factorielle, combinaisons), avec un pseudo-code écrit et vérifié automatiquement ; en économie générale, un diagnostic d'un petit commerce (agents, flux), une hausse de prix du cacao décryptée selon plusieurs écoles de pensée, et un débat sur la relance d'une zone industrielle (Keynes et nouveaux classiques).

## [1.44.1] — 2026-12-06

### Corrigé
- **Rendu des formules mathématiques (LaTeX / KaTeX) et des citations dans le lecteur de cours.** Les expressions mathématiques inline et en bloc (y compris dans les listes et les encarts illustrés) sont désormais rendues proprement via `remark-math` et `rehype-katex`, avec défilement horizontal sur mobile, compatibilité avec les émojis animés et le sommaire de chapitre, et mise en forme des citations (`blockquote`).

## [1.44.0] — 2026-12-06

### Ajouté
- **Suppression des notifications.** Chaque notification a maintenant une icône de suppression, et un bouton « Tout supprimer » permet de vider la boîte en un geste.
- **La pastille de la cloche revient à 0 dès l'ouverture de la page Notifications**, sans avoir à ouvrir chaque notification une par une pour qu'elle se marque comme lue.

## [1.43.0] — 2026-12-05

### Ajouté
- **Formations et missions pour les modules de 2ᵉ année IG (bases de données et programmation web)**, jusqu'ici bien moins couverts que ceux de 3ᵉ année. Côté « Bases de données » : une nouvelle formation « Merise : du MCD au relationnel » (entités/associations, dépendances fonctionnelles, passage au relationnel, normalisation, algèbre relationnelle) et 4 nouvelles missions — mise en place d'un schéma pour une librairie (DDL, contraintes CHECK), un rapport de ventes (jointures, agrégats, vue), une étude de modélisation pour les inscriptions d'un institut, et un audit de sécurité après une intrusion (injection SQL, requêtes préparées, GRANT/REVOKE, sauvegardes). Côté « Programmation web » : une nouvelle formation « JavaScript : les bases du langage » (variables, fonctions, objets, formulaires, événements) et 3 nouvelles missions qui suivent une même boutique en ligne du contrôle de saisie JavaScript jusqu'à l'enregistrement en base MySQL/PDO, avec un détour par les notions React et Laravel.

## [1.42.0] — 2026-12-04

### Changé
- **Sprint de révision — nouveau graphique et design retravaillé.** Le sprint en cours affiche maintenant un anneau de progression, des tuiles « chapitres restants » / « jours restants », et une frise jour par jour (une pastille par jour : vert = terminé, rouge = en retard, bleu = aujourd'hui) à la place de la simple barre de progression. Côté création, des raccourcis « 3 jours / 1 semaine / 2 semaines » évitent d'ouvrir le sélecteur de date à chaque fois, avec une estimation du rythme (« ~2 chapitres/jour »). Les matières masquées affichent aussi leur anneau de progression. L'ensemble a été revu pour rester lisible et confortable au doigt sur mobile.

## [1.41.1] — 2026-12-04

### Corrigé
- **Bouton « Installer Akademia sur mon téléphone » (réglages) qui ne faisait rien.** Ce bouton dépend d'un signal du navigateur qui n'est pas toujours disponible (il ne se déclenche qu'une fois, ou jamais selon le navigateur) : la modale se refermait alors en silence, sans rien dire à l'élève. Elle affiche désormais un guide pas à pas (« Ouvre le menu ⋮ → Installer l'application / Ajouter à l'écran d'accueil ») dans ce cas, comme c'était déjà le cas sur iPhone.

## [1.41.0] — 2026-12-04

### Ajouté
- **3 nouvelles formations pour le module Linux** : « Planifier des tâches et lire les journaux » (cron, crontab, journaux système), « Réseau et accès distant » (méthode de diagnostic réseau, SSH par clé, pare-feu) et « La méthode de dépannage d'un admin » (démarche en 5 étapes, appliquée à un vrai mini-incident dans le terminal). Avec les 10 formations déjà existantes, les chapitres planification/journaux, réseau/SSH/pare-feu et dépannage du module sont désormais couverts par une formation guidée, pas seulement par des QCM ou des missions.

## [1.40.0] — 2026-12-02

### Ajouté
- **7 nouvelles missions pour le module Linux** : L'esprit Unix (philosophie Unix et navigation), Panne de minuit (vim en situation d'urgence), Stockage sous tension (disque plein, LVM, swap), Le réseau est coupé (diagnostic réseau et pare-feu), Audit de sécurité (sudo/PAM, SSH, durcissement), Redémarrage fatal (systemd, démarrage, cron) et Montée en charge (processus, paquets, scripting). Avec les 5 missions déjà existantes, chacun des 19 chapitres du module est désormais couvert par au moins une mission, et plusieurs combinent plusieurs chapitres comme un vrai ticket d'admin système le ferait.

## [1.39.0] — 2026-12-02

### Ajouté
- **Personnages de profil** : les initiales dans le cercle de profil laissent place à 8 personnages illustrés, style néon, débloqués par palier d'XP totale (jamais retirée ni « dépensée » — atteindre un palier le débloque définitivement). Une nouvelle page « Personnages » (accessible depuis le profil) permet de voir les paliers à venir et d'équiper un personnage débloqué.
- **Les badges customisent enfin le profil** : selon la rareté du badge le plus rare obtenu, le personnage affiche une étoile (commun), un anneau lumineux (rare), une aura (épique) ou une couronne (légendaire) — de façon cumulative. Ces customisations sont visibles par tout le monde : sur le profil, dans le classement et dans les messages.

## [1.38.0] — 2026-12-01

### Changé
- **Liste des formations allégée** : une formation terminée disparaît désormais de la vue « Toutes » par défaut. Elle reste accessible d'un clic via l'onglet « Terminées » (qui affiche maintenant leur nombre).

### Corrigé
- **Battle ARI vs AIP : le score repart vraiment de zéro chaque semaine.** Le score de la Battle ne comptait jusqu'ici que l'XP totale cumulée de chaque filière, qui ne redescendait jamais — ce qui faussait la compétition hebdomadaire. Il ne compte désormais que l'XP gagnée depuis le début de la semaine en cours ; l'XP de profil de chaque utilisateur (niveau, classement général) n'est elle jamais touchée et continue de s'accumuler normalement.

## [1.37.0] — 2026-12-01

### Ajouté
- **Nouvelle formation « Gérer les paquets comme un pro »** dans le module Administration sous Linux : paquets et dépendances, dépôts et synchronisation (`apt update`), installation (`apt install -y`), mise à jour et nettoyage (`upgrade`, `remove` vs `purge`, `autoremove`), sécurité (retirer `telnet` installé par défaut, installer `fail2ban`), un atelier pratique au terminal simulé, et un défi final. 7 leçons, 57 étapes.

## [1.36.1] — 2026-11-30

### Changé
- **Mini-terminal des missions Linux — vrai look de terminal** : barre de titre avec trois pastilles de couleur et l'identité de la session, écran continu (la commande, son résultat et la ligne de saisie s'enchaînent, sans cadre ni fond séparés pour le champ de saisie), et des boutons « Exécuter »/« Effacer la saisie » discrets sous l'écran plutôt qu'en gros boutons flottants.

## [1.36.0] — 2026-11-29

### Ajouté
- **Quêtes Cryptographie et sécurité informatique — 11 nouvelles missions** couvrant l'intégralité du cours : « Cryptanalyse César/Vigenère » (fréquences, affine), « Calculs arithmétiques » (Euclide, Bézout, inverse modulaire, Fermat, Euler, TRC), « Génération de clé RSA » (n, φ(n), chiffrement/déchiffrement/signature), « Échange Diffie-Hellman/ElGamal », « Modes AES et attaques » (détection ECB par blocs répétés, GCM, padding PKCS7), « Hachage, mots de passe et HMAC » (détection de mots de passe dupliqués, effet du sel), « Signature numérique et PKI » (chaîne de confiance, certificat racine vs serveur), « Handshake TLS sécurisé » (ordre des messages, décomposition d'une suite cryptographique), « Réponse à incident réseau » (lecture nmap, injection SQL/XSS, WEP/WPA2/WPA3, IPsec AH/ESP), « Cryptographie quantique, éthique et anonymisation » (Shor, Grover, k-anonymat, cadre APDP/PSSIE) et « TP pratique OpenSSL/GnuPG/nmap » (vraies commandes de génération de clé RSA, signature, chiffrement GnuPG, clé SSH, revues de script). Chaque mission s'appuie sur des chapitres précis du cours et des valeurs entièrement vérifiées par le calcul.

## [1.35.0] — 2026-11-29

### Ajouté
- **Module Réseaux avancés — 5 nouveaux chapitres « Services réseau Linux (approfondi) »** (6.1 à 6.5), à partir du support de cours fourni : fondements (pile TCP/IP, sockets, systemd, Netplan/dual stack) ; accès distant et VPN (Telnet vs SSH, OpenVPN, WireGuard, architecture et durcissement d'un bastion SSH) ; DHCP/DHCPv6 et NTP en détail (dhcpd.conf, SLAAC/stateless/stateful, radvd) ; DNS approfondi (histoire, ICANN/TLD/registrars, enregistrements, bind9 maître/esclave, zones inverses IPv4/IPv6, DNSSEC avec ZSK/KSK/DS) ; partage de fichiers et supervision (FTP/NFS/SAMBA en détail, installation complète de Prometheus et Grafana, node_exporter, PromQL, dépannage). Avec 76 nouvelles questions de quiz et 39 nouvelles flashcards.

## [1.34.0] — 2026-11-29

### Changé
- **Le contact mystérieux des quêtes — nouvelle apparence** : silhouette encapuchonnée repensée dans des tons vert-jaune lumineux sur fond sombre, avec une visière unique en forme de chevron qui brille, un anneau radar en pointillés qui tourne lentement en arrière-plan et de petites étincelles qui scintillent. Toujours en relief (CSS 3D) et animé : la figure s'incline en suivant le pointeur, et sa visière pulse légèrement quand il parle.

## [1.33.0] — 2026-11-28

### Ajouté
- **Étiquettes « Nouveau », « Terminé », « Mis à jour »** sur les cartes de modules (page Modules) et de formations (page Formations) : « Terminé » d'après ta progression réelle ; « Nouveau » si le contenu a été publié il y a moins de trois semaines et que tu ne l'as pas encore commencé ; « Mis à jour » si son contenu a changé depuis ta dernière visite. Pour piloter « Nouveau »/« Mis à jour », ajoute `publishedAt`/`updatedAt` (date ISO) dans `module.json` ou le JSON d'une formation — ces champs sont optionnels, rien ne change pour le contenu qui ne les a pas.
- **Notification de mise à jour** : une petite pastille apparaît sur « Modules » et « Formations » dans la navigation dès qu'un module ou une formation que tu suis a été mis à jour ; elle disparaît dès que tu l'ouvres.

## [1.32.0] — 2026-11-28

### Changé
- **Son de la plateforme** : remplacement de la musique de fond en continu (ajoutée la veille) par des petits sons ponctuels, déclenchés par des événements précis — un clic sur un bouton, Nimbo ou le contact mystérieux des missions qui prend la parole, un badge débloqué, un passage de niveau, une mission terminée. Plus aucun son ne joue en permanence. Le même bouton (icône haut-parleur, dans l'en-tête) coupe ou réactive tous ces sons d'un coup.

## [1.31.0] — 2026-11-28

### Ajouté
- **Musique de fond sur toute la plateforme** : une nappe douce et un arpège entraînant, en boucle, discrets, jouent désormais sur les pages de la plateforme (tableau de bord, modules, formations, QCM, flashcards, carte des missions…), en plus de l'ambiance tendue déjà présente pendant une mission en cours. Un seul bouton (icône haut-parleur, dans l'en-tête) coupe ou réactive le son partout, missions comprises.

## [1.30.0] — 2026-11-28

### Ajouté
- **Quêtes Linux — 4 nouvelles missions** : « Nouvelle recrue » (comptes, groupes, droits, bonnes pratiques SSH), « Script de sauvegarde » (écriture pas-à-pas d'un script bash avec variables, redirections, droit d'exécution), « Processus fantôme » (incident en direct : journal système, `ps`, `kill`, crontab fautive) et « Mise à jour du parc » (paquets, `sudo`, `find`, nettoyage de configuration obsolète). Avec « Le signal perdu », le module Linux compte désormais 5 quêtes couvrant l'essentiel du cours (arborescence, fichiers, droits, utilisateurs/groupes, scripts, processus, planification, paquets) et des situations réalistes de terrain. Les notions les plus difficiles à simuler fidèlement (LVM/RAID, réseau, SSH, vim) sont abordées via des questions de réflexion intégrées aux tickets plutôt qu'en mini-terminal, par souci d'honnêteté sur ce qui est réellement simulé.
- **Mini-terminal des Quêtes — moteur étendu** : variables shell (`VAR=valeur`, `$VAR`, `export`), recherche de fichiers (`find -name`), exécution de scripts (`bash script.sh`, `./script.sh` avec vérification du droit d'exécution), gestion des utilisateurs et groupes (`useradd`, `groupadd`, `usermod -aG`, `id`, `groups`, `passwd`), processus (`ps`, `kill`), planification (`crontab -l/-r/<fichier>`) et paquets (`apt`/`dpkg` avec catalogue simulé). Nouveau champ optionnel `setupShell` sur une Quête, pour personnaliser l'état de départ du terminal (fichiers, crontab déjà en place) selon le scénario.

### Changé
- **Quêtes** : réapparition de l'irruption aléatoire du contact encapuchonné sur la page d'un module (en plus de la section dédiée « Missions secrètes »).

## [1.29.0] — 2026-11-28

### Ajouté
- **Quêtes — missions en mini-terminal** : les Quêtes peuvent désormais proposer des étapes en ligne de commande (mini-terminal simulé avec vrai système de fichiers), en plus des étapes SQL/PL-SQL existantes. Première quête de ce type : « Le signal perdu » (module Linux), une enquête discrète en ligne de commande (dossier caché, fragments de fichier, droits d'accès, nettoyage des traces).

## [1.28.0] — 2026-11-27

### Ajouté
- **Quêtes** : un nouveau système indépendant des formations coachées, avec son propre contact — un personnage encapuchonné qui confie des missions secrètes sous forme de tickets fictifs. Accessible via une section dédiée de chaque module (jamais en pop-up), avec une ambiance visuelle distincte (sombre, suspense, sonore) : dialogue de briefing avant d'accepter une mission, puis parcours de la mission dans une vraie console SQL/PL-SQL simulée. Premières quêtes publiées : six missions pour le module Base de données (Bel-bg).

## [1.27.0] — 2026-11-27

### Ajouté
- Nouveau type d'étape « atelier terminal » dans les formations coachées : un vrai mini-terminal simulé (système de fichiers en mémoire, commandes `cd`, `ls`, `mkdir`, `touch`, `cat`, `echo`, redirections, `chmod`…), avec des missions vérifiées sur l'état réel du shell plutôt que sur un texte figé. Pilote intégré dans la formation « Dompter le terminal » du module Linux (nouvelle leçon « Atelier pratique »).

## [1.26.0] — 2026-11-26

### Ajouté
- Module « Administration sous Linux » : 70 questions de QCM et 51 cartes mémoire supplémentaires, réparties sur les 10 chapitres les moins couverts (Unix/Linux, Vim, sudo/PAM, planification et journaux, paquets, dépannage, disques, LVM/RAID/swap, réseau, sauvegarde), pour rapprocher la densité de questions par chapitre de celle du module « Réseaux avancés ».

## [1.25.0] — 2026-11-25

### Ajouté
- Module « Administration sous Linux » : 6 schémas illustrés (arborescence FHS, décomposition des permissions rwx, séquence de démarrage, étages LVM, authentification SSH par clés, flux stdin/stdout/stderr et pipe), insérés dans les chapitres correspondants.

## [1.24.0] — 2026-11-25

### Ajouté
- Module « Réseaux avancés » : 6 schémas illustrés (OSI/TCP-IP, encapsulation IP/TCP, subnetting, table de routage, VLAN/trunking, dialogue DHCP DORA), insérés dans les chapitres correspondants.

## [1.23.0] — 2026-11-25

### Ajouté
- Module « Réseaux avancés », chapitre 5.6 (Sécurité Wi-Fi) : section « Comprendre les attaques en détail » — mécanique du cassage WPA2-PSK (handshake, PBKDF2, dictionnaire hors ligne), désauthentification forgée, faille WPS, et pourquoi WPA3/SAE y résiste. 6 questions de QCM et 6 cartes mémoire. Pas de commandes d'exploitation : uniquement le principe, pour comprendre la défense.

## [1.22.0] — 2026-11-24

### Ajouté
- Module « Réseaux avancés » : nouveau chapitre 4.5 « Services réseau sous Linux » (SSH, bastion SSH, OpenVPN/WireGuard, DHCP/DNS/NTP côté Linux, DNSSEC, FTP/NFS/SAMBA, supervision Prometheus/Grafana) avec 15 questions de QCM et 10 cartes mémoire.

## [1.21.0] — 2026-11-24

### Modifié
- Interface plus sobre : les émojis du contenu et de l'interface sont masqués (interrupteur `SHOW_EMOJIS` dans `AnimatedEmoji.tsx`). Les modules sont représentés par une pastille d'initiales. Les messages et pseudos écrits par les étudiants gardent leurs émojis.
- Thème clair par défaut ; Auto et Sombre restent des choix dans les paramètres.

## [1.20.1] — 2026-11-24

### Modifié
- Les filières n'ont plus d'emoji : badge sobre avec le code de la filière (page de présentation, inscription, sélecteur de classe, Explorer). Page de présentation allégée (plus de pastilles flottantes).

## [1.20.0] — 2026-11-24

### Ajouté
- Page de présentation `/bienvenue` avant l'inscription : fonctionnement en 3 étapes, aperçus de la révision et du classement, filières, Battle et avantages. Les nouveaux visiteurs y arrivent d'abord ; les habitués vont droit à la connexion.

## [1.19.0] — 2026-11-24

### Ajouté
- Structure multi-filières : IG, GRH, GBA, GFC, GTL, GC, PLAN, STAT, chacune en années 1 à 3. Seule IG3 se divise en spécialités ARI et AIP. Source unique : `content/cursus.json`.
- Inscription : choix de la filière, de l'année et, pour IG3, de la spécialité. Section « Ma classe » dans les paramètres.
- Un classement par classe (IG1, IG2, IG3, GRH1…), avec sélecteur de classe.
- Page « Explorer » : voir les modules et le classement d'une autre classe. Ses modules s'affichent en aperçu (drapeau `OPEN_OTHER_CLASSES` pour les ouvrir).
- Cinq nouveaux thèmes (émeraude, ambre, rose, ardoise, bordeaux), en clair et en sombre.
- Modules rattachés aux classes par `"cursus": ["GRH2"]` ; validation dans `validate-content`.
- Migration `supabase/migration-cursus.sql` à exécuter une fois.

### Modifié
- La Battle ARI contre AIP ne concerne plus que IG3 ; les autres classes la suivent en spectateurs.
- Les comptes existants restent en IG avec leur année et leur spécialité.

### Corrigé
- Le profil ne contourne plus les refus du serveur en écrivant directement dans Supabase.

## [1.18.0] — 2026-11-23

### Ajouté
- Révision espacée adaptative (type SM-2) : chaque question a son propre intervalle et sa propre facilité. Une erreur la ramène à demain et la rend plus fréquente ; les réussites l'espacent (3, 7 jours, puis ×facilité) jusqu'à la sortie de la file après 60 jours. Même algorithme côté serveur (les anciennes données restent compatibles).
- Accueil : « À réviser aujourd'hui » liste tous les modules concernés (questions et cartes), pas seulement le premier.
- Accueil : « Chapitres à renforcer », calculés d'après la maîtrise estimée par chapitre (lissage pour ne pas conclure sur une seule réponse), avec accès direct au QCM du chapitre.

## [1.17.0] — 2026-11-23

### Ajouté
- Mode sombre complet (bleu nuit / violet nuit, jamais noir pur), pour chaque thème. Choix Auto / Clair / Sombre dans Paramètres > Apparence, et bouton rapide dans l'en-tête. Appliqué avant l'affichage, donc sans flash blanc.

### Corrigé
- Sur ordinateur, la barre latérale recouvrait le début du contenu.
- Les champs de saisie des Paramètres n'avaient aucun style (classe `input` manquante).

## [1.16.0] — 2026-11-23

### Ajouté
- Page « Paramètres » dédiée (`/parametres`), ouverte depuis la roue crantée du profil : compte (pseudo validé, année, filière), taille du texte de lecture, notifications, changement de mot de passe, installation, aide, version et déconnexion avec confirmation.

### Modifié
- Le profil ne contient plus de tiroirs Paramètres et Aide : la ligne « Paramètres » ouvre la nouvelle page.

## [1.15.0] — 2026-11-23

### Ajouté
- Module Bases de données Oracle (3ᵉ année) : formation « Les triggers de A à Z » (9 leçons, 15 exercices) : anatomie, 12 types et ordre d'exécution, :OLD / :NEW / WHEN, journal d'audit, règles métier, ORA-04091 et ORA-04092, gestion (USER_TRIGGERS, ENABLE/DISABLE), INSTEAD OF et trigger composé, défi final.

## [1.14.0] — 2026-11-22

### Ajouté
- Notifications : cloche dans l'en-tête, page « Notifications » (boîte de réception avec lu / non lu) et entrée dans le menu.
- Nouveau module ou nouvelle formation : annonce aux étudiants de l'année concernée (push et boîte de réception).
- Classement : en plus de « X t'a dépassé », notification quand on devient n°1 ou qu'on entre sur le podium.
- Rappels de Nimbo après 24 h sans activité, puis à 3, 7 et 14 jours, jamais la nuit, puis silence jusqu'au retour de l'étudiant.
- Route `/api/cron/tick` protégée par `CRON_SECRET`, appelée chaque heure par un workflow GitHub.

### Modifié
- L'invitation à activer les notifications ne parle plus seulement de messages.

## [1.13.0] — 2026-11-22

### Ajouté
- Module Bases de données Oracle (3ᵉ année) : trois nouvelles formations coachées.
  - « Créer sa base : DDL et contraintes » : types, CREATE TABLE, PRIMARY KEY, FOREIGN KEY, CHECK, ALTER, TRUNCATE et DROP (5 leçons, 16 exercices).
  - « Modifier les données : DML et transactions » : INSERT, UPDATE, DELETE, COMMIT, ROLLBACK, SAVEPOINT (5 leçons, 15 exercices).
  - « Les packages PL/SQL » : spécification et corps, public et privé, variables de session, surcharge (4 leçons, 5 exercices).

## [1.12.0] — 2026-11-22

### Ajouté
- Mot de passe oublié : après le clic sur le lien reçu par e-mail, une fenêtre permet de choisir le nouveau mot de passe (jusque-là, aucun écran ne le permettait).

### Modifié
- Connexion : un appareil déjà utilisé ouvre directement l'écran de connexion, sans l'écran de démarrage ni le diaporama. L'écran de démarrage se passe d'un clic.
- Mot de passe oublié : le message indique maintenant qu'un e-mail est envoyé ; l'ancien texte annonçait à tort un mot de passe par défaut.

## [1.11.0] — 2026-11-22

### Ajouté
- Accueil : carte « Pour bien démarrer » (lire un chapitre, faire un QCM, essayer une formation) pour les nouveaux utilisateurs ; elle disparaît quand les trois étapes sont faites ou après 500 XP.

## [1.10.0] — 2026-11-22

### Modifié
- Lecture d'un chapitre : sur mobile, sommaire « Dans ce chapitre » repliable (jusque-là réservé à l'ordinateur).
- Fin de QCM : boutons « Refaire un QCM », « Autres exercices » et « Retour au cours » ; le message « Bravo champion ! » n'apparaît plus quand le score est sous 50 %.

## [1.9.0] — 2026-11-22

### Modifié
- Page Formations : bloc « Reprendre où tu t'es arrêté », recherche, filtre par statut (en cours, à commencer, terminées), et cartes avec résumé, durée, nombre de leçons et barre de progression.

## [1.8.0] — 2026-11-22

### Modifié
- Page d'un module : trois onglets (Cours, S'entraîner, Formations) au lieu d'une longue page. Le cours s'ouvre par défaut ; l'onglet est conservé dans l'adresse (`?tab=`).

## [1.7.0] — 2026-11-22

### Modifié
- Navigation mobile : l'onglet « Cours » (modules) remplace « Actu », qui passe dans l'en-tête.
- Menu latéral regroupé en trois parties : Apprendre, Communauté, Mon espace.
- Accueil : les révisions à faire passent en premier, puis les modules ; Formations et Battle sont regroupées sous « Découvrir ».

### Corrigé
- Accueil : suppression du faux classement « #5 » et du faux compteur « 14 parcours » (valeurs écrites en dur).

## [1.6.0] — 2026-11-22

### Nouveautés
- Deuxième matière de 2ᵉ année : **Programmation web** (IG2) — 13 chapitres (JavaScript, PHP, formulaires, MySQL avec PDO, ReactJS, Laravel), 119 QCM, 59 cartes mémoire et 3 épreuves : le sujet réel « Session normale 2024-2025 » corrigé et 2 épreuves d'entraînement.
- Formation « Du formulaire à la base de données » (3 leçons).

## [1.5.1] — 2026-11-22

### Corrections
- Administration : les statistiques (étudiants, XP, séries, QCM, cartes) sont maintenant lues dans Supabase quand `SUPABASE_SERVICE_ROLE_KEY` est configurée sur le backend ; elles restaient à 0 car la page ne lisait qu'un fichier local.

## [1.5.0] — 2026-11-21

### Nouveautés
- Première matière de 2ᵉ année : **Bases de données** (IG2) — 14 chapitres (Merise, dépendances fonctionnelles, MCD, passage au relationnel, normalisation, algèbre relationnelle, SQL, injections et privilèges), 136 QCM, 70 cartes mémoire et 5 épreuves ENEAM corrigées (SQL exécuté pour vérification).
- Formation « Réussir les requêtes SQL d'examen » (3 leçons, 9 exercices).
- Ce module n'apparaît que pour les étudiants de 2ᵉ année.

## [1.4.0] — 2026-11-21

### Nouveautés
- Battle hebdomadaire ARI contre AIP séparée par année : chaque étudiant voit la Battle de sa 2ᵉ ou 3ᵉ année, avec son propre historique. Migration Supabase : `frontend/supabase/migration-annee.sql` (à rejouer, elle est sans danger).

## [1.3.0] — 2026-11-21

### Nouveautés
- Années d'études : à l'inscription, l'étudiant choisit sa 2ᵉ ou 3ᵉ année, puis sa filière. Les modules, la recherche, les formations et les résultats suivent son année ; les modules des autres années apparaissent verrouillés (accès payant à venir).
- Classement par année (ARI et AIP mélangés) avec un sélecteur pour consulter l'autre année.
- Profil : l'année est modifiable (passage de 2ᵉ en 3ᵉ année), la filière reste verrouillée.
- Les comptes et modules existants passent en 3ᵉ année. Migration Supabase à exécuter : `frontend/supabase/migration-annee.sql`.

## [1.2.0] — 2026-11-20

### Nouveautés
- Réseaux avancés : formation « Bilan de liaison et calculs radio » (5 leçons : dBm, FSPL, bilan de liaison, Fresnel, pointage).

## [1.1.0] — 2026-11-20

### Nouveautés
- Réseaux avancés : nouvelle « Partie 5 · Réseaux sans fil » (7 chapitres : radio et dBm, architecture Wi-Fi, normes 802.11 Wi-Fi 4 à 7, sous-couche MAC, conception WLAN, sécurité WPA3/802.1X, liaisons longue distance), 168 QCM, 56 cartes mémoire et 3 épreuves corrigées.
- IoT : formations « Choisir une technologie réseau », « Concevoir une solution IoT complète » et « Sécurité IoT ».

## [1.0.0] — 2026-11-20

Première version numérotée : état de la plateforme au 20 novembre 2026.

### Nouveautés
- Modules de cours : Internet des Objets (14 chapitres, 609 QCM), Cryptographie et sécurité informatique (30 chapitres, 120 QCM, 100 cartes, 4 épreuves), Réseaux avancés, Intelligence Artificielle, Administration Linux, Bases de données Oracle, Java SE et POO.
- Formations interactives avec exercices corrigés, indices et prérequis cliquables (réseaux, Linux, SQL Oracle, IA, IoT).
- Recherche plein texte dans les cours (`/` ou Ctrl+K).
- Mode hors ligne : précache de toutes les pages, chapitres, QCM et formations.
- Application installable (PWA) avec notifications push et compteur de messages non lus.
- Bandeau « Nouvelle version disponible » avec bouton Actualiser.
- Duels hebdomadaires, avatars personnalisés, thèmes ARI et AIP.

### Sécurité
- Administration protégée par mot de passe, limites de débit, en-têtes de sécurité, CORS configurable.
