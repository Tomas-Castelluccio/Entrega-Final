// Simulación
const card = document.querySelector(".card");
const btn = document.querySelector("#btn"),
  contenedor = document.querySelector(".contenedor");
const form = document.querySelector("#form-login");
const p = document.querySelector("#message");
const inputs = document.querySelectorAll("input");
const inputUser = inputs[0];
const inputPass = inputs[1];
const check = inputs[2];
const btnINgreesar = inputs[3];

const servicios = [
    {
        id: 1,
        marca: "Mazda",
        modelo: "RX-7 Spirit R Type A (FD)",
        anio: "2002",
        motor: "2 Rotores",
        aspiracion: "Turbo",
        cilindrada: "654 x 2cc",
        potencia: "292 HP",
        traccion: "FR",
        peso: "1350 Kg",
        millaje: "20749 Km",
        precio: 250000000,
        img: "img/841b17beca88a96bd9f503234b99f907ed1b4035.webp",
    },
    {
        id: 2,
        marca: "Porsche",
        modelo: "911 GT3 (996)",
        anio: "2001",
        motor: "Flat 6",
        aspiracion: "NA",
        cilindrada: "3600cc",
        potencia: "354 HP",
        traccion: "RR",
        peso: "1278 Kg",
        millaje: "17983 Km",
        precio: 180000000,
        img: "img/art-mg-porsche996gt3gen2+06.webp",
    },
    {
        id: 3,
        marca: "Honda",
        modelo: "NSX-R (NA1)",
        anio: "1992",
        motor: "V6",
        aspiracion: "NA",
        cilindrada: "2977cc",
        potencia: "284 HP",
        traccion: "MR",
        peso: "1230 Kg",
        millaje: "16497 Km",
        precio: 402700000,
        img: "img/250px-Honda_NSX_3.0_Type_S_(NA1)_front.jpg",
    },
    {
        id: 4,
        marca: "Ferrari",
        modelo: "F430",
        anio: "2006",
        motor: "V8",
        aspiracion: "NA",
        cilindrada: "4300cc",
        potencia: "495 HP",
        traccion: "MR",
        peso: "1450 Kg",
        millaje: "12973 Km",
        precio: 243000000,
        img: "img/65ad9e7ace5700f9c6b4a336_2005-Ferrari-F430-Coupe-Red-ZFFEW58A250142003_010.webp",
    },
        {
        id: 5,
        marca: "Toyota",
        modelo: "Supra RZ (A80)",
        anio: "1997",
        motor: "6 en línea",
        aspiracion: "Turbo",
        cilindrada: "2997cc",
        potencia: "325 HP",
        traccion: "FR",
        peso: "1510 Kg",
        millaje: "29835 Km",
        precio: 250000000,
        img: "img/l5wlgron0kea1.jpg",
    },
        {
        id: 6,
        marca: "BMW",
        modelo: "M3 Coupe",
        anio: "2003",
        motor: "6 en línea",
        aspiracion: "NA",
        cilindrada: "3246cc",
        potencia: "239 HP",
        traccion: "FR",
        peso: "1560 Kg",
        millaje: "38636 Km",
        precio: 84000000,
        img: "img/nzwczscacf091.jpg",
    },
];

const renderServicios = (arr) => {
  contenedor.innerHTML = "";
  let html;
  for (const item of arr) {
    const { id, marca, modelo, anio, motor, aspiracion, cilindrada, potencia, traccion, peso, millaje, precio, img } = item;
    html = `
        <div class="card">
      		<div class="card-image">
        	<img src="../img/${img}">
        	<span class="card-title">${marca.toUpperCase()}</span>
            <span class="card-title">${modelo.toUpperCase()}</span>
            <span class="card-title">${anio.toUpperCase()}</span>
       </div>
       <div class="card-content">
            <span class="card-title">${motor}</span>
            <span class="card-title">${aspiracion}</span>
            <span class="card-title">${cilindrada}</span>
            <span class="card-title">${potencia}</span>
            <span class="card-title">${traccion}</span>
            <span class="card-title">${peso}</span>
            <span class="card-title">${millaje}</span>
       </div>
     	 <div class="card-content"> 
     		<p>$${precio}</p>
      </div>
      <div class="card-action">
        <button class="btn btn-normal" id="${id}">Comprar</button>
      </div>
     </div>
     `;
    contenedor.innerHTML = contenedor.innerHTML + html;
  }
};

const eventoFuturo = (response) => {
  return new Promise((resolve, reject) => {
    // cuerpo de la promesa
    setTimeout(() => {
      if (response === true) {
        resolve("Promesa resuelta");
      } else {
        reject("Promesa rechazada");
      }
    }, 2000);
  });
};

// eventoFuturo(true)
//   .then((res) => console.log(res))
//   .catch((error) => console.error(error))
//   .finally(() => {
//     console.log("Fin");
//   });

const comprarAuto = (respuesta) => {
  return new Promise((resolve, reject) => {
    // cuerpo de la promesa
    setTimeout(() => {
      if (respuesta === "si") {
        resolve("Haz comprado el auto");
      } else {
        reject("Auto no comprado");
      }
    }, 3000);
  });
};

console.log("Desea comprar el auto?");

comprarAuto("si")
   .then((res) => console.log(res))
   .catch((error) => console.log(error))
   .finally(() => {
     console.log("Gracias!");
   });

   console.log("Que tenga un buen día!");

const pedirServicios = (arr) => {
  return new Promise((resolve, reject) => {
    // cuerpo de la promesa
    setTimeout(() => {
      if (arr) {
        resolve(arr);
      } else {
        reject("Error al cargar los datos");
      }
    }, 3000);
  });
};

pedirServicios(servicios)
  .then((response) => {
    console.log(response);
    renderServicios(response)
  })
  .catch((error) => {
    console.log(error);
    contenedor.innerHTML = `<h2>${error}</h2>`;
  });
// GUARDAR EN STORAGE
function guardarEnStorage(storage) {

  
  
  const user = { usuario: inputUser.value, pass: inputPass.value };
  if (user.usuario == "" || user.pass == "") {
    p.innerHTML = "Los campos no pueden estar vacios";
    // hacer desaparecer el mensaje
    return;
  }
  storage === "local" && localStorage.setItem("user", JSON.stringify(user));

  storage == "session" && sessionStorage.setItem("user", JSON.stringify(user));
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  check.checked ? guardarEnStorage("local") : guardarEnStorage("session");
});

fetch('./data/data.json')
.then(response=>response.json())
.then(data=>{
    console.log(data);
    renderServicios(data);
})