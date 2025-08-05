const mysql = require('mysql2');

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',      // replace with your MySQL password
    database: 'advancedb' // replace with your database name
});

db.connect((err) => {
    if (err) throw err;
    console.log('MySQL Connected!');
});

module.exports = db;