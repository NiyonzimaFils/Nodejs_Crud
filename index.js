const  express =  require('express')
const  mysql = require('mysql2')
const app = express()
//asign  port  to  instance  of app
const  port=  5000
app.listen(port,()=>console.log('server  run port  5000'))
app.use(express.json())

//connection  to the database
const conn =   mysql.createConnection({
    "host":"localhost",
    "user":"root",
    "password":"",
    "database":"students",
    
})

//  retrieve  all  data  stored  in database

app.get("/students",(req,res)=>{
        conn.query("select * from users ",(err,result)=>{
        if(err) throw  err
        else{
            res.send(result)
        }
       })
       
    
    
})

//create  new  users  to the database

app.post("/students",(req,res)=>{
    const  {fname,lname,password} =  req.body
    conn.query("insert into users (fname,lname,password) values(?,?,?)",[fname,lname,password],(err,result)=>{
        if(err) throw err
        else{
            res.json({message:"users inserted successfully"})

        }
    })

})


//retrieve single user  by using  id  in database

app.get("/students/:id",(req,res)=>{
    const  id =  req.params.id
    conn.query("select*from users where id=?",[id],(err,result)=>{
        if(err) throw  err
        if(result.length===0){
            res.status(404).json({message:"user not found"})
        }
        else{
            res.send(result)
        }
    })
})

//delete  user based on  id  in database

app.delete("/students/:id",(req,res)=>{
    
    //first  check if user exist based on id

     const  id =  req.params.id
    conn.query("select*from users where id=?",[id],(err,result)=>{
        if(err) throw  err

        //if  user  not  exist

        if(result.length===0){
            res.status(404).json({message:"user not found"})
        }})

    // then  delete user  if  already  exist  in database

     conn.query("delete from  users where id=?",[req.params.id],(err,result)=>{
        if(err) throw err
        else{
            res.json({message:"user deleted  successfully"})
        }
    })
})

//update  user   by using  id

app.put("/students/:id",(req,res)=>{

//first  check if user exist based on id

     const  id =  req.params.id
    conn.query("select*from users where id=?",[id],(err,result)=>{
        if(err) throw  err

         //if  user  not  exist

        if(result.length===0){
            res.status(404).json({message:"user not found"})
        }})

        //update  user  if already  exist in database

const {fname,lname,password} =  req.body
conn.query("update users  set  fname=? ,lname=?  ,password=?  where id=?",[fname,lname,password,req.params.id],(err,result)=>{
    if(err) throw err
    else{
        res.json({message:"users  modified successfully"})
    }
}) 
})



