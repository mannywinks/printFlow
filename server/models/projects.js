import mongoose from "mongoose";


const projectSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim:true,
    
    },
    client: { 
        type: String,
        default: "",
        trim: true,
    },
    status: {
        type: String,
        enum: ["Active", "Completed"],
        default: "Active",

    },
     description: {
        type: String,
        default: "",
        trim: true,
     },
     deadline: {
        type: Date,
        default: null,
     }
}, {
    timestamps: true
})

const Project = mongoose.model("Project", projectSchema);

export default Project;