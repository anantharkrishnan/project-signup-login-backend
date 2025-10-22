const mongoose= require("mongoose")

const movieSchema=new mongoose.Schema({
 title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  genre: {
    type: [String], 
    required: true
  },
  language: {
    type: String,
    default: 'English'
  },
  duration: {
    type: Number, 
    required: true
  },
  releaseDate: {
    type: Date,
    required: true
  },
  rating: {
    type: Number,
    min: 0,
    max: 10,
    default: 0
  },
  posterUrl: {
    type: String, 
    required: true
  },
  trailerUrl: {
    type: String 
  },
  cast: [
    {
      name: String,
      role: String,
      image: String
    }
  ],
  showtimes: [
    {
      theatre: String,
      time: Date,
      seatsAvailable: Number
    }
  ],

},{timestamps:true})

module.exports=mongoose.model("movie",movieSchema)