# Site AGORA Conseil

Site statique de sept pages, construit sur la charte graphique édition 2026 du cabinet.
Aucune dépendance, aucun outil de build : ce sont des fichiers HTML que le navigateur
ouvre directement. C'est exactement ce que GitHub Pages sait héberger.

> ### Le dossier ne doit jamais être séparé
>
> `index.html` ne sait pas se dessiner tout seul. La mise en forme est dans
> `assets/style.css`, les photos dans `img/`, et les chemins sont relatifs. Un
> `index.html` déplacé ou téléchargé seul s'affiche en texte brut sur fond blanc, avec
> une icône d'image cassée à la place du logo : ce n'est pas une panne, il ne trouve
> simplement plus ses fichiers voisins. Gardez le dossier entier, et ouvrez `index.html`
> depuis l'intérieur.

---

## Ce que contient le dossier

| Fichier / dossier | Rôle |
|---|---|
| `index.html` | Accueil |
| `a-propos.html` | Le cabinet : vision, valeurs, approche, équipe, partenaires |
| `particuliers.html` | Expertise particuliers |
| `chefs-entreprise.html` | Expertise chefs d'entreprise et professions libérales |
| `entreprises.html` | Expertise entreprises |
| `contact.html` | Formulaire et coordonnées des trois bureaux |
| `mentions-legales.html` | Mentions légales et informations réglementaires |
| `404.html` | Page affichée sur une adresse inexistante |
| `assets/style.css` | Toute la mise en forme du site |
| `assets/site.js` | Menu, accordéons, compteurs, apparitions au scroll |
| `img/logo/` | Logo officiel : version inversée, version principale, monogramme SVG |
| `img/team/` | Quinze portraits de l'équipe |
| `img/lieux/` | Photos de Boulogne, Lille et Berck |
| `DOMAINE-plus-tard.txt` | Pense-bête pour l'étape du domaine personnalisé |
| `.nojekyll` | Empêche GitHub de retraiter les fichiers |
| `sitemap.xml`, `robots.txt` | Référencement |

Le dépôt Git est déjà initialisé, sur la branche `main`, avec un premier commit
contenant l'ensemble de ces fichiers.

---

## Étape 1 — Créer le dépôt sur GitHub

