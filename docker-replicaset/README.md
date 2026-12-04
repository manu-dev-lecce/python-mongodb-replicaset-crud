MongoDB Replica Set - Lab (Docker)
=================================

Contenuto del pacchetto:
- docker-compose.yml
- init-replicaset.js
- esercitazioni.pdf  (manuale didattico + esercitazioni dettagliate)
- data1/ data2/ data3/ (cartelle dei volumi - create al primo avvio)

ISTRUZIONI RAPIDE
1) Avvia i container:
   docker-compose up -d

2) Verifica i container:
   docker ps

3) Inizializza il replica set (dal container mongo1):
   docker exec -it mongo1 mongosh
   // incolla il contenuto di init-replicaset.js oppure esegui:
   rs.initiate({
     _id: "rs0",
     members: [
       { _id: 0, host: "mongo1:27017" },
       { _id: 1, host: "mongo2:27017" },
       { _id: 2, host: "mongo3:27017" }
     ]
   })

Esercitazioni incluse:
- Replica automatica
- Failover controllato
- Load balancing in lettura (readPreference=secondary)
- Aggiunta di un nuovo nodo (mongo4)

Note:
- Questo setup è pensato per ambienti di laboratorio/learning. In produzione considerare autenticazione, storage persistente sicuro, backup e monitoring (Ops Manager o Cloud Manager).
