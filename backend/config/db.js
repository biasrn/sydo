const mysql2 = require('mysql2');
require('dotenv').config();

const db = mysql2.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
}).promise();

db.getConnection()
  .then(connection => {
    console.log('MySQL Connected');
    connection.release();
  })
  .catch(err => {
    console.error('MySQL Connection Error:', err);
  });

module.exports = db;