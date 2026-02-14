/**
 * Calculator - GPA calculation logic
 */
const Calculator = {
    /**
     * Calculate and update all GPA displays
     */
    calculate() {
        const gradePoints = GPA_CONFIG.gradePoints;
        let totalPoints = 0;
        let totalHours = 0;

        document.querySelectorAll(".card").forEach(card => {
            const twoHoursCheck = card.querySelector(".two-hours");
            const gradeSelect = card.querySelector(".grade");

            if (!twoHoursCheck || !gradeSelect) return;

            const hours = twoHoursCheck.checked ? GPA_CONFIG.twoHoursValue : GPA_CONFIG.defaultHours;
            const hoursDisplay = card.querySelector(".hours-display");
            if (hoursDisplay) hoursDisplay.textContent = "Hours: " + hours;

            const grade = gradeSelect.value;
            const gp = grade ? gradePoints[grade] : null;
            const subjectGpaEl = card.querySelector(".subject-gpa");
            if (subjectGpaEl) subjectGpaEl.textContent = "Subject GPA: " + (gp !== null ? gp.toFixed(2) : "");

            if (gp !== null) {
                totalPoints += hours * gp;
                totalHours += hours;
            }
        });

        const termGpa = totalHours ? (totalPoints / totalHours) : 0;
        const prevGpa = parseFloat(document.getElementById("prevGpa")?.value) || 0;
        const prevHours = parseFloat(document.getElementById("prevHours")?.value) || 0;
        const cumulative = ((prevGpa * prevHours) + totalPoints) / (prevHours + totalHours || 1);
        const totalHoursDisplay = prevHours + totalHours;

        this.updateResults(termGpa, cumulative, totalHoursDisplay);
    },

    /**
     * Update the results display
     */
    updateResults(termGpa, cumulative, totalHours) {
        const termEl = document.getElementById("termGpa");
        const cumEl = document.getElementById("cumGpa");
        const totalEl = document.getElementById("totalHours");

        if (termEl) termEl.innerText = "Current Term GPA: " + termGpa.toFixed(2);
        if (cumEl) cumEl.innerText = "Cumulative GPA: " + cumulative.toFixed(2);
        if (totalEl) totalEl.innerText = "Total Hours: " + totalHours;
    }
};
