// init-replicaset.js
// Usage: run inside mongo shell on mongo1 after containers are up:
//
//   docker exec -it mongo1 mongosh /docker-entrypoint-initdb.d/init-replicaset.js
//
// Or paste the content directly into mongosh prompt.
rs.initiate({
  _id: "rs0",
  members: [
    { _id: 0, host: "mongo1:27017" },
    { _id: 1, host: "mongo2:27017" },
    { _id: 2, host: "mongo3:27017" }
  ]
});
rs.status();
