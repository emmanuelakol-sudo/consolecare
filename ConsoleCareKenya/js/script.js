// ====================================
// 1. PERSONALIZED WELCOME MESSAGE
// ====================================

const welcomeMessage =
    document.getElementById("welcomeMessage");

if (welcomeMessage) {

    let userName = prompt("What is your name?");

    if (userName !== null &&
        userName.trim() !== "") {

        welcomeMessage.textContent =
            "Welcome to Console Care, "
            + userName + "!";

    } else {

        welcomeMessage.textContent =
            "Welcome to Console Care!";

    }
}


// ====================================
// 2. BOOKING FORM VALIDATION
// ====================================

const bookingForm =
    document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            const name =
                document.getElementById("name").value.trim();

            const email =
                document.getElementById("email").value.trim();

            const phone =
                document.getElementById("phone").value.trim();

            const service =
                document.getElementById("service").value;

            const formMessage =
                document.getElementById("formMessage");


            if (
                name === "" ||
                email === "" ||
                phone === "" ||
                service === ""
            ) {

                formMessage.textContent =
                    "Please complete all required fields.";

                formMessage.style.color = "red";

            } else {

                formMessage.textContent =
                    "Booking submitted successfully!";

                formMessage.style.color = "green";

                bookingForm.reset();

            }

        }
    );

}


// ====================================
// 3. CONTACT FORM VALIDATION
// ====================================

const contactForm =
    document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener(
        "submit",
        function(event) {

            event.preventDefault();

            const name =
                document.getElementById("contactName")
                .value.trim();

            const email =
                document.getElementById("contactEmail")
                .value.trim();

            const message =
                document.getElementById("contactMessage")
                .value.trim();

            const formMessage =
                document.getElementById(
                    "contactFormMessage"
                );


            if (
                name === "" ||
                email === "" ||
                message === ""
            ) {

                formMessage.textContent =
                    "Please fill in all required fields.";

                formMessage.style.color = "red";

            } else {

                formMessage.textContent =
                    "Your message has been sent successfully!";

                formMessage.style.color = "green";

                contactForm.reset();

            }

        }
    );

}


// ====================================
// 4. SHOW/HIDE ADDITIONAL INFORMATION
// ====================================

const serviceButton =
    document.getElementById("serviceButton");

const extraServices =
    document.getElementById("extraServices");

if (
    serviceButton &&
    extraServices
) {

    serviceButton.addEventListener(
        "click",
        function() {

            if (
                extraServices.style.display === "none"
            ) {

                extraServices.style.display =
                    "block";

                serviceButton.textContent =
                    "Hide Information";

            } else {

                extraServices.style.display =
                    "none";

                serviceButton.textContent =
                    "Show More Information";

            }

        }
    );

}


// ====================================
// 5. SPECIAL OFFER MESSAGE
// ====================================

const offerButton =
    document.getElementById("offerButton");

const offerMessage =
    document.getElementById("offerMessage");

if (
    offerButton &&
    offerMessage
) {

    offerButton.addEventListener(
        "click",
        function() {

            offerMessage.textContent =
                "Special Offer: Book your console cleaning service today!";

        }
    );

}


// ====================================
// 6. GALLERY IMAGE CHANGE
// ====================================

const changeImageButton =
    document.getElementById(
        "changeImageButton"
    );

const galleryImage =
    document.getElementById(
        "galleryImage"
    );

if (
    changeImageButton &&
    galleryImage
) {

    changeImageButton.addEventListener(
        "click",
        function() {

            galleryImage.src =
                "images/console2.jpg";

            galleryImage.alt =
                "Another Gaming Console";

        }
    );

}


// ====================================
// 7. SERVICES DETAILS
// ====================================

const detailsButton =
    document.getElementById(
        "detailsButton"
    );

const serviceDetails =
    document.getElementById(
        "serviceDetails"
    );

if (
    detailsButton &&
    serviceDetails
) {

    detailsButton.addEventListener(
        "click",
        function() {

            if (
                serviceDetails.style.display === "none"
            ) {

                serviceDetails.style.display =
                    "block";

                detailsButton.textContent =
                    "Hide Service Details";

            } else {

                serviceDetails.style.display =
                    "none";

                detailsButton.textContent =
                    "Show Service Details";

            }

        }
    );

}