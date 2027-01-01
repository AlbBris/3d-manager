# 3D Workshop Manager — V0.1.0

Socle fonctionnel de démonstration de l'atelier d'impression 3D d'Effiat. Code statique, sans dépendance d'exécution ou service payant.

## Lancer
- Décompresser le dossier.
- Dans le dossier, lancer `python3 -m http.server 8080` puis ouvrir `http://localhost:8080`.
- Autre solution : héberger les fichiers du dossier (index.html à la racine) sur un hébergement HTTPS. Ne pas ouvrir index.html directement depuis le système de fichiers : les modules ES requièrent un serveur.
- Sur Safari iPhone, depuis une URL HTTPS, utiliser Partager > Sur l'écran d'accueil. Le manifeste et le service worker sont fournis, mais l'installation iOS et le cache hors connexion doivent encore être vérifiés sur un vrai appareil.

## Ce qui fonctionne
- Navigation responsive, recherche globale, tableau de bord calculé à partir du jeu de données.
- Démonstration séparée du bac à sable vide ; conservation locale, export/restauration JSON contrôlée, réinitialisation explicite.
- Machines : ajout, modification, archivage si aucune tâche active, coût horaire calculé.
- Stocks : lots individuels, localisation, seuils et besoins prévisionnels, correction par pesée, historique des mouvements.
- Clients et demandes : création / édition simple, chiffrage express, état commercial et lecture de l'avancement.
- Planning hebdomadaire et tentatives en lecture de démonstration.
- Paiements, dépenses, indicateurs financiers cumulés et analyse des ventes connues.
- Projets : fiche minimale.

## Limites / étapes à venir
La V0.1 est un **socle de test**, pas une application métier opérationnelle. Aucun serveur distant, compte, contrôle d'accès, stockage de fichiers, lancement réel d'impression ni synchronisation. Ne pas saisir de vraies informations clients ou pièces confidentielles. Les données localStorage ne sont ni chiffrées ni synchronisées. La sauvegarde JSON est manuelle. N'utiliser qu'un onglet modificateur à la fois ; le contrôle de concurrence viendra avec le backend.
Le planning ne permet pas encore de déplacer les tâches. Les tentatives et leur déduction de stock automatique, les articles multiples et les devis ne sont pas encore implémentés. Les dépenses de stock sont indépendantes des entrées en stock dans ce socle : le flux achat → réception → inventaire viendra ultérieurement. Les remboursements, la comptabilité réglementaire et les bilans filtrés restent à faire.
L'architecture cible Supabase sera mise en place seulement après création du projet, mise en sécurité des tables et tests transactionnels ; aucun identifiant ou secret n'est inclus.

## Tests
`npm test`: tests unitaires des calculs et invariants, stockage séparé et rendu initial/navigation via un harnais DOM minimal (pas un navigateur réel).
Voir `docs/ARCHITECTURE.md` et `docs/CHANGELOG.md`.
