---
layout: exam
---

# Practice Exam 8

1. Quel est le principal avantage de l'association de groupes de sécurité à une instance Amazon RDS ?
    - A. Gère l'accès des utilisateurs et les clés de chiffrement.
    - B. Contrôle les plages d'adresses IP pouvant se connecter à votre instance de base de données.
    - C. Déploie des certificats SSL/TLS pour une utilisation avec votre instance de base de données.
    - D. Distribue le trafic entrant sur plusieurs cibles.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
    </details>

2. Une entreprise souhaite utiliser Amazon Elastic Container Service (Amazon ECS) pour exécuter ses applications conteneurisées. Pour des raisons de conformité, l'entreprise souhaite conserver une visibilité et un contrôle complets sur le cluster de serveurs sous-jacent. Quel type de lancement Amazon ECS répondra à ces exigences ?
    - A. Type de lancement EC2.
    - B. Type de lancement Fargate.
    - C. Type de lancement Lightsail.
    - D. Type de lancement Lambda.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
    </details>

3. Vous avez plusieurs comptes AWS autonomes et souhaitez réduire vos frais mensuels AWS. Que devez-vous faire ?
    - A. Essayer de supprimer les comptes AWS inutiles.
    - B. Ajouter les comptes à une organisation AWS et utiliser la facturation consolidée.
    - C. Suivre les frais AWS engagés par les comptes membres.
    - D. Activer la tarification par paliers AWS avant de provisionner les ressources.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
    </details>

4. Vous avez été chargé d'auditer la sécurité de votre VPC. Dans le cadre de ce processus, vous devez commencer par analyser le trafic entrant et sortant autorisé sur vos instances EC2. Quelles deux parties du VPC devez-vous vérifier pour accomplir cette tâche ?
    - A. ACL réseau et Traffic Manager.
    - B. ACL réseau et sous-réseaux.
    - C. Groupes de sécurité et passerelles Internet.
    - D. Groupes de sécurité et ACL réseau.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
    </details>

5. Que fournit le plan de support AWS « Business » ? (Choisissez DEUX)
    - A. Accès à l'ensemble complet des vérifications Trusted Advisor.
    - B. Service Concierge de support.
    - C. Support avec temps de réponse inférieur à 15 minutes si votre système critique tombe en panne.
    - D. API de support AWS.
    - E. Gestion de compte technique proactive.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A, D
    </details>

6. Vous venez de terminer l'écriture du code de votre application. Quel service peut être utilisé pour automatiser le déploiement et la mise à l'échelle de votre application ?
    - A. Amazon Simple Storage Service.
    - B. AWS Elastic Beanstalk.
    - C. AWS CodeCommit.
    - D. Amazon Elastic File System.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
    </details>

7. Quelle affirmation est vraie concernant la sécurité dans AWS ?
    - A. AWS gère tout ce qui concerne les systèmes d'exploitation EC2.
    - B. Les clients AWS sont responsables de l'application des correctifs des logiciels de base de données s'exécutant sur Amazon EC2.
    - C. Le chiffrement côté serveur est la responsabilité d'AWS.
    - D. AWS est responsable de la sécurité de votre application.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
    </details>

8. Les instances Amazon EC2 sont conceptuellement très similaires aux serveurs traditionnels. Cependant, l'utilisation des instances de serveur Amazon EC2 de la même manière que les instances de serveur matériel traditionnel n'est qu'un point de départ. Quels sont les principaux avantages des instances AWS EC2 par rapport aux serveurs traditionnels ? (Choisissez DEUX)
    - A. Améliore la tolérance aux pannes.
    - B. Offre à votre entreprise une accessibilité à distance transparente.
    - C. Empêche les utilisateurs non autorisés d'accéder à votre réseau.
    - D. Fournit des sauvegardes automatiques des données.
    - E. Peut être mis à l'échelle manuellement en moins de temps.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A, E
    </details>

9. Lesquelles des affirmations suivantes sont vraies concernant la tarification AWS ? (Choisissez DEUX)
    - A. Avec le modèle de tarification pay-as-you-go d'AWS, vous n'avez pas à payer de frais initiaux.
    - B. Vous n'avez aucune responsabilité concernant les coûts de licences logicielles tierces.
    - C. Vous ne payez que pour les services individuels dont vous avez besoin, sans contrats à long terme.
    - D. Pour certains services, vous devez payer des frais de démarrage pour que le service soit opérationnel.
    - E. Il n'y a pas de réservations sur AWS, vous ne payez que ce que vous utilisez.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A, C
    </details>

