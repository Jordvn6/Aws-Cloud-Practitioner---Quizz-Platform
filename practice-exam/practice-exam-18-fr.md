---
layout: exam
---

# Examen Pratique 18

1. Dans le modèle de responsabilité partagée AWS, lequel des éléments suivants est un exemple de sécurité dans le cloud AWS ?
    - A. Gestion des emplacements périphériques
    - B. Sécurité physique
    - C. Configuration du pare-feu
    - D. Infrastructure mondiale

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: C

    </details>

2. Comment un utilisateur AWS avec un plan de support Basic AWS peut-il obtenir une assistance technique d'AWS ?
    - A. Ingénieurs seniors AWS Support
    - B. Technical Account Managers AWS
    - C. AWS Trusted Advisor
    - D. Forums de discussion AWS

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: D

    </details>

3. Lesquels des éléments suivants sont des piliers du AWS Well-Architected Framework ? (Choisissez deux.)
    - A. Multiples zones de disponibilité
    - B. Efficacité des performances
    - C. Sécurité
    - D. Utilisation du chiffrement
    - E. Haute disponibilité

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: B, C

    </details>

4. Après avoir sélectionné une réservation Amazon EC2 Dedicated Host, quelle option de tarification offrirait la remise la plus importante ?
    - A. Aucun paiement à l'avance
    - B. Paiement horaire à la demande
    - C. Paiement partiel à l'avance
    - D. Paiement total à l'avance

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: D

    </details>

5. Quel est l'avantage de déployer une application sur plusieurs zones de disponibilité ?
    - A. Il y a un risque plus faible de panne de service si une catastrophe naturelle provoque une interruption dans une région AWS donnée.
    - B. L'application aura une disponibilité plus élevée car elle peut résister à une interruption de service dans une zone de disponibilité.
    - C. Il y aura une meilleure couverture car les zones de disponibilité sont géographiquement éloignées et peuvent desservir une zone plus large.
    - D. Il y aura une latence d'application réduite qui améliorera l'expérience utilisateur.

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: B

    </details>

6. Un Cloud Practitioner est invité à estimer le coût d'utilisation d'une nouvelle application sur AWS. Quelle est la réponse la PLUS appropriée ?
    - A. Informer l'utilisateur que la tarification AWS permet une tarification à la demande.
    - B. Diriger l'utilisateur vers le Calculateur mensuel simple AWS pour une estimation.
    - C. Utiliser Amazon QuickSight pour analyser les dépenses actuelles sur site.
    - D. Utiliser Amazon AppStream 2.0 pour des analyses de tarification en temps réel.

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: B

    </details>

7. Une entreprise souhaite migrer ses applications vers un VPC sur AWS. Ces applications devront accéder aux ressources sur site. Quelle combinaison d'actions permettra à l'entreprise d'atteindre cet objectif ? (Choisissez deux.)
    - A. Utiliser AWS Service Catalog pour identifier une liste de ressources sur site pouvant être migrées.
    - B. Construire une connexion VPN entre un appareil sur site et une passerelle privée virtuelle dans le nouveau VPC.
    - C. Utiliser Amazon Athena pour interroger les données des serveurs de bases de données sur site.
    - D. Connecter le centre de données sur site de l'entreprise à AWS à l'aide d'AWS Direct Connect.
    - E. Utiliser Amazon CloudFront pour restreindre l'accès au contenu Web statique fourni par les serveurs Web sur site de l'entreprise.

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: B, D

    </details>

8. Une application Web exécutée sur AWS a été inondée de requêtes malveillantes provenant d'un ensemble récurrent d'adresses IP. Quel service AWS peut aider à sécuriser l'application et bloquer le trafic malveillant ?
    - A. AWS IAM
    - B. Amazon GuardDuty
    - C. Amazon Simple Notification Service (Amazon SNS)
    - D. AWS WAF

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: D

    </details>

