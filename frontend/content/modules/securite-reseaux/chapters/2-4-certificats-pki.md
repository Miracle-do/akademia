## 2.4.1 Le problème que résout le certificat

La signature numérique (2.3) prouve qu'un message provient du détenteur d'une clé privée donnée — mais elle ne prouve **rien sur l'identité** de ce détenteur. Rien n'empêche, en théorie, un attaquant de générer sa propre paire de clés et de prétendre être « le site de l'école ». Le **certificat numérique** répond à ce problème : il **lie une clé publique à une identité**, et ce lien est garanti par un tiers de confiance.

## 2.4.2 L'autorité de certification (AC) et la chaîne de confiance

Une **autorité de certification** (AC) est elle-même munie d'une paire de clés, et d'un certificat — le sien — qu'elle signe avec sa **propre** clé privée : on parle de certificat **auto-signé** (*subject* et *issuer* identiques).

```bash
# L'AC crée sa propre clé et son certificat auto-signé
openssl req -x509 -new -newkey rsa:2048 -nodes -keyout ac.key -out ac.crt -days 365 \
  -subj "/C=BJ/O=ENEAM TP/CN=AC ENEAM TP"

# Un serveur génère sa clé et sa demande de certificat (CSR)
openssl req -new -newkey rsa:2048 -nodes -keyout serveur.key -out serveur.csr \
  -subj "/C=BJ/O=ENEAM TP/CN=paiement.eneam.test"

# L'AC signe la demande : le serveur obtient son certificat
openssl x509 -req -in serveur.csr -CA ac.crt -CAkey ac.key -CAcreateserial -out serveur.crt -days 90 -sha256
```

Un certificat **X.509** contient notamment : un **numéro de série**, l'identité de l'**émetteur** (*issuer*, l'AC qui a signé), une **période de validité**, l'identité du **titulaire** (*subject*), la **clé publique** du titulaire, et l'**algorithme de signature** utilisé par l'AC.

```bash
openssl verify -CAfile ac.crt serveur.crt   # réussit : l'AC est connue et indiquée
openssl verify serveur.crt                  # échoue : aucune AC de confiance fournie
```

:::retenir La chaîne de confiance
Vérifier un certificat ne se fait jamais dans l'absolu : il faut toujours préciser **en quelle AC on a confiance**. Un navigateur dispose d'une liste intégrée d'AC "racines" de confiance ; il valide le certificat d'un site en remontant la **chaîne de certificats** (le certificat du site, signé par une AC intermédiaire, elle-même signée par une AC racine) jusqu'à retrouver l'une de ces AC racines connues. Sans AC de confiance indiquée, aucune vérification n'est possible — n'importe qui a pu signer n'importe quel certificat.
:::

## 2.4.3 Examiner le certificat d'un vrai site

```bash
echo | openssl s_client -connect www.exemple.org:443 -servername www.exemple.org 2>/dev/null \
  | openssl x509 -noout -subject -issuer -dates
```

Cette commande récupère le certificat présenté par un serveur HTTPS réel et en affiche le titulaire, l'émetteur et la période de validité — exactement les champs vus plus haut, mais cette fois pour un certificat public, signé par une AC commerciale reconnue (et non auto-signé comme celui de l'exercice).

:::examen HTTPS : chiffrement hybride en pratique
Une connexion **HTTPS** combine tout ce qui a été vu dans ce chapitre : le serveur présente un **certificat** (2.4) prouvant son identité et contenant sa **clé publique** (2.3) ; le navigateur vérifie la **chaîne de confiance** jusqu'à une AC racine connue ; client et serveur utilisent alors la cryptographie asymétrique pour s'échanger une **clé de session** symétrique ; le reste de la conversation est chiffré en **AES** (2.1), beaucoup plus rapide pour le volume de données échangées. C'est exactement le **chiffrement hybride** évoqué à la fin de la section 2.3.
:::
