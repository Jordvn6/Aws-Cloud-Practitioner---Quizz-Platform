---
layout: exam
---

# Examen Pratique 21

1. Un utilisateur doit déployer rapidement une base de données non relationnelle sur AWS. L'utilisateur ne souhaite pas gérer le matériel sous-jacent ni le logiciel de base de données. <br/> Quel service AWS peut être utilisé pour accomplir cela ?
    - A. Amazon RDS
    - B. Amazon DynamoDB
    - C. Amazon Aurora
    - D. Amazon Redshift

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

2. Un Cloud Practitioner développe un plan de reprise après sinistre et a l'intention de répliquer des données entre plusieurs zones géographiques.<br/> Lequel des éléments suivants répond à ces exigences ?
    - A. Comptes AWS
    - B. Régions AWS
    - C. Zones de disponibilité
    - D. Emplacements périphériques

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

3. Quelles fonctionnalités et avantages le service AWS Organizations offre-t-il ? (Choisissez deux.)
    - A. Établir des communications en temps réel entre les membres d'une équipe interne
    - B. Faciliter l'utilisation des bases de données NoSQL
    - C. Fournir des vérifications de sécurité automatisées
    - D. Mettre en œuvre la facturation consolidée
    - E. Appliquer la gouvernance des comptes AWS

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: DE

    </details>

4. Quel service AWS est utilisé pour automatiser la gestion de la configuration en utilisant Chef et Puppet ?
    - A. AWS Config
    - B. AWS OpsWorks
    - C. AWS CloudFormation
    - D. AWS Systems Manager

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

5. Quel outil est le mieux adapté pour combiner la facturation de comptes AWS qui étaient précédemment indépendants les uns des autres ?
    - A. Rapport de facturation détaillé
    - B. Facturation consolidée
    - C. AWS Cost and Usage report
    - D. Rapport d'allocation des coûts

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

6. Le AWS Total Cost of Ownership (TCO) Calculator est utilisé pour :
    - A. recevoir des rapports qui décomposent les coûts de calcul du Cloud AWS par durée, ressource ou balises
    - B. estimer les économies lors de la comparaison du Cloud AWS à un environnement sur site
    - C. estimer une facture mensuelle pour les ressources du Cloud AWS qui seront utilisées
    - D. activer des alertes de facturation pour surveiller les coûts AWS réels par rapport aux coûts estimés

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

7. Quels services AWS peuvent être utilisés pour fournir une connectivité réseau entre un réseau sur site et un VPC ? (Choisissez deux.)
    - A. Amazon Route 53
    - B. AWS Direct Connect
    - C. AWS Data Pipeline
    - D. AWS VPN
    - E. Amazon Connect

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: BD

    </details>

8. Selon le modèle de responsabilité partagée AWS, lesquelles des responsabilités suivantes incombent aux clients ? (Choisissez deux.)
    - A. Configuration du chiffrement côté serveur sur un compartiment Amazon S3
    - B. Application des correctifs d'instance Amazon RDS
    - C. Configurations réseau et pare-feu
    - D. Sécurité physique des installations de centres de données
    - E. Disponibilité de la capacité de calcul

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: AC

    </details>

9. Quel est le niveau MINIMUM du plan de support AWS qui donnera aux utilisateurs accès à l'API de support AWS ?
    - A. Developer
    - B. Enterprise
    - C. Business
    - D. Basic

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: C

    </details>

10. Une entreprise a déployé plusieurs bases de données relationnelles sur des instances Amazon EC2. Chaque mois, le fournisseur de logiciels de base de données publie de nouveaux correctifs de sécurité qui doivent être appliqués aux bases de données. <br/> Quelle est la méthode la PLUS efficace pour appliquer les correctifs de sécurité ?
    - A. Se connecter à chaque instance de base de données mensuellement et télécharger et appliquer les correctifs de sécurité nécessaires du fournisseur
    - B. Activer l'application automatique des correctifs pour les instances à l'aide de la console Amazon RDS
    - C. Dans AWS Config, configurer une règle pour les instances et le niveau de correctif requis
    - D. Utiliser AWS Systems Manager pour automatiser l'application des correctifs de base de données selon un calendrier

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: D

    </details>

11. Une entreprise souhaite utiliser Amazon Elastic Compute Cloud (Amazon EC2) pour déployer une application commerciale mondiale. La solution de déploiement doit être conçue avec la redondance et la tolérance aux pannes les plus élevées. <br/> En fonction de cette situation, les instances Amazon EC2 doivent être déployées :
    - A. dans une seule zone de disponibilité dans une région AWS
    - B. avec plusieurs interfaces réseau élastiques appartenant à différents sous-réseaux
    - C. sur plusieurs zones de disponibilité dans une région AWS
    - D. sur plusieurs zones de disponibilité dans deux régions AWS

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: C

    </details>

