const { error } = require('console');
const { response } = require('express');
const res = require('express/lib/response');
// require('dotenv').config()
const { Pool } = require('pg');

const pool = new Pool({
    user: process.env.RDS_USER,
    host: process.env.RDS_HOST,
    database: process.env.RDS_DB,
    password: process.env.RDS_PASS,
    port: process.env.RDS_PORT,
})

const getClaims = (request, response) => {

    var getAllQuery = "select distinct(cla.claimid) AS claim_number, "
    + "concat( (cus.firstname), ' ', cus.lastname) AS Full_Name, "
    + "concat_ws(' ', car.year_made, car.make, car.model) AS car, "
    + "cla.claim_status, "
    + "cla.archive "
    + "from claims cla, customers cus, cars car "
    + "where cus.personid = cla.personid "
    + "AND cla.carid = car.carid "
    + "AND cla.archive = FALSE "
    + "order by cla.claimid ASC"


    pool.query(getAllQuery, (error, results) => {

        if (error) {

            console.log('No Claims')
            response.status(400).send('No Claims')
        }

        response.status(200).json(results.rows)

    })
}

const getClaimById = (request, response) => {

    const claim_id = parseInt(request.params.claim_id);

    pool.query(`SELECT * FROM claims WHERE claimid = $1`, [claim_id], (err, results) => {
        
        if (err){
            console.log("Claim ID was empty")
            response.status(400).send("Order ID is missing")
        } else if (results.rowCount) {
            response.status(200).json(results.rows)
        }

    })

}

const getCustomers = (request, response) => {


    pool.query('SELECT * FROM customers', (error, results) => {

        if (error) {

            console.log('No Customers')
            response.status(400).send('No Customers')
        }

        response.status(200).json(results.rows)

    })
}

const getCustomerById = (request, response) => {

    const person_id = parseInt(request.params.person_id);

    pool.query(`SELECT * FROM customers WHERE personid = $1`, [person_id], (err, results) => {
        
        if (err){
            console.log("Person ID was empty")
            response.status(400).send("Person ID is missing")
        } else if (results.rowCount) {
            response.status(200).json(results.rows)
        }

    })

}

const getCars = (request, response) => {


    pool.query('SELECT * FROM cars', (error, results) => {

        if (error) {

            console.log('No Cars')
            response.status(400).send('No Cars')
        }

        response.status(200).json(results.rows)

    })
}

const getCarById = (request, response) => {

    const car_id = parseInt(request.params.car_id);

    pool.query(`SELECT * FROM cars WHERE carid = $1`, [car_id], (err, results) => {
        
        if (err){
            console.log("Car ID was empty")
            response.status(400).send("Car ID is missing")
        } else if (results.rowCount) {
            response.status(200).json(results.rows)
        }

    })

}

