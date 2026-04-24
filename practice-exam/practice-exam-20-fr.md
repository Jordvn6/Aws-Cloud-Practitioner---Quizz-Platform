---
layout: exam
---

# Examen Pratique 20

1. Quel service AWS aide à identifier les activités malveillantes ou non autorisées dans les comptes et charges de travail AWS ?
    - A. Amazon Rekognition
    - B. AWS Trusted Advisor
    - C. Amazon GuardDuty
    - D. Amazon CloudWatch

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: C

    </details>

2. Une entreprise souhaite essayer une solution e-commerce tierce avant de décider de l'utiliser à long terme. <br/> Quel service ou outil AWS soutiendra cet effort ?
    - A. AWS Marketplace
    - B. AWS Partner Network (APN)
    - C. AWS Managed Services
    - D. AWS Service Catalog

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: A

    </details>

3. Quel service AWS est une base de données NoSQL gérée ?
    - A. Amazon Redshift
    - B. Amazon DynamoDB
    - C. Amazon Aurora
    - D. Amazon RDS for MariaDB

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

4. Quel service AWS doit être utilisé pour créer une alarme de facturation ?
    - A. AWS Trusted Advisor
    - B. AWS CloudTrail
    - C. Amazon CloudWatch
    - D. Amazon QuickSight

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: C

    </details>

5. Une entreprise héberge une application web dans un conteneur Docker sur Amazon EC2. <br/> AWS est responsable de laquelle des tâches suivantes ?
    - A. Mettre à l'échelle l'application web et les services développés avec Docker
    - B. Provisionner ou planifier des conteneurs pour les exécuter sur des clusters et maintenir leur disponibilité
    - C. Effectuer la maintenance matérielle dans les installations AWS qui exécutent le Cloud AWS
    - D. Gérer le système d'exploitation invité, y compris les mises à jour et les correctifs de sécurité

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: C

    </details>

6. Des utilisateurs signalent de la latence lors de la connexion à un site web avec une clientèle mondiale. <br/> Quel service AWS améliorera l'expérience client en réduisant la latence ?
    - A. Amazon CloudFront
    - B. AWS Direct Connect
    - C. Amazon EC2 Auto Scaling
    - D. AWS Transit Gateway

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: A

    </details>

7. Quelles actions représentent les meilleures pratiques pour l'utilisation d'AWS IAM ? (Choisissez deux.)
    - A. Configurer une politique de mot de passe robuste
    - B. Partager les informations d'identification de sécurité entre les utilisateurs de comptes AWS qui se trouvent dans la même région
    - C. Utiliser des clés d'accès pour se connecter à la console AWS Management
    - D. Faire pivoter régulièrement les clés d'accès
    - E. Éviter d'utiliser des rôles IAM pour déléguer des autorisations

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: AD

    </details>

8. Quelle fonctionnalité ou quel service AWS peut être utilisé pour capturer des informations sur le trafic entrant et sortant dans une infrastructure Amazon VPC ?
    - A. AWS Config
    - B. VPC Flow Logs
    - C. AWS Trusted Advisor
    - D. AWS CloudTrail

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

9. Une entreprise souhaite utiliser un service AWS pour surveiller l'état des points de terminaison d'application, avec la possibilité de router le trafic vers des points de terminaison régionaux sains pour améliorer la disponibilité. <br/> Quel service répondra à ces exigences ?
    - A. Amazon Inspector
    - B. Amazon CloudWatch
    - C. AWS Global Accelerator
    - D. Amazon CloudFront

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: C

    </details>

10. Selon le AWS Well-Architected Framework, quelles étapes de gestion des changements doivent être prises pour atteindre la fiabilité dans le Cloud AWS ? (Choisissez deux.)
    - A. Utiliser AWS Config pour générer un inventaire des ressources AWS
    - B. Utiliser des limites de service pour empêcher les utilisateurs de créer ou de modifier des ressources AWS
    - C. Utiliser AWS CloudTrail pour enregistrer les appels API AWS dans un fichier journal d'audit
    - D. Utiliser AWS Certificate Manager pour mettre sur liste blanche les ressources et services AWS approuvés
    - E. Utiliser Amazon GuardDuty pour valider les modifications de configuration apportées aux ressources AWS

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: AC

    </details>

