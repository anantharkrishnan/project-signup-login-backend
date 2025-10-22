const mongoose=require("mongoose")

const bookingSchema=new mongoose.Schema({
user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  movie: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Movie',
    required: true
  },
  theatre: {
    type: String,
    required: true
  },
  showTime: {
    type: Date,
    required: true
  },
  seats: [
    {
      type: String,
      required: true
    }
  ],
  totalPrice: {
    type: Number,
    required: true
  },
  paymentStatus: {
    type: String,
    enum: ['pending', 'paid', 'cancelled'],
    default: 'pending'
  },
  bookingStatus: {
    type: String,
    enum: ['active', 'cancelled', 'completed'],
    default: 'active'
  },


},{timestamps:true})

modules.exports= mongoose.model("booking",bookingSchema)