const express = require("express");
const cors = require("cors");
require("dotenv").config();

const dicomRoutes = require("./routes/dicomRoutes");

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api", dicomRoutes);

app.get("/", (req, res) => {
    res.send("DICOM Backend Running");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});