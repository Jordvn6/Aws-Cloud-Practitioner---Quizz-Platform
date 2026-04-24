---
layout: exam
---

# Practice Exam 5

1. Une entreprise utilise des instances EC2 pour faire fonctionner son site d'e-commerce sur la plateforme AWS. Si le site devient indisponible, l'entreprise perdra une somme d'argent significative pour chaque minute d'indisponibilité. Quel principe de conception l'entreprise devrait-elle utiliser pour minimiser le risque d'interruption ?
    - A. Moindre privilège.
    - B. Pilot Light.
    - C. Tolérance aux pannes.
    - D. Multi-threading.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
    </details>

2. Vous décidez d'acheter une instance réservée pour une durée d'un an. Quelle option offre la plus grande remise totale ?
    - A. Réservation avec paiement total initial.
    - B. Toutes les options de paiement des instances réservées offrent le même niveau de remise.
    - C. Réservation avec paiement initial partiel.
    - D. Réservation sans paiement initial.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
    </details>

3. Quelles fonctionnalités AWS offre-t-il pour aider à protéger vos données dans le cloud ? (Choisir DEUX)
    - A. Contrôle d'accès.
    - B. Appareils MFA physiques.
    - C. Chiffrement des données.
    - D. Stockage illimité.
    - E. Équilibrage de charge.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A, C
    </details>

4. Un client AWS a utilisé une instance Amazon Linux pendant 2 heures, 5 minutes et 9 secondes, et une instance CentOS pendant 4 heures, 23 minutes et 7 secondes. Pour combien de temps le client sera-t-il facturé ?
    - A. 3 heures pour l'instance Linux et 5 heures pour l'instance CentOS.
    - B. 2 heures, 5 minutes et 9 secondes pour l'instance Linux et 4 heures, 23 minutes et 7 secondes pour l'instance CentOS.
    - C. 2 heures, 5 minutes et 9 secondes pour l'instance Linux et 5 heures pour l'instance CentOS.
    - D. 3 heures pour l'instance Linux et 4 heures, 23 minutes et 7 secondes pour l'instance CentOS.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C

      Explanation:
      - La tarification est par heure d'instance consommée pour chaque instance, depuis le lancement d'une instance jusqu'à sa résiliation ou son arrêt.
      - Chaque heure d'instance partielle consommée sera facturée à la seconde pour les instances Linux, Windows, Windows avec SQL Enterprise, Windows avec SQL Standard et Windows avec SQL Web, et comme une heure complète pour tous les autres types d'instances.
    </details>

5. Quelle est la fonctionnalité de support AWS qui permet aux clients de gérer les cas de support par programmation ?
    - A. AWS Trusted Advisor.
    - B. AWS Operations Support.
    - C. AWS Support API.
    - D. AWS Personal Health Dashboard.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
    </details>

6. Quelles méthodes peuvent être utilisées par les clients pour interagir avec AWS Identity and Access Management (IAM) ? (Choisir DEUX)
    - A. AWS CLI.
    - B. Groupes de sécurité AWS.
    - C. AWS SDKs.
    - D. Listes de contrôle d'accès réseau AWS.
    - E. AWS CodeCommit.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A, C
    </details>

7. Lesquels des éléments suivants sont des types d'identités AWS Identity and Access Management (IAM) ? (Choisir DEUX)
    - A. Groupes de ressources AWS.
    - B. Politiques IAM.
    - C. Rôles IAM.
    - D. Utilisateurs IAM.
    - E. AWS Organizations.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C, D
    </details>

8. Quelle fonctionnalité Amazon RDS facilite le déchargement de l'activité de lecture de la base de données ?
    - A. Instantanés de base de données.
    - B. Déploiements Multi-AZ.
    - C. Sauvegardes automatiques.
    - D. Répliques de lecture.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
    </details>

9. Comment AWS informe-t-il les clients des événements de sécurité et de confidentialité liés aux services AWS ?
    - A. En utilisant le service AWS ACM.
    - B. En utilisant des bulletins de sécurité.
    - C. En utilisant la console de gestion AWS.
    - D. En utilisant des ressources de conformité.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
    </details>

10. Quelle entité IAM peut être le mieux utilisée pour accorder un accès temporaire à vos ressources AWS ?
    - A. Utilisateurs IAM.
    - B. Paire de clés.
    - C. Rôles IAM.
    - D. Groupes IAM.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
    </details>