11. Quel service peut être utilisé pour surveiller et recevoir des alertes pour les événements de connexion à la console AWS Management par l'utilisateur racine du compte AWS ?
    - A. Amazon CloudWatch
    - B. AWS Config
    - C. AWS Trusted Advisor
    - D. AWS IAM

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: A

    </details>

12. Quel principe de conception doit être pris en compte lors de la conception d'une architecture dans le Cloud AWS ?
    - A. Considérer les serveurs comme des ressources non jetables
    - B. Utiliser l'intégration synchrone des services
    - C. Concevoir des composants à couplage faible
    - D. Implémenter les règles les moins permissives pour les groupes de sécurité

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: C

    </details>

13. Quels services AWS peuvent être utilisés pour déplacer des données des centres de données sur site vers AWS ? (Choisissez deux.)
    - A. AWS Snowball
    - B. AWS Lambda
    - C. AWS ElastiCache
    - D. AWS Database Migration Service (AWS DMS)
    - E. Amazon API Gateway

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: AD

    </details>

14. Une charge de travail par lots prend 5 heures à terminer sur une instance Amazon EC2. La quantité de données à traiter double chaque mois et le temps de traitement est proportionnel. <br/> Quelle est la meilleure architecture cloud pour faire face à cette demande en constante augmentation ?
    - A. Exécuter l'application sur une instance EC2 de plus grande taille
    - B. Passer à une famille d'instances EC2 qui correspond mieux aux exigences de traitement par lots
    - C. Distribuer l'application sur plusieurs instances EC2 et exécuter la charge de travail en parallèle
    - D. Exécuter l'application sur une instance EC2 bare metal

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: C

    </details>

15. Chaque département d'une entreprise possède son propre compte AWS indépendant et sa propre méthode de paiement. La nouvelle direction souhaite centraliser la gouvernance départementale et consolider les paiements. <br/> Comment y parvenir en utilisant les services ou fonctionnalités AWS ?
    - A. Transmettre des factures mensuelles pour chaque compte, puis créer des rôles IAM pour permettre l'accès inter-comptes
    - B. Créer un nouveau compte AWS, puis configurer AWS Organizations et inviter tous les comptes existants à rejoindre
    - C. Configurer AWS Organizations dans chacun des comptes existants, puis lier tous les comptes ensemble
    - D. Utiliser Cost Explorer pour combiner les coûts de tous les comptes, puis répliquer les politiques IAM entre les comptes

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

16. La capacité à mettre à l'échelle horizontalement les instances Amazon EC2 en fonction de la demande est un exemple de quel concept dans la proposition de valeur du Cloud AWS ?
    - A. Économies d'échelle
    - B. Élasticité
    - C. Haute disponibilité
    - D. Agilité

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

17. Un site e-commerce anticipe une forte augmentation du trafic web pour deux prochaines périodes de shopping très populaires. <br/> Quel service ou fonctionnalité AWS peut être configuré pour ajuster dynamiquement les ressources afin de répondre à ce changement de demande ?
    - A. AWS CloudTrail
    - B. Amazon EC2 Auto Scaling
    - C. Amazon Forecast
    - D. AWS Config

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

18. Quel service AWS permet aux utilisateurs de se connecter de manière sécurisée aux ressources AWS via l'internet public ?
    - A. Amazon VPC peering
    - B. AWS Direct Connect
    - C. AWS VPN
    - D. Amazon Pinpoint

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: C

    </details>

19. Quel outil est utilisé pour prévoir les dépenses AWS ?
    - A. AWS Trusted Advisor
    - B. AWS Organizations
    - C. Cost Explorer
    - D. Amazon Inspector

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: C

    </details>

