let grupo1 = 0;
let grupo2 = 0;
let grupo3 = 0;
let grupo4 = 0;

function distribuir() {

    let sorteio = Math.floor(Math.random() * 4) + 1;

if (sorteio == 1) {
    if (grupo1 < 10) {
        grupo1++;
        document.getElementById("contador1").innerHTML = "Grupo 1: " + grupo1 + "/10";
    } else {
        alert("Grupo 1 esta cheio!");
    }
} else if (sorteio == 2) {
    if (grupo2 < 10) {
        grupo2++;
        document.getElementById("contador2").innerHTML = "Grupo 2: " + grupo2 + "/10";
    } else {
        alert("Grupo 2 esta cheio!");
    }
} else if (sorteio == 3) {
    if (grupo3 < 10) {
        grupo3++;
        document.getElementById("contador3").innerHTML = "Grupo 3: " + grupo3 + "/10";
    } else {
        alert("Grupo 3 esta cheio!");
    }
} else if (sorteio == 4) {
    if (grupo4 < 10) {
        grupo4++;
        document.getElementById("contador4").innerHTML = "Grupo 4: " + grupo4 + "/10";
    } else {
        alert("Grupo 4 esta cheio!");
    }
}
  
}

