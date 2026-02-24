async function searchStudy() {

    const studyUID = document.getElementById("studyIdInput").value;
    const resultDiv = document.getElementById("result");

    if (!studyUID) {
        alert("Enter StudyInstanceUID");
        return;
    }

    resultDiv.innerHTML = "Searching...";

    try {
        const response = await fetch(
            `http://localhost:5000/api/study/${studyUID}`
        );

        const data = await response.json();

        if (!response.ok) {
            resultDiv.innerHTML = "Study not found";
            return;
        }

        const orthanc = data.orthancMetadata;

        const patient = orthanc.PatientMainDicomTags || {};
        const study = orthanc.MainDicomTags || {};
        const series = orthanc.Series || [];

        resultDiv.innerHTML = `
            <div style="display:flex; gap:25px;">

                <div style="flex:1; max-height:650px; overflow:auto;">

                    ${sectionTitle("Patient Information")}
                    ${generateTable(patient)}

                    ${sectionTitle("Study Information")}
                    ${generateTable(study)}

                    ${sectionTitle("Series Information")}
                    ${generateSeriesTable(series)}

                    ${sectionTitle("System Information")}
                    ${generateSystemTable(orthanc)}

                </div>

                <div style="flex:2;">
                    <h3>OHIF Viewer</h3>
                    <iframe
                        src="http://localhost:8042/ohif/viewer?StudyInstanceUIDs=${studyUID}"
                        width="100%"
                        height="650px"
                        style="border:1px solid #ccc;">
                    </iframe>
                </div>

            </div>
        `;

    } catch (error) {
        resultDiv.innerHTML = "Server Error";
    }
}


// ---------- UI HELPERS ----------

function sectionTitle(title) {
    return `<h3 style="margin-top:20px; color:#0077cc;">${title}</h3>`;
}


function generateTable(obj) {

    let html = `
        <table style="width:100%; border-collapse:collapse; margin-bottom:15px;">
    `;

    for (let key in obj) {
        html += `
            <tr>
                <td style="border:1px solid #ddd; padding:6px; font-weight:bold; width:40%;">
                    ${key}
                </td>
                <td style="border:1px solid #ddd; padding:6px;">
                    ${obj[key]}
                </td>
            </tr>
        `;
    }

    html += "</table>";
    return html;
}


function generateSeriesTable(seriesArray) {

    if (!seriesArray || seriesArray.length === 0) {
        return "<p>No series data available</p>";
    }

    let html = `
        <table style="width:100%; border-collapse:collapse;">
            <tr>
                <th style="border:1px solid #ddd; padding:6px;">Series ID</th>
            </tr>
    `;

    seriesArray.forEach(seriesId => {
        html += `
            <tr>
                <td style="border:1px solid #ddd; padding:6px;">
                    ${seriesId}
                </td>
            </tr>
        `;
    });

    html += "</table>";
    return html;
}


function generateSystemTable(data) {

    return `
        <table style="width:100%; border-collapse:collapse;">
            <tr>
                <td style="border:1px solid #ddd; padding:6px; font-weight:bold;">
                    Orthanc ID
                </td>
                <td style="border:1px solid #ddd; padding:6px;">
                    ${data.ID}
                </td>
            </tr>
            <tr>
                <td style="border:1px solid #ddd; padding:6px; font-weight:bold;">
                    Parent Patient
                </td>
                <td style="border:1px solid #ddd; padding:6px;">
                    ${data.ParentPatient}
                </td>
            </tr>
            <tr>
                <td style="border:1px solid #ddd; padding:6px; font-weight:bold;">
                    Last Update
                </td>
                <td style="border:1px solid #ddd; padding:6px;">
                    ${data.LastUpdate}
                </td>
            </tr>
        </table>
    `;
}