20. Une entreprise exploite un site e-commerce hébergé en Europe. Pour diminuer la latence pour les utilisateurs qui accèdent au site web depuis d'autres parties du monde, l'entreprise souhaite mettre en cache le contenu statique fréquemment consulté plus près des utilisateurs. <br/> Quel service AWS répondra à ces exigences ?
    - A. Amazon ElastiCache
    - B. Amazon CloudFront
    - C. Amazon Elastic File System (Amazon EFS)
    - D. Amazon Elastic Block Store (Amazon EBS)

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

21. Lequel des éléments suivants est un composant de l'infrastructure mondiale AWS ?
    - A. Amazon Alexa
    - B. Régions AWS
    - C. Amazon Lightsail
    - D. AWS Organizations

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

22. Quel service AWS aidera les utilisateurs à déterminer si une application exécutée sur une instance Amazon EC2 dispose d'une capacité CPU suffisante ?
    - A. Amazon CloudWatch
    - B. AWS Config
    - C. AWS CloudTrail
    - D. Amazon Inspector

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: A

    </details>

23. Pourquoi est-il avantageux d'utiliser Elastic Load Balancers avec des applications ?
    - A. Ils permettent la conversion d'Application Load Balancers en Classic Load Balancers
    - B. Ils sont capables de gérer les changements constants dans les modèles de trafic réseau
    - C. Ils ajustent automatiquement la capacité
    - D. Ils sont fournis sans frais aux utilisateurs

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

24. Quelles tâches sont de la responsabilité du client dans le modèle de responsabilité partagée AWS ? (Choisissez deux.)
    - A. Gestion de l'accès aux installations d'infrastructure
    - B. Gestion du cycle de vie du matériel de l'infrastructure cloud
    - C. Gestion de la configuration des applications de l'utilisateur
    - D. Protection de l'infrastructure réseau
    - E. Configuration des groupes de sécurité

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: CE

    </details>

25. Les systèmes informatiques doivent être conçus pour réduire les interdépendances, de sorte qu'un changement ou une défaillance dans un composant ne se propage pas à d'autres composants. <br/> C'est un exemple de quel principe de conception d'architecture cloud ?
    - A. Évolutivité
    - B. Couplage faible
    - C. Automatisation
    - D. Mise à l'échelle automatique

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

26. Quel service ou fonctionnalité AWS peut améliorer la sécurité du réseau en bloquant les requêtes d'un réseau particulier pour une application web sur AWS ? (Choisissez deux.)
    - A. AWS WAF
    - B. AWS Trusted Advisor
    - C. AWS Direct Connect
    - D. AWS Organizations
    - E. ACL réseau

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: AE

    </details>

27. Une application s'exécute sur plusieurs instances Amazon EC2 qui accèdent simultanément à un système de fichiers partagé. <br/> Quel service de stockage AWS doit être utilisé ?
    - A. Amazon EBS
    - B. Amazon EFS
    - C. Amazon S3
    - D. AWS Artifact

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

28. Une application web est hébergée sur AWS en utilisant un Elastic Load Balancer, plusieurs instances Amazon EC2 et Amazon RDS. <br/> Quelles mesures de sécurité relèvent de la responsabilité d'AWS ? (Choisissez deux.)
    - A. Effectuer une analyse antivirus sur les instances EC2
    - B. Se protéger contre l'usurpation d'adresse IP et la capture de paquets
    - C. Installer les derniers correctifs de sécurité sur l'instance RDS
    - D. Chiffrer la communication entre les instances EC2 et l'Elastic Load Balancer
    - E. Configurer un groupe de sécurité et une liste de contrôle d'accès réseau (NACL) pour EC2

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: BC

    </details>

29. Quel est l'avantage de l'élasticité dans le Cloud AWS ?
    - A. S'assurer que le trafic web est automatiquement réparti entre plusieurs régions AWS
    - B. Minimiser les coûts de stockage en archivant automatiquement les données de journalisation
    - C. Permettre à AWS de sélectionner automatiquement les services les plus rentables
    - D. Ajuster automatiquement la capacité de calcul requise pour maintenir des performances constantes

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: D

    </details>

30. La réduction continue des prix du Cloud AWS est due à :
    - A. la tarification à l'usage
    - B. l'infrastructure mondiale AWS
    - C. les économies d'échelle
    - D. la tarification de stockage réservé

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: C

    </details>

