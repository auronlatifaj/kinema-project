const butonat = document.querySelectorAll(".filtri button");
const kartat = document.querySelectorAll(".karta");

butonat.forEach(function (butoni) {
  butoni.addEventListener("click", function () {
    const zhanri = butoni.dataset.zhanri;

    kartat.forEach(function (karta) {
      if (zhanri === "te-gjitha" || karta.dataset.zhanri === zhanri) {
        karta.style.display = "block";
      } else {
        karta.style.display = "none";
      }
    });
  });
});
