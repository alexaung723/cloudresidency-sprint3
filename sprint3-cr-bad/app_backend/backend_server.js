const express = require('express')
const app = express()
const db = require('./queries')
const bodyParser = require('body-parser')
const port = process.env.PORT || 4224



const path = require('path')


app.use(bodyParser.json())
app.use(
  bodyParser.urlencoded({
    extended: true,
  })
)


app.use(express.static(path.join(__dirname, '/my-app/build')))




app.get('/claims', db.getClaims)
app.get('/claims/:claim_id', db.getClaimById)
app.get('/customers', db.getCustomers)
app.get('/customers/:person_id', db.getCustomerById)
app.get('/cars', db.getCars)
app.get('/cars/:car_id', db.getCarById)

app.post('/claims', db.createNewClaim)

app.get('/', (req,res) => {

  res.sendFile(path.join(__dirname, '/my-app/build/index.html'));

});


app.listen(port, () => {

    console.log(`Backend Server listening on port ${port}`)

})


