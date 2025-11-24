# Build UI
cd frontend
docker build -t contacts-frontend:1.0 .

# Build DB (optional)
cd ../database
docker build -t contacts-db:1.0 .

# Create network
docker network create contacts-network

# Run DB (option with built image)
docker run -d --name contacts-db --network contacts-network -e MYSQL_ROOT_PASSWORD=rootpassword -e MYSQL_DATABASE=contactsdb -e MYSQL_USER=contacts_user -e MYSQL_PASSWORD=contacts_pass -v contacts-db-data:/var/lib/mysql contacts-db:1.0

# Or run official MySQL
docker run -d --name contacts-db --network contacts-network -e MYSQL_ROOT_PASSWORD=rootpassword -e MYSQL_DATABASE=contactsdb -e MYSQL_USER=contacts_user -e MYSQL_PASSWORD=contacts_pass -v contacts-db-data:/var/lib/mysql mysql:8.0

# Run frontend
cd ../frontend
docker run -d --name contacts-frontend --network contacts-network -e DB_HOST=contacts-db -e DB_USER=contacts_user -e DB_PASSWORD=contacts_pass -e DB_NAME=contactsdb -p 3000:3000 contacts-frontend:1.0

# View logs
docker logs -f contacts-frontend
docker logs -f contacts-db

# Exec into containers
docker exec -it contacts-db mysql -u root -p
docker exec -it contacts-frontend sh

# Cleanup
docker rm -f contacts-frontend contacts-db
docker network rm contacts-networkl
docker volume rm contacts-db-data


#Vérifier les données dans MySQL
docker exec -it contacts-db mysql -u root -p
# entre le mot de passe: rootpassword
USE contactsdb;
SELECT * FROM contacts;