10. Quel service AWS fournit le moyen le PLUS SIMPLE de configurer et de gérer un environnement AWS multi-compte sécurisé et bien architecturé ?
    - A. AWS Control Tower.
    - B. Amazon Macie.
    - C. AWS Systems Manager Patch Manager.
    - D. AWS Security Hub.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
    </details>

11. Une entreprise gère une grande application web qui doit toujours être disponible. L'application a tendance à ralentir lorsque l'utilisation du CPU dépasse 60 %. Comment peuvent-ils suivre quand l'utilisation du CPU dépasse 60 % pour l'une des instances EC2 de leur compte ?
    - A. Utiliser CloudFront pour surveiller l'utilisation du CPU.
    - B. Définir le seuil CPU d'AWS Config à 60 % pour recevoir une notification lorsque l'utilisation EC2 dépasse cette valeur.
    - C. Utiliser les alarmes CloudWatch pour surveiller le CPU et alerter lorsque l'utilisation du CPU est >= 60 %.
    - D. Utiliser SNS pour surveiller l'utilisation du serveur.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
    </details>

12. Quelle est l'option de stockage recommandée lors de l'hébergement d'une base de données fréquemment modifiée sur une instance Amazon EC2 ?
    - A. Amazon EBS.
    - B. Amazon RDS.
    - C. Vous ne pouvez pas exécuter une base de données dans une instance Amazon EC2.
    - D. Amazon DynamoDB.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
    </details>

13. Vous travaillez en tant qu'ingénieur de fiabilité de site (SRE) dans un environnement AWS. Lequel des services suivants vous aide à surveiller vos applications ?
    - A. Amazon CloudWatch.
    - B. Amazon CloudSearch.
    - C. Amazon Elastic MapReduce.
    - D. Amazon CloudHSM.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
    </details>

14. Quels facteurs déterminent la façon dont vous êtes facturé lors de l'utilisation d'AWS Lambda ? (Choisissez DEUX)
    - A. Stockage consommé.
    - B. Nombre de requêtes vers vos fonctions.
    - C. Nombre de volumes.
    - D. Groupes de placement.
    - E. Temps de calcul consommé.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B, E
    </details>

15. Quelles sont les principales différences entre un utilisateur IAM et un rôle IAM dans AWS ? (Choisissez DEUX)
    - A. Un utilisateur IAM est uniquement associé à une seule personne, tandis qu'un rôle est destiné à être assumé par quiconque en a besoin.
    - B. Un utilisateur IAM dispose d'identifiants permanents associés, tandis qu'un rôle dispose d'identifiants temporaires associés.
    - C. Les utilisateurs IAM sont plus économiques que les rôles IAM.
    - D. Un rôle est uniquement associé à une seule personne, tandis qu'un utilisateur IAM est destiné à être assumé par quiconque en a besoin.
    - E. Un utilisateur IAM dispose d'identifiants temporaires associés, tandis qu'un rôle dispose d'identifiants permanents associés.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A, B
    </details>

16. Lesquelles des actions suivantes peuvent réduire les coûts d'Amazon EBS ? (Choisissez DEUX)
    - A. Supprimer les compartiments inutilisés.
    - B. Utiliser des réservations.
    - C. Supprimer les snapshots inutiles.
    - D. Changer le type du volume.
    - E. Distribuer les requêtes sur plusieurs volumes.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C, D
    </details>

17. Que fait Amazon GuardDuty pour protéger les comptes et charges de travail AWS ?
    - A. Notifie les clients AWS des événements d'abus une fois qu'ils sont signalés.
    - B. Surveille en permanence l'infrastructure AWS et aide à détecter les menaces telles que la reconnaissance d'attaquants ou la compromission de comptes.
    - C. Aide les clients AWS à identifier la cause première des problèmes de sécurité potentiels.
    - D. Vérifie les groupes de sécurité pour les règles qui permettent un accès non restreint aux ressources AWS.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
    </details>

18. Quel service de base de données devriez-vous utiliser si votre application et votre schéma de données nécessitent des « jointures » ou des transactions complexes ?
    - A. Amazon RDS.
    - B. AWS Outposts.
    - C. Amazon DocumentDB.
    - D. Amazon DynamoDB.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
    </details>