12. Une entreprise a une application avec des utilisateurs en Australie et au Brésil. Toute l'infrastructure est actuellement provisionnée dans la région Asie-Pacifique (Sydney) en Australie, et les utilisateurs brésiliens subissent une latence élevée. <br/> Que doit faire l'entreprise pour réduire la latence ?
    - A. Mettre en œuvre AWS Direct Connect pour les utilisateurs au Brésil
    - B. Provisionner des ressources dans la région Amérique du Sud (São Paulo) au Brésil
    - C. Utiliser AWS Transit Gateway pour router rapidement les utilisateurs du Brésil vers l'application
    - D. Lancer des instances Amazon EC2 supplémentaires à Sydney pour gérer la demande

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

13. Une instance Amazon EC2 ne s'exécute que lorsque cela est nécessaire mais doit rester active pendant toute la durée du processus. <br/> Quelle est l'option d'achat la plus appropriée ?
    - A. Dedicated Instances
    - B. Spot Instances
    - C. On-Demand Instances
    - D. Reserved Instances

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: C

    </details>

14. Quel tableau de bord AWS affiche des informations pertinentes et opportunes pour aider les utilisateurs à gérer les événements en cours, et fournit des notifications proactives pour aider à planifier les activités programmées ?
    - A. AWS Service Health Dashboard
    - B. AWS Personal Health Dashboard
    - C. Tableau de bord AWS Trusted Advisor
    - D. Tableau de bord Amazon CloudWatch

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

15. Quel service de stockage hybride AWS permet aux applications sur site d'un utilisateur d'utiliser de manière transparente le stockage du Cloud AWS ?
    - A. AWS Backup
    - B. Amazon Connect
    - C. AWS Direct Connect
    - D. AWS Storage Gateway

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: D

    </details>

16. Lequel des éléments suivants agit comme un pare-feu virtuel au niveau de l'instance Amazon EC2 pour contrôler le trafic pour une ou plusieurs instances ?
    - A. Clés d'accès
    - B. Passerelles privées virtuelles
    - C. Groupes de sécurité
    - D. Listes de contrôle d'accès (ACL)

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: C

    </details>

17. Quelle est la méthode la plus efficace pour établir une connectivité réseau de l'environnement sur site vers plusieurs VPC dans différentes régions AWS ?
    - A. Utiliser AWS Direct Connect
    - B. Utiliser AWS VPN
    - C. Utiliser AWS Client VPN
    - D. Utiliser un AWS Transit Gateway

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: D

    </details>

18. Quel plan de support AWS offre un accès aux revues architecturales et opérationnelles, ainsi qu'un accès 24h/24 et 7j/7 aux ingénieurs Senior Cloud Support par e-mail, chat en ligne et téléphone ?
    - A. Basic
    - B. Business
    - C. Developer
    - D. Enterprise

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: D

    </details>

19. Quel service ou fonctionnalité AWS aide à restreindre les services AWS, les ressources et les actions d'API individuelles auxquels les utilisateurs et rôles de chaque compte membre peuvent accéder ?
    - A. Amazon Cognito
    - B. AWS Organizations
    - C. AWS Shield
    - D. AWS Firewall Manager

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

20. Quelle est la meilleure ressource pour qu'un utilisateur trouve des informations et des rapports liés à la conformité sur AWS ?
    - A. AWS Artifact
    - B. AWS Marketplace
    - C. Amazon Inspector
    - D. AWS Support

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: A

    </details>

21. Quelle classe de stockage Amazon S3 est optimisée pour fournir un accès aux données avec des exigences de résilience moindres, mais un accès rapide si nécessaire, comme les sauvegardes en double ?
    - A. Amazon S3 Standard
    - B. Amazon S3 Glacier Deep Archive
    - C. Amazon S3 One Zone-Infrequent Access
    - D. Amazon S3 Glacier

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: C

    </details>

22. Qu'est-ce qu'une zone de disponibilité dans AWS ?
    - A. Un ou plusieurs centres de données physiques
    - B. Un emplacement géographique complètement isolé
    - C. Un ou plusieurs emplacements périphériques répartis dans le monde entier
    - D. Un emplacement de centre de données avec une seule source d'alimentation et de mise en réseau

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: A

    </details>

23. Quels services AWS peuvent être utilisés comme outils d'automatisation d'infrastructure ? (Choisissez deux.)
    - A. AWS CloudFormation
    - B. Amazon CloudFront
    - C. AWS Batch
    - D. AWS OpsWorks
    - E. Amazon QuickSight

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: AD

    </details>

24. Quel service AWS permet aux utilisateurs de créer des copies de ressources dans toutes les régions AWS ?
    - A. Amazon ElastiCache
    - B. AWS CloudFormation
    - C. AWS CloudTrail
    - D. AWS Systems Manager

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

