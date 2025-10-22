const mongoose = require('mongoose')

const theatreSchema = new mongoose.Schema({

     name: {
    type: String,
    required: true,
    trim: true
  },
  location: {
    type: String, 
    required: true
  },
  totalSeats: {
    type: Number,
    required: true
  },
  seatLayout: [
    {   
      seatNumber: String, 
      type: { type: String, default: "regular" }, 
      isAvailable: { type: Boolean, default: true } 
    }
  ],

},{timestamps:true})

module.exports=mongoose.model("theatre",theatreSchema)