11. Une entreprise dispose d'une application web hébergée sur une seule instance EC2 et approche les 100 % d'utilisation du processeur pendant les charges de pointe. Plutôt que de faire évoluer le serveur verticalement, l'entreprise a décidé de déployer trois instances Amazon EC2 en parallèle et de distribuer le trafic entre les trois serveurs. Quel service AWS l'entreprise devrait-elle utiliser pour distribuer le trafic de manière uniforme ?
    - A. AWS Global Accelerator.
    - B. AWS Application Load Balancer (ALB).
    - C. Amazon CloudFront.
    - D. Transit VPC.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
    </details>

12. Laquelle des approches suivantes vous aidera à éliminer les erreurs humaines et à automatiser le processus de création et de mise à jour de votre environnement AWS ?
    - A. Utiliser des outils d'automatisation de tests logiciels.
    - B. Utiliser AWS CodeDeploy pour créer et automatiser votre environnement AWS.
    - C. Utiliser du code pour provisionner et exploiter votre infrastructure AWS.
    - D. Migrer toutes vos applications vers un hôte dédié.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
    </details>

13. Une entreprise cherche à mieux sécuriser son compte AWS contre les accès non autorisés. Laquelle des options ci-dessous le client peut-il utiliser pour atteindre cet objectif ?
    - A. Restreindre tout appel API effectué via des SDK ou CLI.
    - B. Créer un compte IAM pour chaque département de l'entreprise (Développement, QA, Production) et le partager entre tout le personnel de ce département.
    - C. Exiger une authentification multi-facteurs (MFA) pour tout accès utilisateur IAM.
    - D. Configurer deux mots de passe de connexion.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
    </details>

14. Quel service AWS offre des remises sur volume basées sur l'utilisation ?
    - A. Amazon VPC.
    - B. Amazon S3.
    - C. Amazon Lightsail.
    - D. AWS Cost Explorer.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
    </details>

15. Lesquels des facteurs suivants devraient être pris en compte lors de la détermination de la région dans laquelle les ressources AWS seront déployées ? (Choisir DEUX)
    - A. Le niveau de sécurité de la région AWS.
    - B. Souveraineté des données.
    - C. Coût.
    - D. Le nombre prévu de VPC.
    - E. Proximité géographique avec l'emplacement de l'entreprise.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B, C
    </details>

16. Vous exploitez une application web de services financiers sur AWS. L'application utilise une base de données MySQL pour stocker les données. Lequel des services AWS suivants améliorerait les performances de votre application en vous permettant de récupérer des informations à partir de caches en mémoire rapides ?
    - A. Amazon EFS.
    - B. Amazon Neptune.
    - C. Amazon ElastiCache.
    - D. DAX.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
    </details>

17. Quels sont les avantages de l'utilisation de groupes Auto Scaling pour les instances EC2 ?
    - A. Les groupes Auto Scaling mettent en cache les réponses les plus récentes dans les emplacements Edge mondiaux pour réduire la latence et améliorer les performances.
    - B. Les groupes Auto Scaling font évoluer les instances EC2 dans plusieurs zones de disponibilité pour augmenter la disponibilité et la tolérance aux pannes des applications.
    - C. Les groupes Auto Scaling font évoluer les instances EC2 dans plusieurs régions pour réduire la latence pour les utilisateurs mondiaux.
    - D. Les groupes Auto Scaling distribuent le trafic des applications dans plusieurs zones de disponibilité pour améliorer les performances.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
    </details>

18. L'écart de TCO entre l'infrastructure AWS et l'infrastructure traditionnelle s'est élargi au cours des dernières années. Lequel des éléments suivants pourrait en être la raison ?
    - A. AWS aide les clients à investir davantage dans les dépenses d'investissement.
    - B. AWS automatise toutes les opérations d'infrastructure, ce qui permet aux clients d'économiser davantage sur les coûts des ressources humaines.
    - C. AWS continue de réduire le coût du cloud computing pour ses clients.
    - D. AWS sécurise les ressources AWS sans frais supplémentaires.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
    </details>

19. Lesquels des exemples suivants illustrent la responsabilité du client de mettre en œuvre la « sécurité DANS le cloud » ? (Choisir DEUX)
    - A. Créer un schéma pour une application.
    - B. Remplacer le matériel physique.
    - C. Créer un nouvel hyperviseur.
    - D. Gestion des correctifs de l'infrastructure sous-jacente.
    - E. Chiffrement du système de fichiers.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A, E
    </details>

