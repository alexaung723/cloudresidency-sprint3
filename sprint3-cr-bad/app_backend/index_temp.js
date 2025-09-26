require('dotenv').config()

const express = require('express')

const { Client } = require('pg');

const app = express()

const port = 4224

// app.get('/hello', (req, res) => {
//     if (!req.query.name){
//         res.send('Hello World!')
//         console.log('Successful Hello')
//     }else {
//         res.send({message: "Hello World", name: req.query.name})
//         console.log(`${req.query.name} did the thing!`)
//     }
// })

const client = new Client({
    user: process.env.RDS_USER,
    host: process.env.RDS_HOST,
    database: process.env.RDS_DB,
    password: process.env.RDS_PASS,
    port: process.env.RDS_PORT,
})
client.connect()

app.get('/claims', (req, res) => {
    if (!req.query.claimid){
        client.query('SELECT * FROM claims', (err, res1, req) => {
            if (res1) {
                res.send(res1.rows)
            } else {
                res.send(err)
            }
        }) // client.query
    } else {
        client.query(`SELECT * FROM claims WHERE claimid = ${req.query.claimid}`, (err, res2) => {
            if (res2){
                res.send(res2.rows)
            } else {
                res.send(err)
            }
        })
    }
}) // app.get('/claims', (req, res)

app.get('/customers', (req, res) => {
    if (!req.query.personid){
        client.query('SELECT * FROM customers', (err, res3, req) => {
            if (res3) {
                res.send(res3.rows)
            } else {
                res.send(err)
            }
        }) // client.query
    } else {
        client.query(`SELECT * FROM customers WHERE personid = ${req.query.personid}`, (err, res4) => {
            if (res4){
                res.send(res4.rows)
            } else {
                res.send(err)
            }
        })
    }
}) // app.get('/claims', (req, res)

app.get('/cars', (req, res) => {
    if (!req.query.carid){
        client.query('SELECT * FROM cars', (err, res5, req) => {
            if (res5) {
                res.send(res5.rows)
            } else {
                res.send(err)
            }
        }) // client.query
    } else {
        client.query(`SELECT * FROM cars WHERE carid = ${req.query.carid}`, (err, res6) => {
            if (res6){
                res.send(res6.rows)
            } else {
                res.send(err)
            }
        })
    }
}) // app.get('/claims', (req, res)

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})

