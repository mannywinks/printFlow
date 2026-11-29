import mongoose from "mongoose";

const quoteSchema = new mongoose.Schema({
    client : {
        type: String,
        required: true,
        trim: true
    },

   amount: {
  type: Number,
  required: true,
  min: 1,
  validate: {
    validator: Number.isInteger,
    message: "Quote amount must be a whole number"
  }
},

    status: {
        type: String,
        enum: ["Pending", "Approved", "Rejected"],
        default: "Pending"
    }
},
   { timestamps : true }
);

 const Quote = mongoose.model("Quote", quoteSchema);

 export default Quote;