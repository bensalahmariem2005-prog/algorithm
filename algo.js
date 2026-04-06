Algorithme Analyse_Phrase

VAR

    c : char
    longueur <-0
    mots <- 0
    voyelles<- 0

BEGIN

    Lire(c)
//on parcours la phrase 
    TantQue(c != '.' ) Alors
        //les caractères
        longueur <-longueur + 1

        //  les voyelles
        Si (c = 'a' ou c = 'e' ou c = 'i' ou c = 'o' ou c = 'u' 
            OU c = 'A' ou c = 'E' ou c = 'I' ou c = 'O' ou c = 'U') Alors
            voyelles ← voyelles + 1
        FinSi

        //  les mots
        Si(c = ' ') Alors
            mots<-mots + 1
        FinSi

        Lire(c)
//fin de parcours de la phrase         

    FinTantQue

    // Ajouter le dernier mot(car il n'est pas suivi d'un espace)
    mots<-mots + 1

    // Affichage
    write("Longueur de la phrase : ", longueur)
    write("Nombre de mots : ", mots)
    write("Nombre de voyelles : ", voyelles)

END 