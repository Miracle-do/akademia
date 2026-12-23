## 1.5.1. Les enzymes, catalyseurs du vivant

Une **enzyme** est un catalyseur biologique, presque toujours une protéine. Elle **accélère** une réaction en **abaissant son énergie d'activation**, sans modifier ni le ΔG de la réaction ni son **équilibre**, et sans être consommée. Elle agit dans des conditions douces (37 °C, pH proche de 7), avec une **grande spécificité** et une efficacité très élevée.

Le substrat se fixe sur le **site actif** pour former le complexe enzyme-substrat (ES) :

`E + S ⇌ ES → E + P`

La fixation repose sur des liaisons faibles et sur une complémentarité entre le site actif et le substrat, surtout avec l'**état de transition**, ce qui stabilise ce dernier.

## 1.5.2. La cinétique michaélienne

Pour une concentration d'enzyme fixée, la vitesse initiale v dépend de la concentration en substrat [S] selon l'équation de **Michaelis-Menten** :

`v = Vmax × [S] / (Km + [S])`

- **Vmax** : vitesse maximale, atteinte quand toute l'enzyme est saturée. Elle est proportionnelle à la quantité d'enzyme : **Vmax = kcat × [E]total** (kcat : nombre de cycles catalytiques par seconde, ou constante catalytique).
- **Km** : concentration en substrat pour laquelle **v = Vmax/2**. C'est un indicateur d'**affinité inverse** : plus Km est petit, plus l'enzyme est affine pour son substrat.

Quand [S] ≪ Km, la vitesse est proportionnelle à [S] (ordre 1). Quand [S] ≫ Km, elle plafonne à Vmax (ordre 0).

![Cinétique de Michaelis-Menten et double inverse](/figures/biochimie-med1/michaelis-menten.svg)

La **représentation en double inverse de Lineweaver-Burk** transforme l'hyperbole en droite :

`1/v = (Km / Vmax) × (1/[S]) + 1/Vmax`

L'ordonnée à l'origine vaut 1/Vmax et l'abscisse à l'origine vaut −1/Km.

:::exemple Calcul rapide
Une enzyme a Vmax = 100 µmol/min et Km = 2 mmol/L. À [S] = 2 mmol/L, v = Vmax/2 = 50 µmol/min. À [S] = 18 mmol/L : v = 100 × 18 / (2 + 18) = 90 µmol/min.
:::

## 1.5.3. Facteurs influençant l'activité

- **pH** : chaque enzyme a un pH optimal (pepsine : environ 2 ; trypsine : environ 8). Il modifie l'ionisation des acides aminés du site actif.
- **Température** : la vitesse augmente (loi d'Arrhenius) jusqu'à un optimum (environ 37 °C), puis l'enzyme se dénature.
- **Cofacteurs** : ions métalliques (Mg²⁺, Zn²⁺) ou **coenzymes**, souvent dérivés de vitamines : NAD⁺ (vitamine B3), FAD (B2), coenzyme A (B5), phosphate de pyridoxal (B6).
- **Inhibiteurs et activateurs**.

## 1.5.4. Les inhibiteurs

| Type | Mécanisme | Km | Vmax | Levée par ↑[S] ? |
|---|---|---|---|---|
| **Compétitif** | l'inhibiteur ressemble au substrat et occupe le site actif | **augmente** | inchangée | **oui** |
| **Non compétitif** | se fixe ailleurs, diminue le nombre d'enzymes actives | inchangé | **diminue** | non |
| **Irréversible** | liaison covalente, l'enzyme est détruite | | diminue | non |

Exemples utiles en médecine : les **statines** (inhibiteurs compétitifs de l'HMG-CoA réductase), le **méthotrexate** (inhibiteur compétitif de la dihydrofolate réductase), l'**aspirine** (acétylation irréversible de la cyclo-oxygénase), la **pénicilline** (inhibition irréversible de la transpeptidase de la paroi bactérienne), les **insecticides organophosphorés** (inhibition irréversible de l'acétylcholinestérase).

:::retenir Lire un double inverse
Compétitif : les droites se croisent sur l'axe des ordonnées (même Vmax). Non compétitif : elles se croisent sur l'axe des abscisses (même Km).
:::

## 1.5.5. Classification

La classification internationale (numéro **EC**) distingue 6 classes selon la réaction catalysée :

| Classe | Réaction | Exemple |
|---|---|---|
| 1. Oxydoréductases | transfert d'électrons | lactate déshydrogénase (NAD⁺) |
| 2. Transférases | transfert d'un groupe | alanine aminotransférase (ALAT), coenzyme PLP |
| 3. Hydrolases | coupure par l'eau | trypsine, amylase, lipase |
| 4. Lyases | coupure sans eau ni oxydation | anhydrase carbonique, aldolase |
| 5. Isomérases | isomérisation | phosphoglucose isomérase |
| 6. Ligases (synthétases) | union de deux molécules avec ATP | glutamine synthétase |

## 1.5.6. Régulation des enzymes

- **Quantité d'enzyme** : régulation de l'expression des gènes.
- **Enzymes allostériques** : oligomères, courbe **sigmoïde** (non michaélienne). Un effecteur se fixe sur un site distinct du site actif et fait passer l'enzyme d'un état **tendu (T, peu actif)** à un état **relâché (R, actif)**, ou l'inverse.
- **Rétro-inhibition** : le produit final d'une voie inhibe la première enzyme spécifique de la voie.
- **Modification covalente** réversible, surtout par **phosphorylation** (kinases, phosphatases) : le contrôle hormonal (adrénaline, glucagon, insuline) passe souvent par là.
- **Protéolyse limitée** : une enzyme est synthétisée sous forme inactive (**zymogène**) puis activée : trypsinogène → trypsine (par l'entérokinase), enzymes de la coagulation.
- **Isoenzymes** : formes différentes catalysant la même réaction, avec des propriétés ou une distribution différentes (LDH à cinq isoformes, CK).

## 1.5.7. Les enzymes en biologie médicale

Une enzyme dosée dans le sang témoigne d'une **lésion cellulaire** qui la libère, ou d'une **cholestase**.

| Enzyme | Orientation |
|---|---|
| **ASAT, ALAT** | cytolyse hépatique (l'ALAT est plus spécifique du foie) |
| **CK-MB**, troponines | atteinte du myocarde (les troponines sont aujourd'hui préférées) |
| **Amylase, lipase** | pancréatite aiguë (la lipase est plus spécifique) |
| **Phosphatases alcalines, γ-GT** | cholestase ; la γ-GT s'élève aussi en cas d'alcoolisme |

L'**activité enzymatique** se mesure en unités internationales (UI) : 1 UI transforme 1 µmol de substrat par minute. Dans le système international, l'unité est le **katal** (1 mole par seconde) : 1 UI vaut environ 16,7 nkat. Pour que la vitesse mesurée soit proportionnelle à la quantité d'enzyme, on travaille avec [S] ≫ Km.
