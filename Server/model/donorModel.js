import mongoose from "mongoose";

const donorModel = new mongoose.Schema({
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, trim: true, unique: true },
    mobileNo: { type: Number, required: true, trim: true, unique: true },
    bloodGroup: { type: String, required: true, enum: ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"] },
    location: { type: String, required: false },
    password: { type: String, required: true },
}, { timestamps: true })

const Donor = mongoose.model('donor', donorModel);

export default Donor;
