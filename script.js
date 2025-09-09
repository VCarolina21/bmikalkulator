var age = document.getElementById("age");
var height = document.getElementById("height");
var weight = document.getElementById("weight");
var male = document.getElementById("m");
var female = document.getElementById("f");
let resultArea = document.querySelector(".komen");

var modal = document.getElementById("myModal");
var modalText = document.getElementById("modalText");
var span = document.getElementsByClassName("close")[0];

function countBmi() {
    var bmi = Number(weight.value) / ((Number(height.value)/100) ** 2);

    var hasil = '';
    if(bmi < 18.5) {
        hasil = 'Kurang Berat Badan ???';
    } else if(bmi <= 24.9) {
        hasil = 'Sehat <3';
    } else if(bmi <= 29.9) {
        hasil = 'Kelebihan Berat Badan !';
    } else if(bmi <= 34.9) {
        hasil = 'Obesitas !!!';
    } else {
        hasil = 'Sangat Obesitas !?!';
    }

    document.querySelector(".hasil").style.display = "block";
    document.querySelector(".komen").innerHTML = `Kategori Kamu <span id="comment">${hasil}</span>`;
    document.querySelector("#hasil").innerHTML = bmi.toFixed(2);
}

span.onclick = function() {
    modal.style.display = "none";
}
window.onclick = function(event) {
    if (event.target == modal) {
        modal.style.display = "none";
    }
}