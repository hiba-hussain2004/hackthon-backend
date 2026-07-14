const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const app = express()
app.use(cors())

app.use(express.json())

mongoose.connect("mongodb://hiba:hiba2004@ac-sdbjr8i-shard-00-00.qlrxeq6.mongodb.net:27017,ac-sdbjr8i-shard-00-01.qlrxeq6.mongodb.net:27017,ac-sdbjr8i-shard-00-02.qlrxeq6.mongodb.net:27017/coursedb?ssl=true&replicaSet=atlas-q5ignz-shard-0&authSource=admin&appName=Cluster0").then(

    () => {
        console.log("MongoDb connected")
    }



).catch(
    (error) => {
        console.log(error)
    }
)
const hack=mongoose.model("hackthon",new mongoose.Schema(
    {
        team_id : String,
        team_name : String,
        team_leader_name : String,
        leader_email : String,
        leader_phone : String,
        college_name : String,
        number_of_numbers : String,
        project_title : String,
        project_statement_track : String,
        technology_stack : String,
        mentor_name : String,
        registration_date : String,
        table : String
        
        

        
        
        



    }
))
app.post("/add-team",async (req, res) => {
    //data inserted
   await hack.create(req.body)
    res.json({"status" : "success"})
})

app.get("/view-team", async(req, res) => {
    //retrive the data
    const hackthonnn=await hack.find()

    res.json(hackthonnn)
})


app.listen(3002, () => {
    console.log("server started")
})