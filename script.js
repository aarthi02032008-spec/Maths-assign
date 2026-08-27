/* =====================================================
   E-COMMERCE RECOMMENDATION SYSTEM
===================================================== */


/* =====================================================
   CHECK RECOMMENDATION
===================================================== */

function checkRecommendation() {

    // Get selected product
    const product =
        document.getElementById("product").value;


    // Get P value
    const viewedInput =
        document.querySelector(
            'input[name="viewed"]:checked'
        );


    // Get Q value
    const purchasedInput =
        document.querySelector(
            'input[name="purchased"]:checked'
        );


    // Convert string values to Boolean
    const P =
        viewedInput.value === "true";


    const Q =
        purchasedInput.value === "true";


    /* =================================================
       LOGICAL RULE

       Recommendation = P AND Q

       In JavaScript:
       P && Q
    ================================================= */

    const recommendation =
        P && Q;


    // Get result elements

    const result =
        document.getElementById("result");

    const resultIcon =
        document.getElementById("resultIcon");

    const resultTitle =
        document.getElementById("resultTitle");

    const resultMessage =
        document.getElementById("resultMessage");

    const calculation =
        document.getElementById("calculation");

    const calculationText =
        document.getElementById("calculationText");


    /* =================================================
       REMOVE PREVIOUS CLASSES
    ================================================= */

    result.classList.remove(
        "success",
        "failure"
    );


    /* =================================================
       RECOMMENDATION RESULT
    ================================================= */

    if (recommendation === true) {

        // SUCCESS

        result.classList.add("success");

        resultIcon.textContent = "✓";

        resultTitle.textContent =
            "Product Recommended";

        resultMessage.textContent =
            product +
            " is recommended because both conditions are TRUE.";

        calculationText.textContent =
            "P ∧ Q = TRUE ∧ TRUE = TRUE";

    }

    else {

        // FAILURE

        result.classList.add("failure");

        resultIcon.textContent = "✗";

        resultTitle.textContent =
            "Product Not Recommended";

        resultMessage.textContent =
            product +
            " is not recommended because both conditions are not TRUE.";

        calculationText.textContent =
            "P ∧ Q = " +
            P +
            " ∧ " +
            Q +
            " = FALSE";

    }


    /* =================================================
       SHOW RESULT
    ================================================= */

    result.classList.remove("hidden");

    calculation.classList.remove("hidden");


    /* =================================================
       HIGHLIGHT TRUTH TABLE ROW
    ================================================= */

    highlightTruthTableRow(P, Q);


    /* =================================================
       SCROLL TO RESULT
    ================================================= */

    result.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

}


/* =====================================================
   HIGHLIGHT TRUTH TABLE
===================================================== */

function highlightTruthTableRow(P, Q) {

    // Get all truth table rows

    const rows =
        document.querySelectorAll(
            "#truthTable tbody tr"
        );


    // Remove previous highlight

    rows.forEach(function(row) {

        row.classList.remove(
            "current-row"
        );

    });


    // Find matching row

    rows.forEach(function(row) {

        const rowP =
            row.dataset.p === String(P);


        const rowQ =
            row.dataset.q === String(Q);


        if (rowP && rowQ) {

            row.classList.add(
                "current-row"
            );

        }

    });

}