const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "joshua",
  database: "storage_memories"
});

db.connect((err)=>{
 if(err){
   console.log("Database error");
 } else {
   console.log("MySQL Connected");
 }
});

module.exports = db;