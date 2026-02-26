import Patient from "../models/Patient.js";

// @desc    Get all patients
// @route   GET /patients
// @access  Public
export const getPatients = async (req, res) => {
    console.log("GET /patients request received");
    try {
        const patients = await Patient.find();
        console.log(`Fetched ${patients.length} patients`);
        res.status(200).json(patients);
    } catch (error) {
        console.error("Error fetching patients:", error.message);
        res.status(500).json({ message: error.message });
    }
};

// @desc    Add a patient
// @route   POST /patients
// @access  Public
export const addPatient = async (req, res) => {
    console.log("POST /patients request received", req.body);
    const { name, age, disease } = req.body;
    try {
        const patient = new Patient({ name, age, disease });
        await patient.save();
        console.log("Patient saved:", patient._id);
        res.status(201).json(patient);
    } catch (error) {
        console.error("Error saving patient:", error.message);
        res.status(400).json({ message: error.message });
    }
};

// @desc    Delete a patient
// @route   DELETE /patients/:id
// @access  Public
export const deletePatient = async (req, res) => {
    try {
        const patient = await Patient.findByIdAndDelete(req.params.id);
        if (!patient) {
            return res.status(404).json({ message: "Patient not found" });
        }
        res.status(200).json({ message: "Patient deleted" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
