/* =========================================
   PIXELMINT STUDIO
   CLIENT PREVIEW JAVASCRIPT
========================================= */


/* =========================================
   WEBSITE LINKS
========================================= */

const pages = {

    home:
        "https://manjunath1814.github.io/neoncasefinal/",

    orders:
        "https://manjunath1814.github.io/neoncasefinal/orders",

    checkout:
        "https://manjunath1814.github.io/neoncasefinal/checkout",

    login:
        "https://manjunath1814.github.io/neoncasefinal/login",

    success:
        "https://manjunath1814.github.io/neoncasefinal/success"

};


/* =========================================
   OPEN WEBSITE PAGE
========================================= */

function openPage(page) {

    if (!pages[page]) {

        console.error(
            "Page link not found:",
            page
        );

        return;
    }

    window.open(
        pages[page],
        "_blank"
    );
}


/* =========================================
   APPROVE WEBSITE
========================================= */

function approveWebsite() {

    const confirmed =
        confirm(
            "Are you sure everything looks good and you approve the website preview?"
        );

    if (!confirmed) return;

    alert(
        "Thank you! Your website has been approved.\n\nPixelMint Studio will proceed with the final handover."
    );

}


/* =========================================
   OPEN CHANGE MODAL
========================================= */

function requestChanges() {

    const modal =
        document.getElementById("changeModal");

    modal.classList.add("active");

}


/* =========================================
   CLOSE MODAL
========================================= */

function closeModal() {

    const modal =
        document.getElementById("changeModal");

    modal.classList.remove("active");

}


/* =========================================
   SUBMIT FEEDBACK
========================================= */

function submitChange() {

    const textarea =
        document.getElementById("changeText");

    const feedback =
        textarea.value.trim();


    if (!feedback) {

        alert(
            "Please enter the changes you would like us to make."
        );

        return;
    }


    /*
       Temporary version:

       For now this simply displays
       the submitted feedback.

       Later we can connect this to:
       Firebase
       Google Sheets
       Email
       WhatsApp
       Supabase
       etc.
    */

    alert(
        "Thank you for your feedback!\n\n" +
        "PixelMint Studio has received your change request."
    );


    textarea.value = "";

    closeModal();

}


/* =========================================
   CLOSE MODAL WHEN CLICKING OUTSIDE
========================================= */

document.addEventListener(
    "click",
    function(event) {

        const modal =
            document.getElementById("changeModal");


        if (
            event.target === modal
        ) {

            closeModal();

        }

    }
);


/* =========================================
   ESCAPE KEY
========================================= */

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Escape") {

            closeModal();

        }

    }
);
