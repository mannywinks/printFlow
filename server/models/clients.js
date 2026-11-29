import mongoose from "mongoose";

const clientSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
 email: {
  type: String,
  trim: true,
  lowercase: true,
  default: "",
  validate: {
    validator: function (value) {
      return value === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
    },
    message: "Please enter a valid email address"
  }
}
}, {
  timestamps: true
});

const Client = mongoose.model("Client", clientSchema);

export default Client;