9. Traiter l'infrastructure en tant que code dans le cloud AWS permet aux utilisateurs de :
    - A. automatiser la migration du matériel sur site vers les centres de données AWS.
    - B. permettre à un tiers d'automatiser un audit de l'infrastructure AWS.
    - C. confier le code d'application à AWS pour qu'il s'exécute sur l'infrastructure AWS.
    - D. automatiser le processus d'approvisionnement de l'infrastructure.

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: D

    </details>

10. Une entreprise nécessite une connexion réseau dédiée entre ses serveurs sur site et le cloud AWS. Quel service AWS devrait être utilisé ?
    - A. AWS VPN
    - B. AWS Direct Connect
    - C. Amazon API Gateway
    - D. Amazon Connect

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: B

    </details>

11. Quel service AWS peut être utilisé pour interroger des ensembles de données stockés directement depuis Amazon S3 à l'aide de SQL standard ?
    - A. AWS Glue
    - B. AWS Data Pipeline
    - C. Amazon CloudSearch
    - D. Amazon Athena

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: D

    </details>

12. AWS CloudFormation est conçu pour aider l'utilisateur à :
    - A. modéliser et approvisionner des ressources.
    - B. mettre à jour le code d'application.
    - C. configurer des lacs de données.
    - D. créer des rapports de facturation.

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: A

    </details>

13. Lequel des éléments suivants est un service de base de données AWS ?
    - A. Amazon Redshift
    - B. Amazon Elastic Block Store (Amazon EBS)
    - C. Amazon S3 Glacier
    - D. AWS Snowball

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: A

    </details>

14. Un Cloud Practitioner doit déterminer si des groupes de sécurité dans un compte AWS ont été provisionnés pour permettre un accès non restreint pour des ports spécifiques. Quelle est la façon la PLUS SIMPLE de procéder ?
    - A. Examiner les règles entrantes de chaque groupe de sécurité dans la console de gestion Amazon EC2 pour rechercher le port 0.0.0.0/0.
    - B. Exécuter AWS Trusted Advisor et examiner les résultats.
    - C. Ouvrir la console AWS IAM et vérifier les filtres de règles entrantes pour l'accès ouvert.
    - D. Dans AWS Config, créer une règle personnalisée qui appelle une fonction AWS Lambda pour examiner les règles d'accès entrant.

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: B

    </details>

15. Quels sont les avantages de développer et d'exécuter une nouvelle application dans le cloud AWS par rapport à un environnement sur site ? (Choisissez deux.)
    - A. AWS distribue automatiquement les données dans le monde entier pour une meilleure durabilité.
    - B. AWS s'occupera de l'exploitation de l'application.
    - C. AWS facilite la conception pour la haute disponibilité.
    - D. AWS peut facilement s'adapter aux changements de demande d'application.
    - E. AWS s'occupe des correctifs de sécurité des applications.

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: C, D

    </details>

16. Un utilisateur a besoin d'un rapport d'évaluation de sécurité automatisé qui identifiera les accès réseau non intentionnels aux instances Amazon EC2 et les vulnérabilités sur ces instances. Quel service AWS fournira ce rapport d'évaluation ?
    - A. Groupes de sécurité EC2
    - B. AWS Config
    - C. Amazon Macie
    - D. Amazon Inspector

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: D

    </details>

17. Comment une entreprise peut-elle isoler les coûts des charges de travail de production et de non-production sur AWS ?
    - A. Créer des rôles Identity and Access Management (IAM) pour les charges de travail de production et de non-production.
    - B. Utiliser des comptes différents pour les dépenses de production et de non-production.
    - C. Utiliser Amazon EC2 pour les charges de travail de non-production et d'autres services pour les charges de travail de production.
    - D. Utiliser Amazon CloudWatch pour surveiller l'utilisation des services.

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: B

    </details>

18. Où les utilisateurs peuvent-ils trouver un catalogue de fournisseurs de solutions de sécurité tierces reconnus par AWS ?
    - A. AWS Service Catalog
    - B. AWS Marketplace
    - C. AWS Quick Start
    - D. AWS CodeDeploy

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: B

    </details>