20. Lequel des éléments suivants est un type d'appareil MFA que les clients peuvent utiliser pour protéger leurs ressources AWS ?
    - A. AWS CloudHSM.
    - B. Clé de sécurité U2F.
    - C. Clés d'accès AWS.
    - D. Paire de clés AWS.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
    </details>

21. Une entreprise cherche à déployer une application .NET existante sur AWS aussi rapidement que possible. Quel service AWS le client devrait-il utiliser pour atteindre cet objectif ?
    - A. Amazon SNS.
    - B. AWS Elastic Beanstalk.
    - C. AWS Systems Manager.
    - D. AWS Trusted Advisor.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
    </details>

22. Lequel des éléments suivants n'est PAS un facteur lors de l'estimation des coûts d'Amazon EC2 ? (Choisir DEUX)
    - A. La durée de fonctionnement des instances.
    - B. Le nombre de groupes de sécurité.
    - C. Les adresses Elastic IP allouées.
    - D. Le nombre de zones hébergées.
    - E. Le nombre d'instances.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B, D
    </details>

23. Quel service AWS aide les entreprises à étendre leur stockage sur site vers AWS de manière rentable ?
    - A. AWS Data Pipeline.
    - B. AWS Storage Gateway.
    - C. Amazon Aurora.
    - D. Amazon EFS.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
    </details>

24. Une entreprise crée une plateforme de stockage cloud en ligne. Elle a besoin d'un service de stockage capable de mettre à l'échelle la capacité automatiquement tout en minimisant les coûts. Quel service de stockage AWS l'entreprise devrait-elle utiliser pour répondre à ces exigences ?
    - A. Amazon Simple Storage Service.
    - B. Amazon Elastic Block Store.
    - C. Amazon Elastic Container Service.
    - D. AWS Storage Gateway.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
    </details>

25. Vous venez d'embaucher un administrateur système qualifié pour rejoindre votre équipe. Comme d'habitude, vous avez créé un nouvel utilisateur IAM pour lui permettre d'interagir avec les services AWS. Le premier jour, vous lui demandez de créer des instantanés de tous les volumes Amazon EBS existants et de les enregistrer dans un nouveau bucket Amazon S3. Cependant, le nouveau membre vous rapporte qu'il est incapable de créer ni des instantanés EBS ni des buckets S3. Qu'est-ce qui pourrait l'empêcher d'accomplir cette tâche simple ?
    - A. EBS et S3 ne sont accessibles qu'au propriétaire du compte root.
    - B. L'administrateur système doit d'abord contacter le support AWS pour activer son nouveau compte IAM.
    - C. Il n'y a pas assez d'espace dans S3 pour stocker les instantanés.
    - D. Il y a un refus implicite pour tous les nouveaux utilisateurs.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
    </details>

26. Un auditeur externe demande un journal de tous les accès aux ressources AWS du compte de l'entreprise. Lequel des services suivants fournira à l'auditeur les informations demandées ?
    - A. AWS CloudTrail.
    - B. Amazon CloudFront.
    - C. AWS CloudFormation.
    - D. Amazon CloudWatch.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
    </details>

27. Laquelle des options ci-dessous est vraie concernant Amazon Cloud Directory ?
    - A. Amazon Cloud Directory permet l'organisation de hiérarchies de données sur plusieurs dimensions.
    - B. Amazon Cloud Directory permet l'analyse de flux vidéo et de données en temps réel.
    - C. Amazon Cloud Directory permet aux utilisateurs d'accéder à AWS avec leurs informations d'identification Active Directory existantes.
    - D. Amazon Cloud Directory permet l'enregistrement et la gestion des noms de domaine.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
    </details>

28. Un utilisateur a ouvert un cas de support « Système de production en panne » pour obtenir de l'aide du support AWS après une interruption du système de production. Quel est le temps de réponse attendu pour ce type de cas de support ?
    - A. 12 heures.
    - B. 15 minutes.
    - C. 24 heures.
    - D. Une heure.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
    </details>

29. Laquelle des options ci-dessous est une bonne pratique pour rendre votre application sur AWS hautement disponible ?
    - A. Déployer l'application dans au moins deux zones de disponibilité.
    - B. Utiliser Elastic Load Balancing (ELB) dans plusieurs régions AWS.
    - C. Déployer le code de l'application sur au moins deux serveurs dans la même zone de disponibilité.
    - D. Réécrire le code de l'application pour gérer toutes les requêtes entrantes.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
    </details>