const createNewClaim = (req, res) => {

    const {FirstName, LastName, year, make, model, incidentDate, description} = req.body

    const firstNameStr = String(FirstName.toUpperCase())
    const lastNameStr = String(LastName.toUpperCase())
    const yearInt = parseInt(year)
    const yearStr = String(year)
    const makeStr = String(make.toUpperCase())
    const modelStr = String(model.toUpperCase())
    const claimDescriptionStr = String(description)

    
    var getCarsQuery = "SELECT * FROM CARS WHERE "
        + "personid = (SELECT personid FROM Customers WHERE firstname = $1 AND lastname = $2 LIMIT 1) "
        + "AND make = $3 AND model = $4 AND year_made = $5"

    var insertCarsQuery = "INSERT INTO Cars (personid, make, model, year_made) "
        + "VALUES ((SELECT personid FROM Customers WHERE firstname = $1 AND lastname = $2 LIMIT 1)"
        + ", $3, $4, $5)"

    var insertClaim = "INSERT INTO Claims (personid, carid, claim_status, archive, claim_description) VALUES ("
    + "(SELECT personid FROM Customers WHERE firstname = $1 AND lastname = $2 LIMIT 1), "
    + "(SELECT carid FROM Cars WHERE personid = (SELECT personid FROM Customers WHERE firstname = $1 "
    + "AND lastname = $2 LIMIT 1) AND make = $3 AND model = $4 AND year_made = $5), "
    + "'Submitted', FALSE, $6)"

    // checking if customer exists in table; inserts if not
    pool.query(`(SELECT * FROM Customers WHERE firstname = $1 AND lastname = $2)`, [firstNameStr, lastNameStr], (err1, res1) => {
        if (err1) {
            console.log('Error in finding customer')
            res.status(400).send(error)
        } else {
            if (res1.rows.length==0){
                console.log('Person not in table')
                pool.query(`INSERT INTO Customers (firstname, lastname) VALUES ($1, $2)`, [firstNameStr, lastNameStr], (err2, res2) => {
                    if (err2){
                        console.log('Error in inserting customer')
                        res.status(400).send(error)
                    } else {
                        console.log('Successfully inserted ' + firstNameStr + ' into the Customers table')
                    }
                })
            } else {
                console.log('Successfully found ' + firstNameStr + ' in the Customers table')
                // res.status(201).send()
            }
        } // end else

        // checking if car exists in table; inserts if not
        pool.query(String(getCarsQuery), [firstNameStr, lastNameStr, makeStr, modelStr, yearStr], (err4, res4) => {
            if (err4) {
                console.log(err4)
                console.log('Error in finding car')
                res.status(400).send(error)
            } else {
                if (res4.rows.length==0){
                    console.log('Car not in table')

                    pool.query(insertCarsQuery, [firstNameStr, lastNameStr, makeStr, modelStr, yearStr], (err5, res5) => {
                        if (err5){
                            console.log('Error in inserting customer')
                            res.status(400).send(error)
                        } else {
                            console.log('Successfully inserted into the Cars table')
                        }

                        // Inserting new claim using newly created car
                        pool.query(String(insertClaim), [firstNameStr, lastNameStr, makeStr, modelStr, yearStr, claimDescriptionStr], (err6, res6) => {
                            if (err6) {
                                console.log(err6)
                                console.log('Error inserting claim')
                            } else {
                                console.log('Successfully inserted new claim')
                                res.status(201).send()
                            }
                        })
                    })
                } else {

                    // Inserting new claim using existing car
                    pool.query(String(insertClaim), [firstNameStr, lastNameStr, makeStr, modelStr, yearStr, claimDescriptionStr], (err6, res6) => {
                        if (err6) {
                            console.log(err6)
                            console.log('Error inserting claim')
                        } else {
                            console.log('Successfully inserted new claim')
                            res.status(201).send()
                        }
                    })
                    console.log('Successfully found in the Cars table')
                }
            }
        })
    }) // end query SELECT * FROM Customers WHERE firstname = $1 AND lastname = $2


    // pool.query('PLACEHOLDER FOR INSERT', [], (error, results) => {

    //     if (error) {

    //         console.log('Error in entered values')
    //         res.status(400).send(error)

    //     }
    //     else{

    //         res.status(201).send()

    //     }

    // })

}

/*  Example INSERT

const createOrderDtl = (req, res) => {

  const {firstName, lastName, dishName} = req.query

  pool.query('INSERT INTO order_dtl (order_id, dish_id, dish_name) VALUES ((select order_id from orders where customer_first_name=$1 AND customer_last_name=$2 AND completed=$4),'
       + '(select id from dish_names where dish_name=$3),'
       + '$5) RETURNING *', [firstName, lastName, dishName, "N", dishName], (error, results) => {

        if (error) {
          console.log('Error in entered values')
          res.status(400).send(error)
          console.log(dishName)

       }
       else {
              res.status(201).send(`Order Details for order: ${results.rows[0].order_id} created --> ${results.rows[0].order_dtl_id}`)
       }
  })

}
*/

/*app.post('/claims', (req, res) => {

    var hold =  req.query;
    var hold1 = req.body

    console.log("Test1 ",hold)
    console.log("Test2 ", hold1)

        const {FirstName, LastName, year, make, model, incidentDate, description} = req.body
      
        pool.query('INSERT INTO claims (order_id, dish_id, dish_name) VALUES ((select order_id from orders where customer_first_name=$1 AND customer_last_name=$2 AND completed=$4),'
             + '(select id from dish_names where dish_name=$3),'
             + '$5) RETURNING *', [firstName, lastName, dishName, "N", dishName], (error, results) => {
      
              if (error) {
                console.log('Error in entered values')
                res.status(400).send(error)
                console.log(dishName)
      
             }
             else {
                    res.status(201).send(`Order Details for order: ${results.rows[0].order_id} created --> ${results.rows[0].order_dtl_id}`)
             }
        })
      
}*/







module.exports = {
    getClaims,
    getClaimById,
    getCustomers,
    getCustomerById,
    getCars,
    getCarById,
    createNewClaim
}