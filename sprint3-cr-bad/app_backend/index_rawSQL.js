require('dotenv').config()
// console.log(process.env)

const res = require('express/lib/response');
const { Client } = require('pg');


const client = new Client({
  user: process.env.RDS_USER,
  host: process.env.RDS_HOST,
  database: process.env.RDS_DB,
  password: process.env.RDS_PASS,
  port: process.env.RDS_PORT,
})
client.connect()
client.query('SELECT NOW()', (err, res) => {
// client.query('select * from dish_names', (err, res) => {
  console.log(err, res)
  //console.log(err, res.rows.now)
  client.end()
})

/*client.query('select * from dish_names').then (
    res => {
        console.log('Dish Name & Price');

        for (let row of res.rows) {

            console.log(`ID# ${row.id} - ${row.dish_name} : ` + '$' + `${row.price}`);

        }
        client.end();
    }
)*/