const btnToast = document.querySelector("#botonToast"),
  botonSwal = document.querySelector("#botonSwal");
const btnCalcular = document.getElementById("calcular"),
  dates = document.querySelectorAll('input[type="date"]');
btnToast.addEventListener("click", () => {
  Toastify({
    text: "Tu pedido esta siendo procesado",
    duration: 3000, 
    gravity: "top", 
    position: "left", 
    stopOnFocus: true, 
    style: {
      background: "green",
    },
    onClick: function () {}, 
  }).showToast();
});

const producto = {
  nombre: 'Porsche 9111 GT3 (996)"',
};
botonSwal.addEventListener("click", () => {
  Swal.fire({
    title: "Estas seguro?",
    icon: "question",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "SI, cancelar!",
    cancelButtonText: "no, por favor no!",
  }).then((result) => {
    if (result.isConfirmed)
      Swal.fire({
        title: "Compra cancelada!",
        icon: "success",
      });
  });
});

// CREDIT CARD
const creditCard = document.querySelector("#credit-card");
const icons = document.querySelectorAll(".icons i.fa-brands");

const cleave = new Cleave("#card-number", {
  creditCard: true,
  onCreditCardTypeChanged: function (type) {
    // update UI ...
    console.log(type);

    switch (type) {
      case "visa":
        icons[0].classList.add("active");
        break;
      case "mastercard":
        icons[3].classList.add("active");
        break;
      case "unknown":
        icons.forEach((icon) => icon.classList.remove("active"));
        break;
      default:

        break;
    }
  },
});