19. Un Cloud Practitioner doit stocker des données pendant 7 ans pour répondre aux exigences réglementaires. Quel service AWS répondra à cette exigence au COÛT LE PLUS BAS ?
    - A. Amazon S3
    - B. AWS Snowball
    - C. Amazon Redshift
    - D. Amazon S3 Glacier

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: D

    </details>

20. Quels sont les avantages immédiats de l'utilisation du cloud AWS ? (Choisissez deux.)
    - A. Augmentation du personnel informatique.
    - B. Les dépenses d'investissement sont remplacées par des dépenses variables.
    - C. Contrôle de l'infrastructure par l'utilisateur.
    - D. Agilité accrue.
    - E. AWS détient la responsabilité de la sécurité dans le cloud.

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: C, D

    </details>

21. Quel service de sécurité reconnaît et classe automatiquement les données sensibles ou la propriété intellectuelle sur AWS ?
    - A. Amazon GuardDuty
    - B. Amazon Macie
    - C. Amazon Inspector
    - D. AWS Shield

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: B

    </details>

22. Quel est l'objectif d'AWS Storage Gateway ?
    - A. Il garantit que le stockage de données sur site est durable à 99,999999999 %.
    - B. Il transporte des pétaoctets de données vers et depuis AWS.
    - C. Il se connecte à plusieurs instances Amazon EC2.
    - D. Il connecte le stockage de données sur site au cloud AWS.

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: D

    </details>

23. Que doivent faire les utilisateurs s'ils souhaitent installer une application dans des emplacements géographiquement isolés ?
    - A. Installer l'application en utilisant plusieurs passerelles Internet.
    - B. Déployer l'application dans un Amazon VPC.
    - C. Déployer l'application dans plusieurs régions AWS.
    - D. Configurer l'application en utilisant plusieurs passerelles NAT.

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: C

    </details>

24. Un système dans le cloud AWS est conçu pour résister à la défaillance d'un ou plusieurs composants. De quoi s'agit-il ?
    - A. Élasticité
    - B. Haute disponibilité
    - C. Évolutivité
    - D. Agilité

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: B

    </details>

25. Un Cloud Practitioner a besoin d'une connexion cohérente et dédiée entre les ressources AWS et un système sur site. Quel service AWS peut répondre à cette exigence ?
    - A. AWS Direct Connect
    - B. AWS VPN
    - C. Amazon Connect
    - D. AWS Data Pipeline

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: A

    </details>

26. Dans le cadre du modèle de responsabilité partagée AWS, qui est responsable de la sécurité et de la conformité ?
    - A. Le client est responsable.
    - B. AWS est responsable.
    - C. AWS et le client partagent la responsabilité.
    - D. AWS partage la responsabilité avec l'organisme de réglementation pertinent.

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: C

    </details>

27. Pour utiliser l'AWS CLI, les utilisateurs doivent générer :
    - A. une politique de mots de passe.
    - B. une clé d'accès/secrète.
    - C. une politique gérée.
    - D. une clé API.

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: B

    </details>

28. Quel service AWS est utilisé pour fournir du chiffrement pour Amazon EBS ?
    - A. AWS Certificate Manager
    - B. AWS Systems Manager
    - C. AWS KMS
    - D. AWS Config

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: C

    </details>

29. Comment AWS facture-t-il l'utilisation d'AWS Lambda une fois le niveau gratuit dépassé ? (Choisissez deux.)
    - A. Par le temps nécessaire à l'exécution de la fonction Lambda.
    - B. Par le nombre de versions d'une fonction Lambda spécifique.
    - C. Par le nombre de requêtes effectuées pour une fonction Lambda donnée.
    - D. Par le langage de programmation utilisé pour la fonction Lambda.
    - E. Par le nombre total de fonctions Lambda dans un compte AWS.

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: A, C

    </details>

