/**
 * Main - Application initialization and event binding
 */
(function() {
    'use strict';

    function init() {
        // Initialize default subjects
        Subjects.initDefaults();

        // Global event listener for changes (inputs, selects, checkboxes)
        document.addEventListener("change", () => Calculator.calculate());

        // Expose addSubject globally for Add button onclick
        window.addSubject = () => Subjects.addSubject();
    }

    // Run on DOM ready
    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", init);
    } else {
        init();
    }
})();
