  const form = document.getElementById('contactForm');
  const modal = new bootstrap.Modal(document.getElementById('submissionModal'));

  form.addEventListener('submit', function (event) {
    event.preventDefault();
    event.stopPropagation();

    if (form.checkValidity()) {
      modal.show();
      form.reset();
      form.classList.remove('was-validated');
    } else {
      form.classList.add('was-validated');
    }
  });