30. Lequel des éléments suivants décrit les relations entre les régions AWS, les zones de disponibilité et les emplacements périphériques ? (Choisissez deux.)
    - A. Il y a plus de régions AWS que de zones de disponibilité.
    - B. Il y a plus d'emplacements périphériques que de régions AWS.
    - C. Un emplacement périphérique est une zone de disponibilité.
    - D. Il y a plus de régions AWS que d'emplacements périphériques.
    - E. Il y a plus de zones de disponibilité que de régions AWS.

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: B, E

    </details>

31. Que fournit AWS Shield Standard ?
    - A. Règles WAF
    - B. Protection DDoS
    - C. Autorisations et accès aux ressources via IAM
    - D. Chiffrement des données

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: B

    </details>

32. Une entreprise souhaite créer ses nouvelles charges de travail d'applications dans le cloud AWS plutôt que d'utiliser des ressources sur site. Quelle dépense peut être réduite en utilisant le cloud AWS ?
    - A. Le coût de l'écriture de code Java ou Node.js personnalisé
    - B. Les tests d'intrusion pour la sécurité
    - C. Le matériel nécessaire pour prendre en charge les nouvelles applications
    - D. L'écriture de cas de test spécifiques pour les applications tierces.

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: C

    </details>

33. Que permet AWS Marketplace aux utilisateurs de faire ? (Choisissez deux.)
    - A. Vendre des instances Amazon EC2 Spot inutilisées.
    - B. Vendre des solutions à d'autres utilisateurs AWS.
    - C. Acheter des logiciels tiers qui s'exécutent sur AWS.
    - D. Acheter des documents de sécurité et de conformité AWS.
    - E. Commander AWS Snowball.

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: B, C

    </details>

34. Que signifie si un utilisateur déploie une architecture cloud hybride sur AWS ?
    - A. Toutes les ressources s'exécutent sur une infrastructure sur site.
    - B. Certaines ressources s'exécutent sur site et d'autres dans un centre de colocation.
    - C. Toutes les ressources s'exécutent dans le cloud AWS.
    - D. Certaines ressources s'exécutent sur site et d'autres dans le cloud AWS.

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: D

    </details>

35. Quel service AWS permet aux utilisateurs d'identifier les changements apportés à une ressource au fil du temps ?
    - A. Amazon Inspector
    - B. AWS Config
    - C. AWS Service Catalog
    - D. AWS IAM

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: B

    </details>

36. Comment une entreprise peut-elle réduire son Coût Total de Possession (TCO) à l'aide d'AWS ?
    - A. En minimisant les dépenses d'investissement importantes
    - B. En n'ayant aucune responsabilité pour les coûts de licence tiers
    - C. En n'ayant aucune dépense opérationnelle
    - D. En faisant gérer les applications par AWS

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: A

    </details>

37. Quelle activité relève de la responsabilité du client dans le cloud AWS selon le modèle de responsabilité partagée AWS ?
    - A. Assurer la connectivité réseau d'AWS vers Internet
    - B. Corriger et résoudre les failles dans l'infrastructure AWS Cloud
    - C. Assurer la sécurité physique des centres de données cloud
    - D. S'assurer que les volumes Amazon EBS sont sauvegardés

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: D

    </details>

38. Quels sont les avantages du cloud AWS ? (Choisissez deux.)
    - A. Coût mensuel fixe
    - B. Pas besoin d'estimer les besoins en capacité
    - C. Délai de mise sur le marché accéléré
    - D. Augmentation des dépenses d'investissement initiales
    - E. Accès physique aux centres de données cloud

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: B, C

    </details>

39. Lors de la comparaison du coût total de possession (TCO) d'une infrastructure sur site avec une architecture cloud, quels coûts doivent être pris en compte ? (Choisissez deux.)
    - A. Les frais de traitement par carte de crédit pour les transactions d'application dans le cloud.
    - B. Le coût d'achat et d'installation du matériel serveur dans les données sur site.
    - C. Le coût d'administration de l'infrastructure, y compris les installations du système d'exploitation et des logiciels, les correctifs, les sauvegardes et la récupération après pannes.
    - D. Les coûts des tests d'intrusion tiers.
    - E. Les coûts publicitaires associés à une campagne permanente à l'échelle de l'entreprise.

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: B, C

    </details>

