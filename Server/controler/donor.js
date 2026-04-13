import donor from '../model/donorModel.js';

export const donorCreate = async (req, res) => {
    try {
        const newDonor = await donor.create(req.body);
        res.status(200).json({ donor: newDonor, message: "Donor Created Sucessfull" });
    } catch (error) {
        console.log("error", error.message)
    }
}