Sur [github.com/new](https://github.com/new) :

- **Repository name** : `agora-conseil-site`
- **Visibilité** : *Public* si vous êtes sur un compte GitHub gratuit — Pages ne
  fonctionne sur un dépôt privé qu'avec une offre Pro ou Team.
- **N'ajoutez ni README, ni .gitignore, ni licence** : le dépôt local en contient déjà.

## Étape 2 — Envoyer les fichiers

Dans un Terminal, placez-vous dans ce dossier et exécutez :

```bash
git remote add origin https://github.com/VOTRE-COMPTE/agora-conseil-site.git
git push -u origin main
```

Remplacez `VOTRE-COMPTE` par votre identifiant GitHub. Si le mot de passe est refusé,
c'est normal : GitHub demande un *personal access token* et non votre mot de passe.
Créez-le dans **Settings → Developer settings → Personal access tokens → Tokens
(classic)**, en cochant la case `repo`, puis collez-le à la place du mot de passe.

## Étape 3 — Activer GitHub Pages

Dans le dépôt : **Settings → Pages**.

- *Source* : **Deploy from a branch**
- *Branch* : **main**, dossier **/ (root)** — puis **Save**

Deux à trois minutes plus tard, le site s'affiche sur
`https://VOTRE-COMPTE.github.io/agora-conseil-site/`.

**Arrêtez-vous là pour regarder le site.** Rien n'a bougé sur agora-conseil.com : le
site actuel tourne toujours, votre messagerie aussi. Vous pouvez envoyer ce lien à vos
associés, le consulter sur votre téléphone, et décider ensuite.

Les étapes 4 à 6 ne concernent que le remplacement du site en production. Elles sont à
faire seulement quand la maquette est validée.

## Étape 4 — Déclarer le domaine dans GitHub

Toujours dans **Settings → Pages**, champ **Custom domain** : saisissez
`www.agora-conseil.com`, puis **Save**. GitHub ajoute alors tout seul un fichier `CNAME`
au dépôt — vous n'avez pas à le créer à la main.

Faites-le **avant** l'étape 5. Dans l'autre ordre, quelqu'un pourrait revendiquer
votre sous-domaine sur son propre dépôt.

## Étape 5 — Modifier les DNS chez OVH

Espace client OVH → **Noms de domaine** → `agora-conseil.com` → onglet **Zone DNS**.

**Enregistrement CNAME** pour le `www` — modifiez l'existant plutôt que d'en créer un :

| Type | Sous-domaine | Cible |
|---|---|---|
| `CNAME` | `www` | `VOTRE-COMPTE.github.io.` |

Le point final fait partie de la valeur.

**Enregistrements A** pour le domaine nu, afin que `agora-conseil.com` sans `www`
redirige aussi. Supprimez les enregistrements A existants qui pointent vers OVH,
puis créez ces quatre lignes :

| Type | Sous-domaine | Cible |
|---|---|---|
| `A` | *(vide)* | `185.199.108.153` |
| `A` | *(vide)* | `185.199.109.153` |
| `A` | *(vide)* | `185.199.110.153` |
| `A` | *(vide)* | `185.199.111.153` |

> ### À ne pas toucher : les enregistrements MX
>
> Les lignes de type `MX` gouvernent votre messagerie. Si vous les supprimez,
> `contact@agora-conseil.com` cesse de recevoir du courrier. Les enregistrements
> `TXT` de type SPF et DKIM sont également liés aux e-mails : laissez-les en place.
> Ne modifiez que les `A` et le `CNAME` du `www`.

## Étape 6 — Forcer le HTTPS

Comptez de deux à vingt-quatre heures de propagation DNS. Revenez ensuite dans
**Settings → Pages** et cochez **Enforce HTTPS**. La case reste grisée jusqu'à ce que
GitHub ait émis le certificat : c'est normal, il suffit d'attendre.

---

## Modifier le site plus tard

Éditez le fichier concerné, puis :

```bash
git add -A
git commit -m "Description de la modification"
git push
```

La mise en ligne prend une à deux minutes. Attention : l'en-tête et le pied de page
sont recopiés dans les sept fichiers. Une modification du menu ou du pied de page doit
donc être répétée dans chacun d'eux.

---

## Ce qui reste à compléter

**Le formulaire de contact n'envoie rien.** GitHub Pages ne sait servir que des
fichiers, il ne peut pas traiter un envoi de formulaire. Trois options :

- Un service tiers gratuit (Formspree, Tally, Web3Forms) : une ligne à changer dans
  l'attribut `action` du formulaire, dans `contact.html`.
- Remplacer le formulaire par un lien `mailto:`.
- Le laisser en démonstration, les visiteurs disposant du téléphone et de l'adresse
  e-mail juste à côté.

**Trois mentions réglementaires portent la marque `[à compléter]`** dans le pied de page
et dans `mentions-legales.html` : le numéro ORIAS, l'adresse du médiateur et le nom de
l'association agréée par l'AMF. Ces trous existent déjà sur le site actuel.

**Les logos des douze partenaires sont affichés en texte**, faute de disposer des
fichiers image. La structure d'accueil est prête dans le bloc `.partners`.

**Le logo est extrait de la charte graphique** (`img/logo/`). Le bloc typographique
« AGORA conseil » n'est jamais recomposé en Poppins, la charte l'interdisant. Si vous
disposez du fichier vectoriel d'origine en SVG ou en EPS, il remplacera avantageusement
les PNG actuels : une seule ligne à changer dans les huit fichiers HTML. Le monogramme
seul, lui, est en SVG (`img/logo/monogramme.svg`), sa géométrie ayant été relevée sur la
charte au pixel près.

**Aucune mesure d'audience n'est installée.** Votre site actuel utilise Google Tag
Manager (conteneur `GTM-KL2WL7KX`) ; le code n'a pas été repris, et son ajout suppose
un bandeau de consentement aux cookies conforme au RGPD.
