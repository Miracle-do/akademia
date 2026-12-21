## 1.1.1. À quoi sert la respiration

Le système respiratoire apporte l'oxygène (O₂) aux tissus et élimine le dioxyde de carbone (CO₂). On distingue quatre étapes : la **ventilation** (renouvellement de l'air dans les poumons), la **diffusion** des gaz à travers la membrane alvéolo-capillaire, le **transport** par le sang, et la **respiration cellulaire** dans les tissus. Une anomalie à n'importe quelle étape peut provoquer une hypoxémie (O₂ trop bas dans le sang artériel).

:::retenir Les 4 étapes
Ventilation → diffusion → transport sanguin → utilisation tissulaire. Pour un cas clinique, demande-toi toujours : à quelle étape est le problème ?
:::

## 1.1.2. Volumes et capacités pulmonaires

La **spirométrie** mesure les volumes d'air mobilisés. Les valeurs ci-dessous sont des ordres de grandeur chez un adulte jeune en bonne santé ; elles varient avec la taille, l'âge et le sexe.

| Grandeur | Définition | Ordre de grandeur |
|---|---|---|
| **VT** (volume courant) | Air échangé à chaque cycle au repos | 0,5 L |
| **VRI** (volume de réserve inspiratoire) | Air inspirable en plus après une inspiration normale | 3,0 L |
| **VRE** (volume de réserve expiratoire) | Air expirable en plus après une expiration normale | 1,2 L |
| **VR** (volume résiduel) | Air qui reste après une expiration maximale | 1,2 L |
| **CV** (capacité vitale) | VT + VRI + VRE | 4,7 L |
| **CRF** (capacité résiduelle fonctionnelle) | VRE + VR, volume au repos en fin d'expiration | 2,4 L |
| **CPT** (capacité pulmonaire totale) | CV + VR | environ 6 L |

![Spirogramme : volumes et capacités pulmonaires](/figures/physiologie-med1/spirogramme.svg)

:::attention Le volume résiduel
Le VR ne se mesure **pas** par spirométrie simple, puisque cet air ne sort jamais du poumon. Il faut une méthode de dilution de gaz (hélium) ou la pléthysmographie corporelle. Donc la CRF et la CPT, qui contiennent le VR, ne se mesurent pas non plus par spirométrie simple.
:::

### Volumes dynamiques

Le **VEMS** est le volume expiré pendant la première seconde d'une expiration forcée. On le compare à la capacité vitale forcée (CVF) avec le **rapport de Tiffeneau**, VEMS/CVF.

- **Syndrome obstructif** (asthme, BPCO) : les bronches sont rétrécies, l'air sort mal. Le VEMS baisse plus que la CVF, donc le rapport est abaissé (en pratique inférieur à 0,70). Le VR et la CRF augmentent (distension).
- **Syndrome restrictif** (fibrose pulmonaire, déformation thoracique) : les poumons se remplissent mal. La CPT baisse, et le rapport VEMS/CVF reste normal ou augmente.

## 1.1.3. Ventilation minute et espace mort

La **ventilation minute** est le volume d'air mobilisé par minute : VE = VT × fréquence respiratoire. Au repos : 0,5 L × 12 cycles/min = 6 L/min.

Mais tout l'air inspiré n'atteint pas les alvéoles. Le **volume de l'espace mort anatomique** (nez, pharynx, trachée, bronches) est d'environ 150 mL et ne participe pas aux échanges. La **ventilation alvéolaire**, seule utile, vaut donc :

`VA = (VT − VD) × fréquence = (500 − 150) × 12 = 4 200 mL/min`

:::exemple Respirer vite et superficiellement
Un patient respire à 24 cycles/min avec VT = 250 mL. Sa ventilation minute est de 6 L/min, comme au repos normal. Mais VA = (250 − 150) × 24 = 2 400 mL/min : près de moitié moins. Respirer lentement et profondément est plus efficace que vite et superficiellement, à ventilation minute égale.
:::

## 1.1.4. Mécanique ventilatoire

**Inspiration** : active. Le diaphragme (nerf phrénique, racines C3-C5) se contracte et s'abaisse ; les muscles intercostaux externes soulèvent les côtes. Le volume du thorax augmente, la pression pleurale devient plus négative, la pression alvéolaire passe sous la pression atmosphérique (environ −1 cmH₂O) et l'air entre.

**Expiration** au repos : passive, grâce à la rétraction élastique du poumon. Elle devient active à l'effort ou dans l'obstruction (muscles abdominaux, intercostaux internes).

