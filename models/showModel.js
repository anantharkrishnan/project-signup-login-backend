const mongoose = require("mongoose")

const showSchema=new mongoose.Schema({

    movie: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Movie',
    required: true
  },
  theatre: {
    type: String,
    required: true
  },
  showDate: {
    type: Date,
    required: true
  },
  startTime: {
    type: String, 
    required: true
  },
  endTime: {
    type: String, 
    required: true
  },
  seats: [
    {
      seatNumber: String,  
      isAvailable: { type: Boolean, default: true }
    }
  ],
  totalSeats: {
    type: Number,
    required: true
  },


},{timestamps:true})

module.exports=mongoose.model("show",showSchema)