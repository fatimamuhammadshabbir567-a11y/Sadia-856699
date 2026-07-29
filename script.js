document.addEventListener("DOMContentLoaded", (e) => {
    e.preventDefault(); 
    const profileForm = document.getElementById("profileForm");
    const previewSection = document.getElementById("previewSection");
    const downloadBtn = document.getElementById("downloadBtn");

    const cardName = document.getElementById("cardName");
    const cardRole = document.getElementById("cardRole");
    const cardSkill = document.getElementById("cardSkill");

    // Handle Form Submission
    profileForm.addEventListener("submit", (e) => {
        e.preventDefault(); // Prevent default page reload

        // Capture input values
        const nameValue = document.getElementById("fullName").value;
        const roleValue = document.getElementById("roleTitle").value;
        const skillValue = document.getElementById("skillTag").value;

        // Update profile card elements
        cardName.textContent = nameValue;
        cardRole.textContent = roleValue;
        cardSkill.textContent = skillValue;

        // Reveal the card preview and download button
        previewSection.classList.remove("hidden");
    });

    // Handle Download/Print PDF Action
    downloadBtn.addEventListener("click", () => {
        window.print();
    });
});