## 1.6.1. Pourquoi la thermodynamique

La bioénergétique explique **si** une réaction est possible (thermodynamique) et **comment** la cellule l'alimente en énergie. Elle ne dit rien de la **vitesse** : c'est le rôle des enzymes (cinétique).

## 1.6.2. L'énergie libre

Le **premier principe** : l'énergie se conserve. Le **second principe** : l'entropie (désordre) de l'univers augmente. Pour un système à température et pression constantes, la variation d'**énergie libre de Gibbs** résume les deux :

`ΔG = ΔH − T × ΔS`

- **ΔG < 0** : réaction **exergonique**, spontanée (elle libère de l'énergie utilisable).
- **ΔG > 0** : réaction **endergonique**, non spontanée (elle demande de l'énergie).
- **ΔG = 0** : équilibre.

La valeur dépend des concentrations réelles : `ΔG = ΔG°' + RT × ln Q`, où Q est le rapport produits/réactifs et ΔG°' la variation d'énergie libre dans les conditions standard biochimiques (pH 7, concentrations 1 mol/L). À l'équilibre, `ΔG°' = −RT × ln K'éq`. À 37 °C, RT vaut environ 2,6 kJ/mol.

:::attention ΔG°' ne suffit pas
Une réaction de ΔG°' légèrement positif peut avoir un ΔG négatif dans la cellule si le produit est consommé rapidement par la réaction suivante. Le signe du **ΔG réel** décide du sens, pas celui de ΔG°'.
:::

## 1.6.3. L'ATP, monnaie énergétique

L'ATP (adénosine triphosphate) comporte deux liaisons **phosphoanhydride** riches en énergie. Son hydrolyse en ADP + Pi libère **ΔG°' ≈ −30,5 kJ/mol** (environ −7,3 kcal/mol), et davantage dans les conditions de la cellule. Cette énergie vient de la **répulsion des charges** de la molécule et de la **stabilisation par résonance** des produits.

L'ATP n'est pas une réserve : un adulte en renouvelle quotidiennement une masse comparable à celle de son propre corps. Il est produit et consommé en permanence.

### Le couplage énergétique

Une réaction endergonique est rendue possible en la **couplant** à l'hydrolyse de l'ATP, car les ΔG°' s'additionnent :

| Réaction | ΔG°' (kJ/mol) |
|---|---|
| Glucose + Pi → glucose-6-phosphate + H₂O | +13,8 |
| ATP → ADP + Pi | −30,5 |
| **Glucose + ATP → glucose-6-phosphate + ADP** (hexokinase) | **−16,7** |

D'autres composés à haut potentiel de transfert de phosphate ou d'acyle : phosphoénolpyruvate (−61,9), 1,3-bisphosphoglycérate (−49,3), phosphocréatine (−43,1), acétyl-CoA (thioester, environ −31).

## 1.6.4. Les coenzymes d'oxydoréduction

Beaucoup de voies métaboliques transfèrent des **électrons**. Les coenzymes transportent ces électrons.

| Coenzyme | Forme réduite | Rôle principal |
|---|---|---|
| NAD⁺ (vitamine B3) | NADH | **catabolisme** (alimente la chaîne respiratoire) |
| FAD (vitamine B2) | FADH₂ | catabolisme (cycle de Krebs, β-oxydation) |
| NADP⁺ | NADPH | **anabolisme** (synthèse des lipides, défense antioxydante) |

## 1.6.5. Catabolisme et anabolisme

- Le **catabolisme** dégrade les nutriments pour produire de l'énergie (ATP) et des équivalents réducteurs (NADH, FADH₂). Les voies **convergent** vers quelques intermédiaires.
- L'**anabolisme** construit les molécules complexes. Il **consomme** de l'ATP et du NADPH. Les voies **divergent**.

Le catabolisme des glucides, lipides et protéines se déroule en trois grandes étapes :
1. **Digestion** en monomères (oses, acides gras, acides aminés) ;
2. **Conversion** en un intermédiaire commun, l'**acétyl-CoA** ;
3. **Cycle de Krebs** (dans la matrice mitochondriale) puis **chaîne respiratoire** et phosphorylation oxydative, qui régénère la plus grande part de l'ATP.

| Voie | Localisation |
|---|---|
| Glycolyse | cytosol |
| Synthèse des acides gras | cytosol |
| β-oxydation des acides gras, cycle de Krebs | mitochondrie (matrice) |
| Chaîne respiratoire | membrane interne de la mitochondrie |

Le catabolisme complet d'une molécule de glucose produit environ **30 à 32 ATP** (2 par la glycolyse, le reste par oxydation dans la mitochondrie). Sans oxygène, la glycolyse seule ne fournit que **2 ATP** : le pyruvate est transformé en lactate.

:::exemple Le cyanure
Le cyanure se fixe sur le complexe IV (cytochrome c oxydase) de la chaîne respiratoire. L'oxygène n'est plus utilisé, la production d'ATP s'effondre : les tissus restent privés d'énergie même si le sang est bien oxygéné.
:::

## 1.6.5. Valeur énergétique des nutriments

| Nutriment | Énergie |
|---|---|
| Glucides | 4 kcal/g (17 kJ/g) |
| Protéines | 4 kcal/g (17 kJ/g) |
| Lipides | **9 kcal/g** (37 kJ/g) |
| Alcool | 7 kcal/g |

## 1.6.6. Adaptation du métabolisme

L'organisme alterne entre deux états régulés par les hormones.

- **État nourri** (**insuline**) : captation du glucose (GLUT4 du muscle et du tissu adipeux), **synthèse** de glycogène, de triglycérides et de protéines : on **stocke**.
- **Jeûne** (**glucagon**, adrénaline, cortisol) : **glycogénolyse** hépatique (réserve épuisée en environ 24 heures), **néoglucogenèse** (synthèse de glucose à partir du lactate, des acides aminés et du glycérol), **lipolyse** et production de **corps cétoniques**, utilisés par le cerveau lors d'un jeûne prolongé : on **mobilise**.

:::retenir Deux logiques opposées
Insuline = stocker (anabolisme). Glucagon et adrénaline = mobiliser (catabolisme). Le diabète sucré est un déséquilibre de cette régulation.
:::
