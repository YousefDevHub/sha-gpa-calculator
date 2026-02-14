/**
 * Subjects - Subject card creation and management
 */
const Subjects = {
    /**
     * Create HTML for a subject card
     */
    createSubjectCardHTML() {
        const gradeOptions = Object.keys(GPA_CONFIG.gradePoints)
            .map(g => `<option value="${g}">${g}</option>`)
            .join("");

        return `
            <label class="hours-checkbox"><input type="checkbox" class="two-hours"> 2 hours</label>
            <select class="grade">
                <option value="" selected>Select grade</option>
                ${gradeOptions}
            </select>
            <div class="subject-card__footer">
                <span class="subject-gpa">Subject GPA: </span>
                <div class="stats-row">
                    <span class="hours-display">Hours: 3</span>
                    <button class="remove-btn" data-action="remove" title="Remove">🗑️</button>
                </div>
            </div>
        `;
    },

    /**
     * Add a new subject card to the DOM
     */
    addSubject() {
        const container = document.getElementById("subjects");
        if (!container) return;

        const div = document.createElement("div");
        div.className = "card subject-card";
        div.innerHTML = this.createSubjectCardHTML();

        // Bind remove handler
        const removeBtn = div.querySelector('[data-action="remove"]');
        if (removeBtn) {
            removeBtn.addEventListener("click", () => {
                div.remove();
                Calculator.calculate();
            });
        }

        container.appendChild(div);
        Calculator.calculate();
    },

    /**
     * Initialize default subject cards
     */
    initDefaults() {
        const count = GPA_CONFIG.defaultSubjectCount || 6;
        for (let i = 0; i < count; i++) {
            this.addSubject();
        }
    }
};
