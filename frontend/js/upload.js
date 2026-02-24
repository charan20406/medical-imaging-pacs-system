const form = document.getElementById("uploadForm");
const status = document.getElementById("status");
const button = form.querySelector("button");

form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const file = document.getElementById("dicomFile").files[0];

    if (!file) {
        alert("Please select a file");
        return;
    }

    const formData = new FormData();
    formData.append("dicomFile", file);

    try {

        // Disable button while uploading
        button.disabled = true;
        button.innerText = "Uploading...";

        const response = await fetch("http://localhost:5000/api/upload", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (response.ok) {
            status.innerText = "Upload Successful ✅";
            form.reset();   // Reset file input
        } else {
            status.innerText = data.error || "Upload failed ❌";
        }

    } catch (error) {
        status.innerText = "Server Error ❌";
        console.error(error);
    }

    // Re-enable button
    button.disabled = false;
    button.innerText = "Upload";
});