19. Lequel des éléments suivants vous permet de catégoriser, gérer et filtrer plus facilement vos ressources ?
    - A. Amazon CloudWatch.
    - B. AWS Service Catalog.
    - C. AWS Directory Service.
    - D. AWS Tagging.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
    </details>

20. Que devez-vous prendre en compte lors du stockage de données dans Amazon Glacier ?
    - A. Amazon Glacier n'accepte que les données dans un format compressé.
    - B. Glacier peut uniquement être utilisé pour stocker des données fréquemment consultées et des archives de données.
    - C. Amazon Glacier ne fournit pas de récupération immédiate des données.
    - D. Attachez Glacier à une instance EC2 pour pouvoir stocker des données.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
    </details>

21. Des ingénieurs perdent beaucoup de temps et d'efforts à gérer des logiciels de calcul par lots dans des centres de données traditionnels. Lequel des services AWS suivants leur permet d'exécuter facilement des milliers de travaux de calcul par lots ?
    - A. Amazon EC2.
    - B. AWS Batch.
    - C. Lambda@Edge.
    - D. AWS Fargate.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
    </details>

22. Comment pouvez-vous augmenter la tolérance aux pannes de votre application hébergée dans AWS ?
    - A. Déployer votre application sur plusieurs instances EC2.
    - B. Déployer votre application dans plusieurs zones de disponibilité.
    - C. Héberger votre application sur un type d'instance EC2 puissant au lieu de plusieurs instances plus petites.
    - D. Déployer les ressources d'application sous-jacentes sur plusieurs sous-réseaux.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
    </details>

23. Lesquels des plans de support AWS suivants vous donnent accès 24h/24 et 7j/7 aux ingénieurs du support Cloud via e-mail et téléphone ? (Choisissez DEUX)
    - A. Developer.
    - B. Premium.
    - C. Enterprise.
    - D. Standard.
    - E. Business.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C, E
    </details>

24. Lesquels des éléments suivants nécessitent un ID de clé d'accès et une clé d'accès secrète pour obtenir un accès programmatique à long terme aux ressources AWS ? (Choisissez DEUX)
    - A. Groupe IAM.
    - B. Utilisateur IAM.
    - C. Rôle IAM.
    - D. Utilisateur root du compte AWS.
    - E. TAM.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B, D
    </details>

25. Quel est un avantage du principe d'architecture « Couplage faible » ?
    - A. Il élimine le besoin de gestion des changements.
    - B. Il permet la réplication inter-régions.
    - C. Il aide les clients AWS à réduire l'accès privilégié aux ressources AWS.
    - D. Il permet de modifier des composants ou services d'application individuels sans affecter les autres composants.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
    </details>

26. Une entreprise doit héberger une application big data sur AWS en utilisant des instances EC2. Lequel des services de stockage AWS suivants choisiraient-ils pour obtenir automatiquement un débit élevé vers plusieurs nœuds de calcul ?
    - A. Amazon Elastic Block Store.
    - B. AWS Storage Gateway.
    - C. Amazon Elastic File System.
    - D. S3.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
    </details>

27. Lequel des modèles de déploiement de cloud computing suivants élimine le besoin d'exploiter et de maintenir des centres de données physiques ?
    - A. Sur site.
    - B. IaaS.
    - C. PaaS.
    - D. Cloud.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
    </details>

28. Quels sont les avantages du service AWS Marketplace ? (Choisissez DEUX)
    - A. Protège les clients en effectuant des vérifications de sécurité périodiques sur les produits répertoriés.
    - B. Facturation à la seconde.
    - C. Propose des options moins chères pour l'achat d'instances Amazon EC2 On-Demand.
    - D. Propose des options de tarification flexibles adaptées à la plupart des besoins des clients.
    - E. Propose des solutions logicielles qui s'exécutent sur AWS ou tout autre fournisseur cloud.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D, E
    </details>

29. Quel est l'avantage de la réplication automatique des volumes Amazon EBS au sein de la même zone de disponibilité ?
    - A. Élasticité.
    - B. Durabilité.
    - C. Traçabilité.
    - D. Accessibilité.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
    </details>

30. Vous prévoyez de lancer une campagne publicitaire ce week-end pour promouvoir un nouveau produit numérique. On s'attend à de forts pics de charge pendant la période de campagne et vous ne pouvez pas vous permettre de temps d'arrêt. Vous avez besoin de ressources de calcul supplémentaires pour gérer la charge supplémentaire. Quelle est l'option d'achat d'instances EC2 la plus économique pour ce travail ?
    - A. Savings Plans.
    - B. Instances Spot.
    - C. Instances réservées.
    - D. Instances On-Demand.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
    </details>

