# Architecture et règles V0.1

## Situation actuelle
Application web statique installable, modules ES natifs, CSS responsive. Le modèle local est versionné (`schemaVersion=1`). Les identifiants sont stables, les collections liées entre elles ; le dépôt de données abstrait LocalRepository est l'unique point de lecture/écriture locale. Les mutations passent par une copie, validation des invariants puis sauvegarde.

L'espace démo (jeu entièrement fictif) et le bac à sable vide sont strictement séparés. Une sauvegarde de l'un ne peut pas être importée dans l'autre. La validation vérifie la version, les identifiants non dupliqués, les principales clés étrangères et les équilibres de stock et paiements. Pas de données clients réelles en V0.1.

## Modèle relationnel cible (proposition, non déployée)
Tous les enregistrements métiers portent un `workshop_id` et un identifiant UUID. Les références inter-tables seront contraintes dans le même atelier. Horodatages UTC et fuseau d'affichage configurable. Montants en centimes ou numeric décimal, quantités et taux décimaux à précision documentée.

| Entité | Champs essentiels / relations | Échéance |
|---|---|---|
| workshops, workshop_members | atelier, utilisateur auth, rôle owner/member, droits, devise, fuseau | V0.1 backend |
| printers, printer_profiles | atelier, technologie, dimensions, disponibilité, paramètres, tarif courant | V0.2 |
| storage_locations | atelier, meuble/zone, parent, code stable unique, emplacement | V0.2 |
| materials, inventory_lots | type, référence, unité, tare, quantité d'entrée, prix figé, emplacement, seuil | V0.2 |
| stock_movements | lot, delta signé, origine, version, date, opérateur, idempotency_key unique | V0.2 |
| customers | atelier, coordonnées, archive | V0.4 |
| requests, quotes, quote_versions | client facultatif, source, versions, tarifs instantanés, conditions, statut | V0.4 |
| orders, order_items | client, quote_version, statut commercial indépendant, quantité, prix accepté, livraison | V0.4 |
| projects | catégorie, nom, budget facultatif, aucune vente automatique | V0.3 |
| production_tasks, print_plates | item ou projet, machine, profil, estimation, créneaux, priorité, quantité cible | V0.3 |
| print_attempts | plateau, tentative, état, horaires réels, conformité, instantané des taux, coûts | V0.3 |
| consumptions | tentative + lot, quantité, destination, fiabilité, correction référencée | V0.3 |
| payments | commande, type encaissement/remboursement, montant, date, référence unique | V0.5 |
| expenses | catégorie, investissement/stock/charge, lien achat ou production, date de paiement | V0.5 |
| attachments | objet stockage privé, propriétaire, commande ou projet, métadonnées | V1 |
| stock_reservations, supplier_orders, receptions | besoins, réservation active, achats/réception unique | V1.5 |
| model_versions, products, BOM | bibliothèque versionnée, licences, nomenclatures | V1.5 |
| maintenance_events, quality_checks | machine ou lot, durée, contrôle et trace | V1.5 |

## Sécurité serveur à réaliser avant toute donnée réelle
- Supabase Auth sur comptes permanents, pas de connexion anonyme pour les données atelier.
- RLS sur chaque table exposée ; politiques explicites par appartenance à l'atelier, rôle et action ; USING et WITH CHECK. Pas de logique d'autorisation fondée sur user_metadata.
- Aucun secret service_role dans le client ; accès aux fichiers via bucket privé et politique d'appartenance.
- Les opérations impliquant plusieurs tables doivent être atomiques côté serveur (RPC en invoker lorsque possible), contrôle de version/optimistic locking pour les accès simultanés.
- Révocation des droits publics par défaut et accès Data API explicitement testé. Tests avec deux comptes/ateliers distincts, tests d'accès interdit, audit RLS avant publication.
- Ne pas considérer les contrôles client comme une protection serveur. Pas de migration appliquée dans cette livraison.

Documentation de référence vérifiée : https://supabase.com/docs/guides/database/postgres/row-level-security et https://supabase.com/docs/guides/api/securing-your-api.md.

## Invariants métier
1. Stock physique = somme des mouvements validés. Une réservation n'est pas une consommation.
2. Clôture d'une tentative : transaction unique avec clé d'idempotence, mouvements et coûts instantanés. Une mesure remplace/régularise l'estimation avec écart, jamais double déduction.
3. Conformité : nombre conforme cumulé uniquement ; relance limitée aux pièces manquantes. Une annulation avant lancement ne consomme rien.
4. Occupation machine != temps de main-d'œuvre ; fenêtres autorisées, conflits temporels et compatibilité vérifiés avant confirmation.
5. Argent : CA des commandes livrées indépendant des encaissements ; achats stock et immobilisations ne sont pas à nouveau des charges de production. Les coûts d'échec déjà affectés ne sont pas déduits une deuxième fois.
6. Coûts passés figés ; devise et paramètres tarifaires historisés. Les provisions estimées sont distinctes des pertes réelles.
7. Archivage sans suppression des données référencées. Audit de modification et sauvegarde versionnée.
8. Données de démo sans lien avec les futures données réelles.

## Roadmap
V0.1 socle, navigation, modèle, démonstration et sauvegarde locale (cette livraison).
V0.2 renforcer imprimantes, stocks et emplacements ; créer backend testé.
V0.3 planning éditable, tentatives et déduction atomique.
V0.4 commandes multi-articles, clients et chiffrage versionné.
V0.5 paiements, frais liés, rentabilité approfondie.
V0.6 suivi minimal des projets et fichiers privés associés.
V1.0 intégration, synchronisation, contrôles et les 20 scénarios de validation du cahier des charges.
V1.5 bibliothèque et produits avancés, QR, réservations, planning assisté, devis PDF, maintenance/qualité, rangements graphiques.
V2 connexions aux imprimantes et automatismes sous validation, multi-ateliers.
