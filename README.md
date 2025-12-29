# MiniProjet

## Description du projet:
## Captures d’écran

![Accueil](screenshots/screen1.png)  
![Liste des personnes](screenshots/screen2.png)  
![Ajout d'une personne](screenshots/screen3.png)

Ce projet est une application web développée avec **JAX-RS (REST API)** côté backend et **JPA/Hibernate** pour la gestion de la base de données.  
Le frontend est réalisé en **HTML, CSS et JavaScript** avec des appels aux endpoints REST via `fetch()`.  

Le projet permet de gérer les **Personnes (Person)** avec les fonctionnalités suivantes :  
- Ajouter une personne avec nom, prénom et autres informations pertinentes  
- Supprimer une personne existante par son ID  
- Modifier les informations d’une personne existante  
- Consulter une personne par son ID ou par son nom  
- Afficher la liste complète des personnes  

Les métadonnées de l’environnement de développement, incluant les dossiers `.metadata/` et `Servers/`, sont incluses pour permettre au professeur de reproduire facilement le projet dans Eclipse/STS.  

Le projet est conçu pour démontrer l’intégration complète d’un backend RESTful avec un frontend web dynamique, en mettant l’accent sur :  
- L’utilisation de **JAX-RS** pour exposer des services REST  
- L’utilisation de **JPA/Hibernate** pour la gestion des entités et la persistance des données  
- La consommation de services REST depuis le frontend avec **JavaScript Fetch API**  
- La séparation claire entre backend et frontend pour faciliter la maintenance et l’extensibilité  

> Le **frontend se trouve dans le dossier `WebContent`** du projet, contenant tous les fichiers HTML, CSS et JavaScript nécessaires à l’interface utilisateur.

> ## Technologies utilisées
- **Java 8 (JDK 1.8)** pour le backend
- **JAX-RS (REST API)** pour exposer les services web
- **JPA / Hibernate** pour la gestion des entités et la persistance des données
- **MySQL** comme base de données
- **HTML, CSS, JavaScript (Fetch API)** pour le frontend
- **Maven** pour la gestion du projet et des dépendances
- **Eclipse / STS** comme IDE de développement  
  - MySQL Connector pour la connexion à la base de données  
  - MySQL Workbench pour la gestion de la base

## Instructions pour exécuter le projet
1. Cloner le repository :
   ```bash
   git clone https://github.com/Elaa-16/MiniProjet.git

## Lien vers la vidéo de démonstration
[Voir la vidéo sur Google Drive](https://drive.google.com/file/d/1WzZXrkgZs9qbQ_x_9tll1SWCGiieKj-I/view?usp=sharing)