31. Une entreprise a besoin d'un compartiment Amazon S3 qui ne peut pas avoir d'objets publics pour des raisons de conformité. <br/> Comment y parvenir ?
    - A. Activer S3 Block Public Access depuis la console AWS Management
    - B. Organiser une réunion d'équipe pour discuter de l'importance de ne télécharger que des objets S3 privés
    - C. Exiger que tous les objets S3 soient approuvés manuellement avant le téléchargement
    - D. Créer un service pour surveiller tous les téléchargements S3 et supprimer les téléchargements publics

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: A

    </details>

32. Un Cloud Practitioner identifie un problème de facturation après avoir examiné le rapport AWS Cost and Usage dans la console AWS Management. <br/> Quelle action peut être prise pour résoudre ce problème ?
    - A. Ouvrir un cas détaillé relatif à la facturation et le soumettre au Support AWS pour obtenir de l'aide
    - B. Télécharger des données décrivant le problème vers un nouvel objet dans un compartiment Amazon S3 privé
    - C. Créer une application de tarification et la déployer sur une instance Amazon EC2 correctement dimensionnée pour plus d'informations
    - D. Procéder à la création d'un nouveau tableau de bord dans Amazon QuickSight

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: A

    </details>

33. Que fait l'AWS Simple Monthly Calculator ?
    - A. Compare les coûts sur site aux environnements de colocation
    - B. Estime la facturation mensuelle basée sur l'utilisation projetée
    - C. Estime la consommation d'énergie dans les centres de données existants
    - D. Estime l'utilisation du CPU

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

34. Qui est responsable de l'application des correctifs au système d'exploitation invité pour Amazon RDS ?
    - A. L'équipe produit AWS
    - B. L'administrateur de base de données client
    - C. Les partenaires gérés
    - D. Le Support AWS

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

35. Quels services AWS peuvent être mis à l'échelle à l'aide d'AWS Auto Scaling ? (Choisissez deux.)
    - A. Amazon EC2
    - B. Amazon DynamoDB
    - C. Amazon S3
    - D. Amazon Route 53
    - E. Amazon Redshift

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: AB

    </details>

36. Quels sont les avantages d'AWS Global Accelerator ? (Choisissez deux.)
    - A. Réduction du coût d'exécution des services sur AWS
    - B. Amélioration de la disponibilité des applications déployées sur AWS
    - C. Durabilité plus élevée des données stockées sur AWS
    - D. Diminution de la latence pour atteindre les applications déployées sur AWS
    - E. Sécurité plus élevée des données stockées sur AWS

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: BD

    </details>

37. Un utilisateur qui souhaite obtenir de l'aide pour la facturation et réactiver un compte suspendu doit soumettre une demande de compte et de facturation à :
    - A. le forum de support AWS
    - B. AWS Abuse
    - C. un architecte de solutions AWS
    - D. le Support AWS

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: D

    </details>

38. Quelle meilleure pratique du Cloud AWS utilise l'élasticité et l'agilité du cloud computing ?
    - A. Provisionner la capacité en fonction de l'utilisation passée et des pics théoriques
    - B. Mettre à l'échelle de manière dynamique et prédictive pour répondre aux exigences d'utilisation
    - C. Construire l'application et l'infrastructure dans un centre de données qui accorde un accès physique
    - D. Diviser l'application en composants à couplage faible

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

39. Quelle méthode aide à optimiser les coûts des utilisateurs qui migrent vers le Cloud AWS ?
    - A. Ne payer que pour ce qui est utilisé
    - B. Acheter du matériel avant qu'il ne soit nécessaire
    - C. Provisionner manuellement les ressources cloud
    - D. Acheter pour la charge maximale possible

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: A

    </details>

