const fs = require("fs");
const orthanc = require("../config/orthanc");
const db = require("../config/db");

// ================= UPLOAD DICOM =================

exports.uploadDicom = async (req, res) => {
    try {
        const filePath = req.file.path;
        const fileBuffer = fs.readFileSync(filePath);

        // Upload to Orthanc
        const orthancResponse = await orthanc.post("/instances", fileBuffer, {
            headers: { "Content-Type": "application/dicom" }
        });

        const instanceId = orthancResponse.data.ID;
        const studyId = orthancResponse.data.ParentStudy;

        // Fetch metadata from Orthanc
        const studyResponse = await orthanc.get(`/studies/${studyId}`);

        const mainTags = studyResponse.data.MainDicomTags || {};
        const patientTags = studyResponse.data.PatientMainDicomTags || {};

        const PatientName = patientTags.PatientName || null;
        const PatientID = patientTags.PatientID || null;
        const StudyInstanceUID = mainTags.StudyInstanceUID || null;
        const StudyDate = mainTags.StudyDate || null;
        const Modality = mainTags.Modality || null;

        const query = `
            INSERT INTO dicom_metadata
            (patient_name, patient_id, study_instance_uid, modality, study_date, orthanc_study_id, orthanc_instance_id)
            VALUES (?, ?, ?, ?, ?, ?, ?)
        `;

        db.query(query, [
            PatientName,
            PatientID,
            StudyInstanceUID,
            Modality,
            StudyDate,
            studyId,
            instanceId
        ], (err) => {

            if (err) {
                console.error("DB Insert Error:", err);
                return res.status(500).json({ error: err.message });
            }

            fs.unlinkSync(filePath);

            res.json({
                message: "DICOM uploaded successfully",
                studyInstanceUID: StudyInstanceUID
            });
        });

    } catch (error) {
        console.error("Upload Error:", error);
        res.status(500).json({ error: error.message });
    }
};


// ================= FETCH STUDY (LIVE ORTHANC + DB) =================

exports.getStudyByStudyId = async (req, res) => {
    const studyUID = req.params.studyId;

    try {
        const query = `
            SELECT * FROM dicom_metadata
            WHERE study_instance_uid = ?
        `;

        db.query(query, [studyUID], async (err, results) => {

            if (err) {
                return res.status(500).json({ error: err.message });
            }

            if (results.length === 0) {
                return res.status(404).json({ message: "Study not found" });
            }

            const dbMetadata = results[0];

            // Fetch LIVE metadata from Orthanc
            const orthancStudyId = dbMetadata.orthanc_study_id;
            const orthancResponse = await orthanc.get(`/studies/${orthancStudyId}`);

            res.json({
                dbMetadata: dbMetadata,
                orthancMetadata: orthancResponse.data
            });
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};