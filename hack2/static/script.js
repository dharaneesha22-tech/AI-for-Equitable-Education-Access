// ===============================
// MOBILE NAVIGATION
// ===============================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");
    });
}


// ===============================
// AI STUDENT PREDICTION
// ===============================

const predictBtn = document.getElementById("predictBtn");

if (predictBtn) {

    predictBtn.addEventListener("click", () => {

        const attendance =
            Number(document.getElementById("attendance").value);

        const studyHours =
            Number(document.getElementById("studyHours").value);

        const previousMarks =
            Number(document.getElementById("previousMarks").value);

        const result = document.getElementById("prediction");
        const scoreElement = document.getElementById("score");
        const progressBar = document.getElementById("progressBar");
        const message = document.getElementById("predictionMessage");

        // Validation
        if (
            isNaN(attendance) ||
            isNaN(studyHours) ||
            isNaN(previousMarks)
        ) {
            alert("Please enter all student details.");
            return;
        }

        if (
            attendance < 0 || attendance > 100 ||
            studyHours < 0 ||
            previousMarks < 0 || previousMarks > 100
        ) {
            alert("Please enter valid values.");
            return;
        }

        // Demo AI scoring logic
        let score =
            (attendance * 0.30) +
            (Math.min(studyHours, 10) * 5 * 0.25) +
            (previousMarks * 0.45);

        score = Math.round(Math.min(score, 100));

        let predictionText;

        if (score >= 80) {
            predictionText =
                "Excellent performance potential. Keep maintaining your current learning habits.";
        }
        else if (score >= 60) {
            predictionText =
                "Good potential. Personalized support can help improve academic performance.";
        }
        else if (score >= 40) {
            predictionText =
                "Moderate risk detected. Consider additional learning resources and mentoring.";
        }
        else {
            predictionText =
                "High support need detected. Early intervention and personalized learning are recommended.";
        }

        // Display result
        result.classList.add("active");

        scoreElement.textContent = score + "%";

        message.textContent = predictionText;

        setTimeout(() => {
            progressBar.style.width = score + "%";
        }, 100);
    });
}


// ===============================
// SCROLL REVEAL ANIMATION
// ===============================

const revealElements =
    document.querySelectorAll(".reveal");

const observer =
    new IntersectionObserver(
        (entries) => {

            entries.forEach((entry) => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);
                }

            });

        },
        {
            threshold: 0.15
        }
    );

revealElements.forEach((element) => {
    observer.observe(element);
});


// ===============================
// SMOOTH NAVIGATION
// ===============================

document.querySelectorAll('a[href^="#"]')
    .forEach((link) => {

        link.addEventListener("click", function (event) {

            const target =
                document.querySelector(this.getAttribute("href"));

            if (target) {

                event.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth"
                });

                navLinks?.classList.remove("active");
            }
        });

    });


// ===============================
// DEMO ACCESSIBILITY MESSAGE
// ===============================

function showAccessibilityMessage() {

    alert(
        "AI-powered education support: personalized learning resources are available for students based on their needs."
    );
}