30. Lesquels des éléments suivants devraient être pris en compte lors d'une analyse TCO concernant les coûts d'exploitation d'une application sur AWS par rapport à un déploiement sur site ? (Choisir DEUX)
    - A. Coûts de main-d'œuvre et d'informatique.
    - B. Refroidissement et consommation d'énergie.
    - C. Puissance de calcul Amazon EBS.
    - D. Architecture logicielle.
    - E. Compatibilité logicielle.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A, B
    </details>

31. Votre entreprise exige un temps de réponse inférieur à 15 minutes pour les interactions de support concernant leurs systèmes critiques hébergés sur AWS si ces systèmes tombent en panne. Quel plan de support AWS cette entreprise devrait-elle utiliser ?
    - A. Support Basic AWS.
    - B. Support Developer AWS.
    - C. Support Business AWS.
    - D. Support Enterprise AWS.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
    </details>

32. Lesquelles des offres AWS suivantes sont des services sans serveur ? (Choisir DEUX)
    - A. Amazon EC2.
    - B. AWS Lambda.
    - C. Amazon DynamoDB.
    - D. Amazon EMR.
    - E. Amazon RDS.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B, C
    </details>

33. Quel service AWS vous permet d'acheter et de déployer rapidement des certificats SSL/TLS ?
    - A. Amazon GuardDuty.
    - B. AWS ACM.
    - C. Amazon Detective.
    - D. AWS WAF.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
    </details>

34. Quel service AWS fournit une intégration avec Chef pour automatiser la configuration des instances EC2 ?
    - A. AWS Config.
    - B. AWS OpsWorks.
    - C. AutoScaling.
    - D. AWS CloudFormation.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
    </details>

35. Un client cherche à stocker des objets dans son environnement AWS et à rendre ces objets téléchargeables sur Internet. Quel service AWS peut être utilisé pour accomplir cela ?
    - A. Amazon EBS.
    - B. Amazon EFS.
    - C. Amazon S3.
    - D. Amazon Instance Store.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
    </details>

36. Lesquels des services suivants peuvent être utilisés pour surveiller les requêtes HTTP et HTTPS transmises à Amazon CloudFront ?
    - A. AWS WAF.
    - B. Amazon CloudWatch.
    - C. AWS Cloud9.
    - D. AWS CloudTrail.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
    </details>

37. Une entreprise migre une application web vers AWS. La capacité de calcul de l'application est continuellement utilisée tout au long de l'année. Laquelle des options ci-dessous offre à l'entreprise la solution la plus rentable ?
    - A. Instances à la demande.
    - B. Hôtes dédiés.
    - C. Instances Spot.
    - D. Instances réservées.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
    </details>

38. Une entreprise souhaite accorder à un nouvel employé un accès à long terme pour gérer les bases de données Amazon DynamoDB. Laquelle des meilleures pratiques suivantes est recommandée pour accorder ces permissions ?
    - A. Créer un rôle IAM et attacher une politique avec des permissions d'accès Amazon DynamoDB.
    - B. Créer un rôle IAM et attacher une politique avec des permissions d'accès administrateur.
    - C. Créer un utilisateur IAM et attacher une politique avec des permissions d'accès Amazon DynamoDB.
    - D. Créer un utilisateur IAM et attacher une politique avec des permissions d'accès administrateur.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
    </details>

39. Lors de l'octroi d'autorisations aux applications s'exécutant sur des instances Amazon EC2, laquelle des pratiques suivantes est considérée comme la meilleure ?
    - A. Générer de nouvelles clés d'accès IAM chaque fois que vous déléguez des autorisations.
    - B. Stocker les informations d'identification AWS requises directement dans le code de l'application.
    - C. Utiliser des informations d'identification de sécurité temporaires (rôles IAM) au lieu de clés d'accès à long terme.
    - D. Ne rien faire ; les applications qui s'exécutent sur des instances Amazon EC2 n'ont pas besoin d'autorisations pour interagir avec d'autres services ou ressources AWS.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: C
    </details>

40. Lequel des éléments suivants aidera les clients AWS à économiser sur les coûts lors de la migration de leurs charges de travail vers AWS ?
    - A. Utiliser des serveurs au lieu de services gérés.
    - B. Utiliser des licences logicielles tierces existantes sur AWS.
    - C. Migrer les charges de travail de production vers les emplacements Edge AWS au lieu des régions AWS.
    - D. Utiliser AWS Outposts pour exécuter toutes les charges de travail dans un environnement optimisé pour les coûts.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
    </details>