31. Lequel des services AWS suivants s'intègre avec AWS Shield et AWS Web Application Firewall (AWS WAF) pour se protéger contre les attaques DDoS des couches réseau et application ?
    - A. Amazon EFS.
    - B. AWS Secrets Manager.
    - C. AWS Systems Manager.
    - D. Amazon CloudFront.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
    </details>

32. Lequel des services suivants est utilisé pour chiffrer les volumes EBS ?
    - A. AWS WAF.
    - B. AWS KMS.
    - C. Amazon Macie.
    - D. Amazon GuardDuty.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
    </details>

33. L'administrateur du compte AWS de votre entreprise a été licencié. Avec les autorisations qui lui avaient été accordées en tant qu'administrateur, il a pu créer plusieurs comptes utilisateur IAM et clés d'accès. De plus, vous n'êtes pas sûr qu'il ait accès au compte root AWS ou non. Que devez-vous faire immédiatement pour protéger votre infrastructure AWS ? (Choisissez DEUX)
    - A. Télécharger toutes les politiques attachées dans un endroit sûr.
    - B. Supprimer tous les comptes IAM et les recréer.
    - C. Utiliser le service CloudWatch pour vérifier tous les appels API effectués dans votre compte depuis le licenciement de l'administrateur.
    - D. Faire pivoter toutes les clés d'accès.
    - E. Changer l'adresse e-mail et le mot de passe du compte root et activer MFA.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D, E
    </details>

34. À quoi sert le service Amazon ElastiCache ? (Choisissez DEUX)
    - A. Fournir un service de stockage de données en mémoire.
    - B. Réduire les coûts de livraison en utilisant les emplacements périphériques.
    - C. Améliorer les performances des applications web.
    - D. Fournir un cache compatible Chef pour accélérer la réponse des applications.
    - E. Distribuer les requêtes sur plusieurs instances.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A, C
    </details>

35. L'élasticité du cloud AWS permet aux clients d'économiser des coûts par rapport aux fournisseurs d'hébergement traditionnels. Que peuvent faire les clients AWS pour bénéficier de l'élasticité du cloud AWS ? (Choisissez DEUX)
    - A. Déployer vos ressources dans plusieurs zones de disponibilité.
    - B. Utiliser Amazon EC2 Auto Scaling.
    - C. Déployer vos ressources dans une autre région.
    - D. Utiliser Elastic Load Balancing.
    - E. Utiliser le calcul serverless autant que possible.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B, E
    </details>

36. Quels sont certains des avantages de l'utilisation des instances EC2 On-Demand ? (Choisissez DEUX)
    - A. Elles fournissent de la capacité gratuite lors du test de vos nouvelles applications.
    - B. Elles sont moins chères que toutes les autres options EC2.
    - C. Elles suppriment le besoin d'acheter de la capacité « filet de sécurité » pour gérer les pics de trafic périodiques.
    - D. Elles ne nécessitent que 1 à 2 jours pour la configuration.
    - E. Vous pouvez augmenter ou diminuer votre capacité de calcul en fonction des exigences de votre application.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C, E
    </details>

37. Chaque région AWS est composée de plusieurs zones de disponibilité. Lequel des éléments suivants décrit le mieux ce qu'est une zone de disponibilité ?
    - A. C'est un centre de données conçu pour être complètement isolé des autres centres de données de la même région.
    - B. C'est une collection de centres de données distribués dans plusieurs pays.
    - C. C'est un réseau logiquement isolé du cloud AWS.
    - D. C'est un emplacement distinct au sein d'une région qui est isolé des défaillances dans les autres zones de disponibilité.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
    </details>

38. AWS offre des capacités de reprise après sinistre en permettant aux clients de déployer des infrastructures dans plusieurs [...].
    - A. Régions.
    - B. Dispositifs de transport.
    - C. Plans de support.
    - D. Emplacements périphériques.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
    </details>

