import express from 'express'
import { connectDB } from './config/db.js'
import 'dotenv/config'
import { model, Schema } from 'mongoose'

const port = process.env.PORT || 5000 
const app = express()

app.use(express.json())
app.use(express.urlencoded({extended: true}))

const userSchema = new Schema({
    name: {
        type: String,
        required: true
    },
    age: {
        type: Number,
        required: true
    }
})

const User = model("User" , userSchema)

app.get("/" , async (request, response) => {
    
    try {
       const users = await User.find()
       
       response.json(users)
    } catch (error) {
        throw new Error(error)
    }

})

app.post("/" , async (request , response) => {

    try {
        
        const {name, age} = request.body || {}

        const user = await User.create({
            name: name,
            age: age
        })

        response.json(user)

    } catch (error) {
        throw new Error(error)
    }
})

app.listen(port ,() => {
    connectDB()
    console.log(`Server running on ${port}`)
})