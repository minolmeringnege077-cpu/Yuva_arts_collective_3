document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("contact-form");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const params = {
      nome: form.nome.value,
      cognome: form.cognome.value,
      data_nascita: form.data_nascita.value,
      indirizzo: form.indirizzo.value,
      nazionalita: form.nazionalita.value,
      telefono: form.telefono.value,
      email: form.email.value,
      corso: form.corso.value,
    };

    emailjs.send("service_z55zk1p", "template_qtjc8a4", params)
      .then(() => {
        alert("Iscrizione inviata con successo! 📩");
        form.reset();
      })
      .catch((error) => {
        console.error("Errore EmailJS:", error);
        alert("Errore nell'invio ❌");
      });

  });

});