25. Un utilisateur souhaite chiffrer les données reçues, stockées et gérées par AWS CloudTrail. <br/> Quel service AWS fournira cette capacité ?
    - A. AWS Secrets Manager
    - B. AWS Systems Manager
    - C. AWS Key Management Service (AWS KMS)
    - D. AWS Certificate Manager

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: C

    </details>

26. Quel avantage du Cloud AWS élimine la nécessité pour les utilisateurs d'estimer l'utilisation future de l'infrastructure ?
    - A. Déploiement facile et rapide des applications dans plusieurs régions du monde
    - B. Sécurité du Cloud AWS
    - C. Élasticité du Cloud AWS
    - D. Coûts variables plus bas grâce aux économies d'échelle massives

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: C

    </details>

27. Quels composants d'informations d'identification sont nécessaires pour accéder par programmation à un compte AWS ? (Choisissez deux.)
    - A. Un ID de clé d'accès
    - B. Une clé primaire
    - C. Une clé d'accès secrète
    - D. Un ID utilisateur
    - E. Une clé secondaire

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: AC

    </details>

28. Lesquels des éléments suivants sont des services de calcul AWS ? (Sélectionnez deux.)
    - A. Amazon Lightsail
    - B. AWS Systems Manager
    - C. AWS CloudFormation
    - D. AWS Batch
    - E. Amazon Inspector

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: AD

    </details>

29. Comment une entreprise peut-elle séparer les coûts du trafic réseau, Amazon EC2, Amazon S3 et d'autres services AWS par département ?
    - A. Ajouter des balises spécifiques au département à chaque ressource
    - B. Créer un VPC séparé pour chaque département
    - C. Créer un compte AWS séparé pour chaque département
    - D. Utiliser AWS Organizations

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: C

    </details>

30. Quel est l'avantage de la facturation consolidée pour les comptes AWS ?
    - A. Accès au AWS Personal Health Dashboard
    - B. Remises sur le volume d'utilisation combiné
    - C. Amélioration de la sécurité du compte
    - D. AWS IAM centralisé

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

31. Quel service AWS permettra à un utilisateur de définir des limites personnalisées de coût et d'utilisation, et enverra des alertes lorsque les seuils sont dépassés ?
    - A. AWS Organizations
    - B. AWS Budgets
    - C. Cost Explorer
    - D. AWS Trusted Advisor

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

32. Quel service AWS permet de détecter les fuites accidentelles de données personnellement identifiables (PII) et les données d'identification des utilisateurs ?
    - A. Amazon GuardDuty
    - B. Amazon Inspector
    - C. Amazon Macie
    - D. AWS Shield

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: C

    </details>

33. Quel outil peut être utilisé pour surveiller les limites de service AWS ?
    - A. AWS Total Cost of Ownership (TCO) Calculator
    - B. AWS Trusted Advisor
    - C. AWS Personal Health Dashboard
    - D. AWS Cost and Usage report

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

34. Une entreprise a distribué sa charge de travail à la fois dans le Cloud AWS et sur certains serveurs sur site. <br/> Quel type d'architecture est-ce ?
    - A. Réseau privé virtuel
    - B. Cloud privé virtuel
    - C. Cloud hybride
    - D. Cloud privé

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: C

    </details>

35. Lequel des éléments suivants décrit une meilleure pratique de sécurité pouvant être mise en œuvre avec AWS IAM ?
    - A. Désactiver l'accès à la console AWS Management pour tous les utilisateurs
    - B. Générer des clés secrètes pour chaque utilisateur IAM
    - C. Accorder des autorisations uniquement aux utilisateurs qui sont tenus d'effectuer une tâche donnée
    - D. Stocker les informations d'identification AWS dans des instances Amazon EC2

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: C

    </details>

36. Qu'est-ce qui peut être utilisé pour automatiser et gérer des environnements AWS multi-comptes sécurisés et bien architecturés ?
    - A. Modèle de responsabilité partagée AWS
    - B. AWS Control Tower
    - C. AWS Security Hub
    - D. AWS Well-Architected Tool

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

37. Quel service ou fonctionnalité AWS permet à un utilisateur de mettre à l'échelle facilement la connectivité entre des milliers de VPC ?
    - A. VPC peering
    - B. AWS Transit Gateway
    - C. AWS Direct Connect
    - D. AWS Global Accelerator

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

38. Une entreprise a besoin d'une protection contre les attaques DDoS distribuées étendues sur son site web et d'une assistance d'experts AWS lors de tels événements. <br/> Quel service géré AWS répondra à ces exigences ?
    - A. AWS Shield Advanced
    - B. AWS Firewall Manager
    - C. AWS WAF
    - D. Amazon GuardDuty

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: A

    </details>

