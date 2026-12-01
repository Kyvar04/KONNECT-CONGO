# KONNECT Congo : installation (même méthode que NetLab Pocket)

Tous les fichiers de ce kit sont à la RACINE, sans dossier : tu peux les envoyer directement depuis ton téléphone.

1. GitHub : crée un dépôt PUBLIC (par exemple `konnect-congo`), puis Add file > Upload files : sélectionne TOUS les fichiers de ce dossier (sauf ce guide), Commit changes. Puis Settings > Pages > Deploy from a branch > main > / (root) > Save.
2. Vérifie dans Chrome : https://kyvar04.github.io/NOM-DU-DEPOT/icon-192.png doit afficher l'image. Sinon PWABuilder échouera.
3. pwabuilder.com : analyse https://kyvar04.github.io/NOM-DU-DEPOT/ . Il ne doit plus y avoir d'erreur rouge sur les icônes.
4. Package for stores > Android > Other Android. Package ID : io.github.kyvar04.konnectcongo (différent de tes autres applications).
5. Envoie-moi le fichier « unsigned » : je le signe, puis tu l'installes.

Mise à jour : remplace les fichiers sur GitHub et augmente le numéro de version du cache dans sw.js (v2 devient v3...).
