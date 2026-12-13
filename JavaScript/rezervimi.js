const forma = document.getElementById("forma-rezervimi");
const mesazhi = document.getElementById("mesazhi");

forma.addEventListener("submit", function (event) {
  event.preventDefault();

  const filmi = document.getElementById("filmi").value;
  const data = document.getElementById("data").value;
  const ora = document.getElementById("ora").value;
  const ulese = document.getElementById("ulese").value;

  mesazhi.textContent =
    "Rezervimi u krye: " +
    filmi +
    ", " +
    data +
    " në " +
    ora +
    ", " +
    ulese +
    " ulëse.";
});