41. Une organisation dispose d'une application héritée conçue avec une architecture monolithique. Quel service AWS peut être utilisé pour découpler les composants de l'application ?
    - A. Amazon SQS.
    - B. Virtual Private Gateway.
    - C. AWS Artifact.
    - D. Amazon CloudFront.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
    </details>

42. Lesquels des éléments suivants peuvent être utilisés pour activer l'authentification multi-facteurs virtuelle ? (Choisir DEUX)
    - A. Amazon Connect.
    - B. AWS CLI.
    - C. AWS Identity and Access Management (IAM).
    - D. Amazon SNS.
    - E. Amazon Virtual Private Cloud.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B, C
    </details>

43. Selon les meilleures pratiques, laquelle des options ci-dessous est la mieux adaptée au traitement d'un grand nombre de fichiers binaires ?
    - A. Mise à l'échelle verticale des instances EC2.
    - B. Exécution d'instances RDS en parallèle.
    - C. Mise à l'échelle verticale des instances RDS.
    - D. Exécution d'instances EC2 en parallèle.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
    </details>

44. Une entreprise prévoit d'utiliser Amazon S3 et Amazon CloudFront pour distribuer ses cours vidéo dans le monde entier. Quel outil l'entreprise peut-elle utiliser pour estimer les coûts de ces services ?
    - A. AWS Cost Explorer.
    - B. AWS Pricing Calculator.
    - C. AWS Budgets.
    - D. AWS Cost & Usage Report.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
    </details>

45. Que devriez-vous faire si vous voyez des ressources, dont vous ne vous souvenez pas avoir créées, dans la console de gestion AWS ? (Choisir DEUX)
    - A. Arrêter tous les services en cours d'exécution et ouvrir une enquête.
    - B. Donner votre mot de passe de compte root au support AWS pour qu'il puisse aider à résoudre les problèmes et sécuriser le compte.
    - C. Vérifier les journaux AWS CloudTrail et supprimer tous les utilisateurs IAM ayant accès à vos ressources.
    - D. Ouvrir une enquête et supprimer tous les utilisateurs IAM potentiellement compromis.
    - E. Changer votre mot de passe de compte root AWS et les mots de passe de tous les utilisateurs IAM.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D, E
    </details>

46. Une pratique clé lors de la conception de solutions sur AWS est de minimiser les dépendances entre les composants afin que la défaillance d'un seul composant n'impacte pas les autres composants. Comment s'appelle cette pratique ?
    - A. Couplage élastique.
    - B. Couplage lâche.
    - C. Couplage évolutif.
    - D. Couplage étroit.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B
    </details>

47. Quel service AWS offre un système de fichiers NFS pouvant être monté simultanément à partir de plusieurs instances EC2 ?
    - A. Amazon Elastic File System.
    - B. Amazon Simple Storage Service.
    - C. Amazon Elastic Block Store.
    - D. AWS Storage Gateway.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: A
    </details>

48. Les zones de disponibilité au sein d'une région sont connectées via des liens à faible latence. Lequel des éléments suivants est un avantage de ces liens ?
    - A. Créer une connexion privée vers votre centre de données.
    - B. Atteindre une haute disponibilité mondiale.
    - C. Automatiser le processus de provisionnement de nouvelles ressources de calcul.
    - D. Rendre possible la réplication synchrone de vos données.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: D
    </details>

49. Lesquels des énoncés suivants sont vrais concernant les langages pris en charge par AWS Lambda ? (Choisir DEUX)
    - A. Lambda ne prend en charge que Python et Node.js, mais des plugins tiers sont disponibles pour convertir du code dans d'autres langages vers ces formats.
    - B. Lambda prend en charge nativement un certain nombre de langages de programmation tels que Node.js, Python et Java.
    - C. Lambda est le langage de programmation propriétaire d'AWS pour les microservices.
    - D. Lambda ne prend pas en charge les langages de programmation ; c'est un service de calcul sans serveur.
    - E. Lambda peut prendre en charge n'importe quel langage de programmation en utilisant une API.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B, E
    </details>

50. Quelles sont les capacités d'AWS X-Ray ? (Choisir DEUX)
    - A. Découple automatiquement les composants d'application.
    - B. Facilite le suivi des requêtes des utilisateurs pour identifier les problèmes d'application.
    - C. Aide à améliorer les performances des applications.
    - D. Déploie des applications sur des instances Amazon EC2.
    - E. Déploie des applications sur des serveurs sur site.

    <details markdown=1><summary markdown='span'>Answer</summary>
      Correct answer: B, C
    </details>
