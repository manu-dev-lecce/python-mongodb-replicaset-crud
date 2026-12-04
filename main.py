from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017,localhost:27018,localhost:27019/?replicaSet=rs0")
db = client["scuola"]
collection = db["studenti"]

student = {"nome": "Laura", "corso": "Data Science", "voto": 30}
collection.insert_one(student)

for doc in collection.find():
    print(doc)

collection.update_one({"nome": "Laura"}, {"$set": {"voto": 31}})
collection.delete_one({"nome": "Laura"})
client.close()
