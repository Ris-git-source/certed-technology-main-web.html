document.addEventListener("DOMContentLoaded", function () {

  // Main Form
  const contactForm = document.getElementById("contactForm");
  const successBox = document.getElementById("contactSuccess");

  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();

      if (successBox) {
        successBox.classList.remove("d-none");
      }

      contactForm.reset();
    });
  }

  // Quick Form
  const quickContactEnquiry = document.getElementById("quickContactEnquiry");
  const quickSuccess = document.getElementById("quickSuccess");

  if (quickContactEnquiry) {
    quickContactEnquiry.addEventListener("submit", function (e) {
      e.preventDefault();

      if (quickSuccess) {
        quickSuccess.classList.remove("d-none");
      }

      quickContactEnquiry.reset();
    });
  }

});