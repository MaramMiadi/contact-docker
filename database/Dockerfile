# database/Dockerfile
FROM mysql:8.0

ENV MYSQL_ROOT_PASSWORD=rootpassword
ENV MYSQL_DATABASE=contactsdb
ENV MYSQL_USER=contacts_user
ENV MYSQL_PASSWORD=contacts_pass

# Copie le script d'initialisation dans le dossier d'init de MySQL
COPY init.sql /docker-entrypoint-initdb.d/
