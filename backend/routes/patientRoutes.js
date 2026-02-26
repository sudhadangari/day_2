import express from "express";
import { getPatients, addPatient, deletePatient } from "../controllers/patientController.js";

const router = express.Router();

router.get("/", getPatients);
router.post("/", addPatient);
router.delete("/:id", deletePatient);

export default router;
