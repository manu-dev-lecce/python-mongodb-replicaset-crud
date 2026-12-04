# Python MongoDB Replica Set CRUD

Esercizio pratico in Python con `pymongo` per verificare la connessione a un **Replica Set** MongoDB (`rs0`) ed eseguire un ciclo **CRUD** completo.

## Cosa fa `main.py`

1. **Connessione al Replica Set (`rs0`)**: si collega con `MongoClient` ai tre nodi locali `localhost:27017`, `localhost:27018`, `localhost:27019` tramite la stringa:
   `mongodb://localhost:27017,localhost:27018,localhost:27019/?replicaSet=rs0`
2. **Selezione database e collezione**: accede al database `scuola` e alla collezione `studenti`.
3. **Create (`insert_one`)**: inserisce il documento `{"nome": "Laura", "corso": "Data Science", "voto": 30}`.
4. **Read (`find`)**: legge e stampa tutti i documenti nella collezione.
5. **Update (`update_one`)**: aggiorna il `voto` a `31` usando l'operatore `$set`.
6. **Delete (`delete_one`)**: rimuove il documento di test e chiude la connessione (`client.close()`).

## Prerequisiti

- Python 3 con il pacchetto `pymongo`:
  ```bash
  pip install pymongo
  ```
- Un Replica Set MongoDB locale denominato `rs0` in ascolto sulle porte `27017`, `27018` e `27019`.

## Esecuzione

```bash
python main.py
```
