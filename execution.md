start
    docker compose up --build

lancer en arriere plan
    docker compose up -d

danach: http://localhost:8080

stop
    docker compose down


# Voir les conteneurs actifs
docker compose ps

# Consulter les logs
docker compose logs -f

# Arrêter et supprimer le conteneur
docker compose down

# Redémarrer le site
docker compose restart