const express=require("express")
const mysql=require("mysql2")
const cors=require("cors")

const app=express();
app.use(express.json());
app.use(cors())

const db=mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"safin@sql93611",
    database:"pract"
})

db.connect((err)=>{
    if(err){
        console.log("err")
    }
    else{
        console.log("mysql connected successfully")
    }
})
app.post("/register",(req,res)=>{
    const {username,age,email,password}=req.body;
    const sql="INSERT INTO users (username,age, email, password) VALUES (?, ?, ?,?)";
    db.query(sql,[username,age,email,password],(err,result)=>{
        if(err){
             console.log(err);
      return res.status(500).send("Error registering user");
        }
        res.send("eser registwred")
    })

}
)

app.listen(5000, () => {
  console.log("Server running on port 5000");
});