40. Selon le modèle de responsabilité partagée AWS, laquelle des responsabilités suivantes incombe au client ?
    - A. Installer des correctifs de sécurité pour les hyperviseurs Xen et KVM
    - B. Installer des correctifs du système d'exploitation pour Amazon DynamoDB
    - C. Installer des correctifs de sécurité du système d'exploitation pour les instances de base de données Amazon EC2
    - D. Installer des correctifs de sécurité du système d'exploitation pour les instances de base de données Amazon RDS

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: C

    </details>

41. Les outils AWS Cost Management donnent aux utilisateurs la capacité de faire lesquels des éléments suivants ? (Choisissez deux.)
    - A. Résilier automatiquement toutes les ressources AWS si les seuils budgétaires sont dépassés
    - B. Décomposer les coûts AWS par jour, service et compte AWS lié
    - C. Créer des budgets et recevoir des notifications si l'utilisation actuelle ou prévisionnelle dépasse les budgets
    - D. Passer automatiquement aux Reserved Instances ou aux Spot Instances, selon ce qui est le plus rentable
    - E. Déplacer les données stockées dans Amazon S3 vers une classe de stockage plus rentable

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: BC

    </details>

42. Selon le modèle de responsabilité partagée AWS, la sécurité et l'application des correctifs du système d'exploitation invité sont de la responsabilité de :
    - A. le Support AWS
    - B. le client
    - C. AWS Systems Manager
    - D. AWS Config

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

43. Quel service AWS facilite la création et la gestion des utilisateurs et groupes AWS, et leur fournit un accès sécurisé aux ressources AWS sans frais supplémentaires ?
    - A. AWS Direct Connect
    - B. Amazon Connect
    - C. AWS Identity and Access Management (IAM)
    - D. AWS Firewall Manager

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: C

    </details>

44. Quel service AWS fournit à la demande de la documentation de sécurité et de conformité AWS ?
    - A. AWS Directory Service
    - B. AWS Artifact
    - C. AWS Trusted Advisor
    - D. Amazon Inspector

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

45. Quel service AWS peut être utilisé pour transformer du texte en discours naturel ?
    - A. Amazon Polly
    - B. Amazon Transcribe
    - C. Amazon Rekognition
    - D. Amazon Lex

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: A

    </details>

46. Quel est l'un des principes fondamentaux à suivre lors de la conception d'une application hautement disponible dans le Cloud AWS ?
    - A. Concevoir en utilisant une architecture sans serveur
    - B. Supposer que tous les composants d'une application peuvent tomber en panne
    - C. Intégrer AWS Auto Scaling dans chaque application
    - D. Concevoir tous les composants en utilisant du code open-source

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

47. Un utilisateur doit générer un rapport décrivant le statut des vérifications de sécurité clés dans un compte AWS. Le rapport doit inclure : (Le statut des autorisations des compartiments Amazon S3, Si l'authentification multifacteur est activée pour l'utilisateur racine du compte AWS, Si des groupes de sécurité sont configurés pour permettre un accès non restreint.) <br/> Où toutes ces informations peuvent-elles être trouvées en un seul endroit ?
    - A. Tableau de bord Amazon QuickSight
    - B. Journaux de suivi AWS CloudTrail
    - C. Rapport AWS Trusted Advisor
    - D. Rapport d'informations d'identification IAM

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: C

    </details>

48. Quel modèle de tarification Amazon EC2 doit être utilisé pour se conformer aux exigences de licence logicielle par cœur ?
    - A. Dedicated Hosts
    - B. On-Demand Instances
    - C. Spot Instances
    - D. Reserved Instances

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: A

    </details>

49. Quelle infrastructure mondiale AWS est utilisée pour mettre en cache des copies de contenu pour une diffusion plus rapide aux utilisateurs du monde entier ?
    - A. Régions AWS
    - B. Zones de disponibilité
    - C. Emplacements périphériques
    - D. Centres de données

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: C

    </details>

50. L'utilisation d'AWS Config pour enregistrer, auditer et évaluer les modifications apportées aux ressources AWS afin d'assurer la traçabilité est un exemple de quel pilier du AWS Well-Architected Framework ?
    - A. Sécurité
    - B. Excellence opérationnelle
    - C. Efficacité des performances
    - D. Optimisation des coûts

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: A

    </details>
