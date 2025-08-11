const express = require("express")
const app = express()
const bodyParser = require("body-parser")
const mysql = require("mysql2")
const cors = require("cors")

const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "mvdb1"

})

app.use(cors())
app.use(express.json())
app.use(bodyParser.urlencoded({extended: true}))

//using API
app.get("/api/get", (req,res) => {
    const sqlGet = "SELECT * FROM employee"
    db.query(sqlGet,(err,result) => {
        res.send(result)
    })
})


app.get("/api/get/:id", (req,res) => {
    const { id } = req.params
    const sqlGet = "SELECT * FROM employee WHERE id = ?"
    db.query(sqlGet, id, (err,result) => {
        if(err) {
            console.log(err)
        }
        res.send(result)
    })
})


app.post("/api/post", (req,res) => {
    const {name, email, contact } = req.body
    const sqlInsert = "INSERT INTO employee (name, email, contact) VALUES (?,?,?)"

    db.query(sqlInsert, [name,email,contact], (err, result) => {
        if (err) {
           return res.json("Error")
        }else{
           return res.json(result)
        }
  })
})


app.put("/api/update/:id", (req,res) => {
    const { id } = req.params
    const{ name, email, contact } = req.body
    const sqlUpdate = "UPDATE employee SET name = ?, email = ?, contact = ? WHERE id = ? "
    db.query(sqlUpdate, [ name, email, contact, id ], (err,result) => {
        if(err) {
            console.log(err)
        }
        res.send(result)
    })
})


app.delete("/api/remove/:id", (req,res) => {
    const {id } = req.params
    const sqlRemove= "DELETE FROM employee WHERE id = ? "

    db.query( sqlRemove,id, (err, result) => {
        if (err) {
           return res.json("Error")
        }else{
           return res.json(result)
        }
  })
})

//from backend
app.get("/", (req,res) => {
/*     const sqlInsert  = "INSERT INTO employee (name, email, contact) VALUES ('ade abba', 'adeabba@gmail.com', 54234561)"
    db.query(sqlInsert, (err,result) => {
        console.log("error", err);
        console.log("result", result)
        res.send("hello you!")
    }) */

})

app.listen(5001,() => {
    console.log("server is running on port 5001")
})

