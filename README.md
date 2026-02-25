<h1 align="center">🏥 Medical Imaging PACS System</h1>

<p align="center">
A Full-Stack DICOM Web PACS Platform integrating Orthanc, MySQL, and OHIF Viewer
</p>

<hr>

<h2>🚀 Project Overview</h2>

<p>
This project is a web-based medical imaging management system that allows users to:
</p>

<ul>
<li>Upload DICOM (.dcm) files</li>
<li>Extract and store metadata in MySQL</li>
<li>Integrate with Orthanc PACS server</li>
<li>Search studies using StudyInstanceUID</li>
<li>View medical images via embedded OHIF Viewer</li>
<li>Display structured metadata in professional layout</li>
</ul>

<p>
This system simulates a lightweight PACS (Picture Archiving and Communication System) used in hospitals.
</p>

<hr>

<h2>🏗️ System Architecture</h2>

<pre>
Frontend (HTML, CSS, JS)
        ↓
Backend (Node.js + Express)
        ↓
MySQL (Metadata Storage)
        ↓
Orthanc PACS Server
        ↓
OHIF Viewer (DICOM Visualization)
</pre>

<hr>

<h2>🧩 Tech Stack</h2>

<h3>Frontend</h3>
<ul>
<li>HTML5</li>
<li>CSS3</li>
<li>JavaScript (Vanilla JS)</li>
</ul>

<h3>Backend</h3>
<ul>
<li>Node.js</li>
<li>Express.js</li>
<li>Multer</li>
<li>Axios</li>
<li>dotenv</li>
</ul>

<h3>Database</h3>
<ul>
<li>MySQL</li>
</ul>

<h3>PACS & Viewer</h3>
<ul>
<li>Orthanc Server</li>
<li>OHIF Viewer</li>
</ul>

<hr>

<h2>📂 Project Structure</h2>

<pre>
dicom-web-project/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── routes/
│   ├── services/
│   ├── server.js
│   └── .env
│
└── frontend/
    ├── index.html
    ├── upload.html
    ├── search.html
    ├── css/
    └── js/
</pre>

<hr>

<h2>⚙️ Features</h2>

<ul>
<li>✔ DICOM file upload</li>
<li>✔ Automatic metadata extraction from Orthanc</li>
<li>✔ MySQL metadata storage</li>
<li>✔ Study search using StudyInstanceUID</li>
<li>✔ Embedded OHIF viewer</li>
<li>✔ Structured metadata display</li>
<li>✔ Clean and responsive UI</li>
</ul>

<hr>

<h2>🔄 Workflow</h2>

<ol>
<li>User uploads a <code>.dcm</code> file</li>
<li>Backend sends file to Orthanc</li>
<li>Orthanc extracts metadata</li>
<li>Metadata is stored in MySQL</li>
<li>User searches using StudyInstanceUID</li>
<li>Metadata is displayed</li>
<li>OHIF Viewer loads the study</li>
</ol>

<hr>

<h2>🧪 How to Run</h2>

<h3>1️⃣ Start Orthanc</h3>
<pre>http://localhost:8042</pre>

<h3>2️⃣ Setup Backend</h3>
<pre>
cd backend
npm install
node server.js
</pre>

Backend runs at:
<pre>http://localhost:5000</pre>

<h3>3️⃣ Setup Database</h3>

<pre>
CREATE DATABASE dicom_project;

CREATE TABLE dicom_metadata (
    id INT AUTO_INCREMENT PRIMARY KEY,
    patient_name VARCHAR(255),
    patient_id VARCHAR(255),
    study_instance_uid VARCHAR(255),
    modality VARCHAR(100),
    study_date VARCHAR(50),
    orthanc_study_id VARCHAR(255),
    orthanc_instance_id VARCHAR(255)
);
</pre>

<h3>4️⃣ Open Frontend</h3>

<pre>frontend/index.html</pre>

<hr>

<h2>🎯 Phase 1 Completed</h2>

<ul>
<li>DICOM Upload</li>
<li>Orthanc Integration</li>
<li>Metadata Extraction</li>
<li>Study Search</li>
<li>Embedded Viewer</li>
<li>Structured Metadata Display</li>
</ul>

<hr>

<h2>🔮 Future Enhancements</h2>

<ul>
<li>User Authentication & Role Management</li>
<li>Study Filtering & Pagination</li>
<li>Advanced Metadata Search</li>
<li>Download / Export Options</li>
<li>Audit Logging</li>
<li>Cloud Deployment</li>
<li>AI-based DICOM Analysis</li>
</ul>

<hr>

<h2>👨‍💻 Author</h2>

<p>
Developed as a real-time internship project focused on building a lightweight medical imaging PACS system.
</p>

<hr>

<h2>📜 License</h2>

<p>Educational & Internship Use Only</p>