40. Quelle fonctionnalité AWS permet à une entreprise de profiter des niveaux d'utilisation des services sur plusieurs comptes membres ?
    - A. Politiques de contrôle des services (SCP)
    - B. Facturation consolidée
    - C. Instances réservées All Upfront
    - D. AWS Cost Explorer

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: B

    </details>

41. Quelle est l'une des responsabilités du client selon le modèle de responsabilité partagée AWS ?
    - A. Infrastructure de virtualisation
    - B. Infrastructure réseau
    - C. Sécurité des applications
    - D. Sécurité physique du matériel

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: C

    </details>

42. Qu'est-ce qui aide une entreprise à offrir une expérience à faible latence à ses utilisateurs dans le monde entier ?
    - A. Utiliser une région AWS centrale pour tous les utilisateurs
    - B. Utiliser une deuxième zone de disponibilité dans la région AWS utilisée
    - C. Activer la mise en cache dans la région AWS utilisée
    - D. Utiliser des emplacements périphériques pour rapprocher le contenu de tous les utilisateurs

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: D

    </details>

43. Comment le cloud AWS peut-il augmenter la productivité des équipes utilisateurs après la migration depuis un centre de données sur site ?
    - A. Les utilisateurs n'ont pas à attendre l'approvisionnement de l'infrastructure.
    - B. L'infrastructure cloud AWS est bien plus rapide qu'une infrastructure de centre de données sur site.
    - C. AWS prend en charge la gestion de la configuration des applications pour le compte des utilisateurs.
    - D. Les utilisateurs n'ont pas à traiter les problèmes de sécurité et de conformité.

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: A

    </details>

44. Quel service AWS offre un moyen rapide et automatisé de créer et gérer des comptes AWS ?
    - A. AWS QuickSight
    - B. Amazon Lightsail
    - C. AWS Organizations
    - D. Amazon Connect

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: C

    </details>

45. Quelle fonctionnalité Amazon RDS peut être utilisée pour atteindre la haute disponibilité ?
    - A. Multiples zones de disponibilité
    - B. Instances réservées Amazon
    - C. Stockage IOPS provisionné
    - D. Surveillance améliorée

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: A

    </details>

46. Où les utilisateurs doivent-ils signaler que les ressources AWS sont utilisées à des fins malveillantes ?
    - A. Équipe d'abus AWS
    - B. AWS Shield
    - C. AWS Support
    - D. Forums de développeurs AWS

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: A

    </details>

47. Quel service AWS doit être activé pour suivre tous les changements de compte utilisateur dans la console de gestion AWS ?
    - A. AWS CloudTrail
    - B. Amazon Simple Notification Service (Amazon SNS)
    - C. Journaux de flux VPC
    - D. AWS CloudHSM

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: A

    </details>

48. Quelle est une meilleure pratique de conception du cloud AWS ?
    - A. Couplage étroit des composants
    - B. Point de défaillance unique
    - C. Haute disponibilité
    - D. Sur-approvisionnement des ressources

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: C

    </details>

49. Pourquoi AWS est-il plus économique que les centres de données traditionnels pour les applications avec des charges de travail de calcul variables ?
    - A. Les coûts des instances Amazon Elastic Compute Cloud (Amazon EC2) sont facturés mensuellement.
    - B. Les clients conservent un accès administratif complet à leurs instances Amazon EC2.
    - C. Les instances Amazon EC2 peuvent être lancées à la demande lorsque nécessaire.
    - D. Les clients peuvent exécuter suffisamment d'instances en permanence pour gérer les charges de pointe.

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: C

    </details>

50. Quel service AWS simplifierait la migration d'une base de données vers AWS ?
    - A. AWS Storage Gateway
    - B. AWS Database Migration Service (AWS DMS)
    - C. Amazon Elastic Compute Cloud (Amazon EC2)
    - D. Amazon AppStream 2.0

    <details markdown=1><summary markdown="span">Réponse</summary>

    Correct answer: B

    </details>