La **pression pleurale** est négative au repos (environ −5 cmH₂O en fin d'expiration), ce qui maintient le poumon plaqué contre la paroi. Un pneumothorax fait entrer de l'air dans la plèvre : la dépression disparaît et le poumon se rétracte.

### Compliance et surfactant

La **compliance** mesure la facilité avec laquelle le poumon se distend (variation de volume pour une variation de pression). Elle diminue dans la fibrose.

Les alvéoles tapissées d'eau auraient tendance à se collaber à cause de la **tension superficielle** (loi de Laplace : P = 2T/r, plus le rayon est petit, plus la pression de collapsus est forte). Le **surfactant**, sécrété par les pneumocytes de type II, diminue cette tension et stabilise les alvéoles de petite taille.

:::examen Détresse respiratoire du nouveau-né
Chez le prématuré, le surfactant est insuffisant : les alvéoles se collabent à chaque expiration, d'où la maladie des membranes hyalines. Le risque diminue avec l'âge gestationnel ; une corticothérapie anténatale accélère la maturation pulmonaire.
:::

## 1.1.5. Pressions partielles et diffusion des gaz

L'air sec contient 21 % d'O₂. À la pression atmosphérique de 760 mmHg, la PO₂ de l'air ambiant est de 760 × 0,21 ≈ 160 mmHg. Dans les voies aériennes, l'air est saturé en vapeur d'eau (47 mmHg à 37 °C) : la PO₂ inspirée vaut (760 − 47) × 0,21 ≈ 150 mmHg.

Dans l'alvéole, la PO₂ baisse encore car l'O₂ est consommé et le CO₂ ajouté. L'**équation des gaz alvéolaires** simplifiée donne :

`PAO₂ = PIO₂ − PaCO₂ / R = 150 − 40 / 0,8 = 100 mmHg` (R, quotient respiratoire, vaut environ 0,8)

| Gaz (mmHg) | Alvéole | Sang artériel | Sang veineux mêlé |
|---|---|---|---|
| PO₂ | 100 | environ 95-100 | 40 |
| PCO₂ | 40 | 40 | 46 |

La diffusion suit la **loi de Fick** : le débit de gaz est proportionnel à la surface d'échange, à la différence de pression partielle et à la solubilité du gaz, et inversement proportionnel à l'épaisseur de la membrane. Le CO₂ diffuse environ 20 fois plus facilement que l'O₂ car il est beaucoup plus soluble. Conséquence : un trouble de la diffusion (épaississement de la membrane, œdème, fibrose) donne d'abord une **hypoxémie**, et l'hypercapnie vient plus tard.

:::retenir Diffusion
Surface ↓, épaisseur ↑ ou gradient ↓ : l'O₂ passe mal. Le CO₂, très soluble, est le dernier touché.
:::

## 1.1.6. Transport de l'oxygène

L'O₂ est transporté sous deux formes :

- **dissous** dans le plasma : très peu, environ 0,3 mL pour 100 mL de sang (0,003 mL par mmHg de PaO₂) ;
- **lié à l'hémoglobine** (Hb) : 1 g d'Hb peut fixer 1,34 mL d'O₂.

Le **contenu artériel en O₂** est donc :

`CaO₂ = (1,34 × Hb × SaO₂) + (0,003 × PaO₂)`

Avec Hb = 15 g/dL, SaO₂ = 98 % et PaO₂ = 100 mmHg : (1,34 × 15 × 0,98) + 0,3 ≈ 20 mL/dL. Presque tout vient de l'hémoglobine : une **anémie** diminue le contenu en O₂ alors que la PaO₂ reste normale.

### La courbe de dissociation de l'hémoglobine

Le lien entre PaO₂ et saturation a la forme d'un **S** (coopérativité : la fixation d'une molécule d'O₂ facilite celle des suivantes).

![Courbe de dissociation de l'oxyhémoglobine](/figures/physiologie-med1/courbe-hemoglobine.svg)

- Le plateau (PO₂ > 60 mmHg) protège : la saturation reste proche de 90 % ou plus même si la PO₂ baisse un peu.
- La pente raide (PO₂ entre 20 et 60 mmHg) libère beaucoup d'O₂ dans les tissus pour une faible baisse de pression.
- La **P50** (PO₂ pour 50 % de saturation) est d'environ 27 mmHg.

**Déviation vers la droite** (affinité diminuée, P50 augmentée, l'O₂ est mieux cédé aux tissus) : hausse de la PCO₂, baisse du pH (effet **Bohr**), hausse de la température, hausse du **2,3-DPG** (effort, altitude, anémie chronique).
**Déviation vers la gauche** (affinité augmentée) : baisse de la PCO₂, hausse du pH, baisse de la température, baisse du 2,3-DPG. L'hémoglobine fœtale (HbF) a une affinité plus élevée que l'HbA, ce qui favorise le passage de l'O₂ de la mère au fœtus.

:::attention Intoxication au monoxyde de carbone
Le CO se fixe à l'hémoglobine avec une affinité environ 200 fois supérieure à celle de l'O₂ et décale la courbe vers la gauche. Il réduit le contenu en O₂ sans modifier la PaO₂. Un oxymètre de pouls standard ne distingue pas la carboxyhémoglobine de l'oxyhémoglobine et peut donc afficher une SpO₂ faussement normale : il faut un dosage de la COHb (co-oxymétrie).
:::

## 1.1.7. Transport du dioxyde de carbone

Le CO₂ est transporté sous trois formes :

1. **Bicarbonates** (HCO₃⁻), environ 70 % : dans le globule rouge, l'**anhydrase carbonique** catalyse CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻. Le bicarbonate sort de la cellule en échange de chlorure (échange chlorure-bicarbonate).
2. **Carbhémoglobine** (fixé sur les groupements aminés de la globine), environ 23 %.
3. **Dissous**, environ 7 %.

L'effet **Haldane** décrit le fait que le sang désoxygéné transporte plus de CO₂ : dans les tissus, l'O₂ quitte l'hémoglobine, qui fixe alors plus facilement le CO₂ et les H⁺.

## 1.1.8. Rapport ventilation/perfusion

Pour que l'échange soit efficace, l'air et le sang doivent arriver au même endroit. Le rapport **V/Q** global est d'environ 0,8 (VA 4,2 L/min pour un débit cardiaque de 5 L/min). Il varie dans le poumon debout : plus élevé au sommet (peu de sang), plus bas à la base (beaucoup de sang).

| Situation | V/Q | Exemple | Effet de l'oxygène |
|---|---|---|---|
| Espace mort | tend vers l'infini | embolie pulmonaire | corrige en partie |
| Normal | environ 0,8 | | |
| **Shunt** | 0 | pneumonie lobaire, atélectasie, communication droite-gauche | **peu corrigé** |

La **vasoconstriction hypoxique** réduit la perfusion des zones mal ventilées : le sang est réorienté vers les zones bien ventilées.

:::examen Shunt contre trouble de diffusion
Dans un shunt vrai, donner de l'oxygène pur n'améliore presque pas la PaO₂ : le sang qui passe par des alvéoles non ventilées ne peut pas se charger en O₂. Dans un trouble de diffusion ou un déséquilibre V/Q modéré, l'oxygène corrige l'hypoxémie.
:::

## 1.1.9. Régulation de la respiration

Le rythme de base est produit dans le **tronc cérébral** (bulbe : groupes respiratoires dorsal et ventral, complexe de pré-Bötzinger ; protubérance : centre pneumotaxique). Il est modulé par des **chémorécepteurs** :

- **centraux** (bulbe) : sensibles aux H⁺ du liquide cérébro-spinal, donc indirectement à la PaCO₂, qui traverse la barrière hémato-encéphalique. Ce sont les principaux régulateurs au quotidien ;
- **périphériques** (corps carotidiens, nerf glossopharyngien IX ; corps aortiques, nerf vague X) : répondent à une baisse de la PaO₂ (surtout sous 60 mmHg), à une hausse de la PaCO₂ et à une baisse du pH.

Une hausse de PaCO₂ augmente fortement la ventilation. Chez certains patients ayant une hypercapnie chronique (BPCO sévère), la réponse au CO₂ s'émousse et l'oxygénothérapie doit être titrée avec prudence (cible habituelle de SpO₂ de 88-92 %).

## 1.1.10. Équilibre acido-basique, l'essentiel

L'équation de Henderson-Hasselbalch relie pH, bicarbonates et CO₂ :

`pH = 6,1 + log ( [HCO₃⁻] / (0,03 × PCO₂) )`

Avec [HCO₃⁻] = 24 mmol/L et PCO₂ = 40 mmHg : 24 / (0,03 × 40) = 20, log 20 ≈ 1,3, d'où pH ≈ 7,40.

| Trouble | pH | PaCO₂ | HCO₃⁻ | Cause typique |
|---|---|---|---|---|
| Acidose respiratoire | ↓ | ↑ | ↗ (compensation lente) | hypoventilation, BPCO |
| Alcalose respiratoire | ↑ | ↓ | ↘ | hyperventilation, anxiété, altitude |
| Acidose métabolique | ↓ | ↘ (compensation rapide) | ↓ | diabète décompensé, diarrhée |
| Alcalose métabolique | ↑ | ↗ | ↑ | vomissements |

Le poumon compense en quelques minutes en changeant la ventilation ; le rein compense en plusieurs jours.