39. L'application d'une entreprise a des horaires de début et de fin flexibles. <br/> Quel modèle de tarification Amazon EC2 sera le PLUS rentable ?
    - A. On-Demand Instances
    - B. Spot Instances
    - C. Reserved Instances
    - D. Dedicated Hosts

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

40. Selon le modèle de responsabilité partagée AWS, quelles sont les responsabilités du client ? (Choisissez deux.)
    - A. Sécurité physique et environnementale
    - B. Périphériques réseau physiques incluant les pare-feux
    - C. Mise hors service des périphériques de stockage
    - D. Sécurité des données en transit
    - E. Authentification de l'intégrité des données

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: DE

    </details>

41. Un cloud practitioner a une charge de travail d'analyse de données qui est exécutée rarement et peut être interrompue sans préjudice. Pour optimiser les coûts, quelle option d'achat Amazon EC2 doit être utilisée ?
    - A. On-Demand Instances
    - B. Reserved Instances
    - C. Spot Instances
    - D. Dedicated Hosts

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: C

    </details>

42. Quel service de conteneurs AWS aidera un utilisateur à installer, exploiter et mettre à l'échelle l'infrastructure de gestion de cluster ?
    - A. Amazon Elastic Container Registry (Amazon ECR)
    - B. AWS Elastic Beanstalk
    - C. Amazon Elastic Container Service (Amazon ECS)
    - D. Amazon Elastic Block Store (Amazon EBS)

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: C

    </details>

43. Lequel des éléments suivants permet à une application s'exécutant sur une instance Amazon EC2 d'écrire de manière sécurisée des données dans un compartiment Amazon S3 sans utiliser de longues informations d'identification permanentes ?
    - A. Amazon Cognito
    - B. AWS Shield
    - C. Rôle AWS IAM
    - D. Clé d'accès utilisateur AWS IAM

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: C

    </details>

44. Une entreprise avec un plan de support AWS Developer a provisionné une base de données Amazon RDS et ne peut pas s'y connecter. <br/> Qui le développeur doit-il contacter pour ce niveau de support ?
    - A. Support AWS en utilisant un cas de support
    - B. AWS Professional Services
    - C. Gestionnaire de compte technique AWS
    - D. Partenaires de conseil AWS

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: A

    </details>

45. Quel est l'objectif d'avoir une passerelle Internet dans un VPC ?
    - A. Pour créer une connexion VPN au VPC
    - B. Pour permettre la communication entre le VPC et Internet
    - C. Pour imposer des contraintes de bande passante sur le trafic Internet
    - D. Pour équilibrer la charge du trafic Internet entre les instances Amazon EC2

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

46. Une entreprise doit s'assurer que son point de terminaison pour une instance de base de données reste le même après une interruption de service dans une zone de disponibilité. L'application doit reprendre les opérations de base de données sans nécessiter d'intervention administrative manuelle. <br/> Comment ces exigences peuvent-elles être satisfaites ?
    - A. Utiliser plusieurs routes Amazon Route 53 vers le point de terminaison de l'instance de base de données de secours hébergée sur AWS Storage Gateway
    - B. Configurer les déploiements Amazon RDS Multi-Availability Zone avec basculement automatique vers le serveur de secours
    - C. Ajouter plusieurs Application Load Balancers et déployer l'instance de base de données avec AWS Elastic Beanstalk
    - D. Déployer un seul Network Load Balancer pour distribuer le trafic entrant entre plusieurs origines Amazon CloudFront

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

47. Quel service géré AWS peut être utilisé pour distribuer le trafic entre une ou plusieurs instances Amazon EC2 ?
    - A. Passerelle NAT
    - B. Elastic Load Balancing
    - C. Amazon Athena
    - D. AWS PrivateLink

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: B

    </details>

48. AWS Trusted Advisor fournit des recommandations sur lesquels des éléments suivants ? (Choisissez deux.)
    - A. Optimisation des coûts
    - B. Audit
    - C. Architecture sans serveur
    - D. Performances
    - E. Évolutivité

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: AD

    </details>

49. Lesquelles des tâches suivantes ne peuvent être effectuées qu'après s'être connecté avec les informations d'identification de l'utilisateur racine du compte AWS ? (Choisissez deux.)
    - A. Fermer un compte AWS
    - B. Créer une nouvelle politique IAM
    - C. Modifier les plans de support AWS
    - D. Attacher un rôle à une instance Amazon EC2
    - E. Générer des clés d'accès pour les utilisateurs IAM

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: AC

    </details>

50. La tolérance aux pannes fait référence à :
    - A. la capacité d'une application à accueillir la croissance sans modifier la conception
    - B. la rapidité avec laquelle l'environnement d'une application peut voir ses données perdues restaurées
    - C. la sécurité de votre application
    - D. la redondance intégrée des composants d'une application

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct Answer: D

    </details>
