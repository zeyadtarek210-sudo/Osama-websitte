document.addEventListener("DOMContentLoaded", function () {

    const PASSWORD = "1582006";

    const loginButton = document.getElementById("loginButton");
    const passwordInput = document.getElementById("passwordInput");
    const loginScreen = document.getElementById("loginScreen");
    const website = document.getElementById("website");
    const errorMessage = document.getElementById("errorMessage");


    function normalizePassword(value) {

        // تحويل الأرقام العربية لأرقام إنجليزية
        value = value
            .replace(/٠/g, "0")
            .replace(/١/g, "1")
            .replace(/٢/g, "2")
            .replace(/٣/g, "3")
            .replace(/٤/g, "4")
            .replace(/٥/g, "5")
            .replace(/٦/g, "6")
            .replace(/٧/g, "7")
            .replace(/٨/g, "8")
            .replace(/٩/g, "9");

        // نشيل / أو \ أو - أو المسافات
        return value.replace(/[^0-9]/g, "");
    }


    function login() {

        const enteredPassword =
            normalizePassword(passwordInput.value);

        console.log("Password:", enteredPassword);


        if (enteredPassword === PASSWORD) {

            console.log("LOGIN SUCCESS ❤️");

            errorMessage.textContent = "";

            loginScreen.style.transition =
                "opacity 0.6s ease";

            loginScreen.style.opacity = "0";


            setTimeout(function () {

                loginScreen.style.display = "none";

                website.classList.remove("hidden");

                document.body.style.overflow = "auto";

            }, 600);

        } 
        
        else {

            console.log("LOGIN FAILED ❌");

            errorMessage.textContent =
                "الباسورد غلط ❌";

            passwordInput.value = "";

            passwordInput.focus();

        }
    }


    loginButton.addEventListener(
        "click",
        login
    );


    passwordInput.addEventListener(
        "keydown",
        function (event) {

            if (event.key === "Enter") {

                event.preventDefault();

                login();

            }

        }
    );


    // =========================
    // الذكريات
    // =========================

    const memoriesButton =
        document.getElementById("memoriesButton");

    const memories =
        document.getElementById("memories");


    if (memoriesButton && memories) {

        memoriesButton.addEventListener(
            "click",
            function () {

                memories.scrollIntoView({
                    behavior: "smooth"
                });

            }
        );

    }


    // =========================
    // الصور
    // =========================

    const photos =
        document.querySelectorAll(".photo-card img");

    const imageViewer =
        document.getElementById("imageViewer");

    const bigImage =
        document.getElementById("bigImage");

    const closeButton =
        document.getElementById("closeButton");

    const nextButton =
        document.getElementById("nextButton");

    const previousButton =
        document.getElementById("previousButton");

    const imageCounter =
        document.getElementById("imageCounter");

    let currentImage = 0;


    function showImage(index) {

        currentImage = index;

        bigImage.src =
            photos[currentImage].src;

        imageCounter.textContent =
            `${currentImage + 1} / ${photos.length}`;

        imageViewer.classList.add("show");

        document.body.style.overflow = "hidden";
    }


    function closeImage() {

        imageViewer.classList.remove("show");

        document.body.style.overflow = "auto";
    }


    photos.forEach(function (photo, index) {

        photo.addEventListener(
            "click",
            function () {

                showImage(index);

            }
        );

    });


    nextButton.addEventListener(
        "click",
        function (event) {

            event.stopPropagation();

            currentImage++;

            if (currentImage >= photos.length) {
                currentImage = 0;
            }

            showImage(currentImage);

        }
    );


    previousButton.addEventListener(
        "click",
        function (event) {

            event.stopPropagation();

            currentImage--;

            if (currentImage < 0) {
                currentImage = photos.length - 1;
            }

            showImage(currentImage);

        }
    );


    closeButton.addEventListener(
        "click",
        closeImage
    );


    imageViewer.addEventListener(
        "click",
        function (event) {

            if (event.target === imageViewer) {
                closeImage();
            }

        }
    );

});