39. Une entreprise de services financiers décide de migrer l'une de ses applications vers AWS. L'application traite des données sensibles, telles que des informations de carte de crédit, et doit s'exécuter dans un environnement conforme PCI. Lesquelles des responsabilités suivantes incombent à l'entreprise lors de la création d'un environnement conforme PCI dans AWS ? (Choisissez DEUX)
    - A. Commencer immédiatement le processus de migration car tous les services AWS sont conformes PCI.
    - B. S'assurer que les services AWS sont correctement configurés pour répondre à toutes les normes PCI DSS.
    - C. Restreindre tout accès aux données des titulaires de cartes et créer une politique qui aborde la sécurité de l'information pour tout le personnel.
    - D. Configurer l'infrastructure sous-jacente des services AWS pour répondre à toutes les exigences PCI DSS.
    - E. S'assurer que toutes les exigences de sécurité physique PCI DSS sont respectées.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B, C
    </details>

40. Quelle est la quantité maximale de données pouvant être stockées dans S3 dans un seul compte AWS ?
    - A. 100 pétaoctets.
    - B. Stockage virtuellement illimité.
    - C. 5 téraoctets.
    - D. 10 exaoctets.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
    </details>

41. Quel pilier du cadre AWS Well-Architected fournit des recommandations pour aider les clients à sélectionner les bonnes ressources de calcul en fonction des exigences de la charge de travail ?
    - A. Excellence opérationnelle.
    - B. Sécurité.
    - C. Efficacité des performances.
    - D. Fiabilité.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
    </details>

42. Quel service AWS livre des données, des vidéos, des applications et des API aux utilisateurs mondiaux avec une faible latence et des vitesses de transfert élevées ?
    - A. Amazon Route 53.
    - B. Amazon Connect.
    - C. Amazon CloudFront.
    - D. Amazon EC2.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
    </details>

43. Lesquelles des étapes suivantes doivent être suivies par un client lors de la réalisation de tests de pénétration sur AWS ?
    - A. Effectuer des tests de pénétration à l'aide d'Amazon Inspector, puis notifier le support AWS.
    - B. Demander et attendre l'approbation de l'équipe de sécurité interne du client, puis effectuer les tests.
    - C. Notifier le support AWS, puis effectuer les tests immédiatement.
    - D. Demander et attendre l'approbation du support AWS, puis effectuer les tests.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
    </details>

44. Quel outil de gestion des coûts AWS vous permet de consulter les données les plus granulaires de votre facture AWS ?
    - A. AWS Cost Explorer.
    - B. AWS Budgets.
    - C. Rapport AWS Cost and Usage.
    - D. Tableau de bord de facturation AWS.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
    </details>

45. Quel élément de l'infrastructure mondiale AWS se compose d'un ou plusieurs centres de données discrets, chacun avec une alimentation, une mise en réseau et une connectivité redondantes, hébergés dans des installations séparées ?
    - A. Régions AWS.
    - B. Zones de disponibilité.
    - C. Emplacements périphériques.
    - D. Amazon CloudFront.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
    </details>

46. Sur combien de zones de disponibilité les ressources de calcul doivent-elles être provisionnées pour atteindre une haute disponibilité ?
    - A. Un minimum d'une.
    - B. Un minimum de deux.
    - C. Un minimum de trois.
    - D. Un minimum de quatre ou plus.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
    </details>

47. Les multiples régions du cloud AWS sont un exemple de :
    - A. Agilité.
    - B. Infrastructure mondiale.
    - C. Élasticité.
    - D. Tarification pay-as-you-go.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
    </details>

48. Quel service AWS peut être utilisé pour lancer manuellement des instances en fonction des besoins en ressources ?
    - A. Amazon EBS.
    - B. Amazon S3.
    - C. Amazon EC2.
    - D. Amazon ECS.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
    </details>

49. Quel est le modèle recommandé pour concevoir une architecture hautement disponible sur AWS ?
    - A. S'assurer que les composants disposent d'une connectivité réseau à faible latence.
    - B. Exécuter suffisamment d'instances Amazon EC2 pour fonctionner à la charge maximale.
    - C. S'assurer que l'application est conçue pour accommoder la défaillance de n'importe quel composant unique.
    - D. Utiliser une application monolithique qui gère toutes les opérations.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
    </details>

50. Quelles caractéristiques AWS rendent AWS rentable pour une charge de travail avec une demande utilisateur dynamique ? (Choisissez DEUX)
    - A. Haute disponibilité.
    - B. Modèle de sécurité partagée.
    - C. Élasticité.
    - D. Tarification pay-as-you-go.
    - E. Fiabilité.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C, D
    </details>
