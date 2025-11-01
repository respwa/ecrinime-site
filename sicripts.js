const addImageBtn = document.getElementById("addImageBtn");
const fileInput = document.getElementById("fileInput");
const pano = document.getElementById("pano");
const dropZone = document.getElementById("dropZone");

// "Resim Ekle +" düğmesi
if (addImageBtn && fileInput && pano) {
  addImageBtn.addEventListener("click", () => fileInput.click());

  fileInput.addEventListener("change", (e) => {
    const files = e.target.files;
    for (let file of files) {
      const reader = new FileReader();
      reader.onload = function(ev) {
        const img = document.createElement("img");
        img.src = ev.target.result;
        img.className = "pano-resim";
        pano.appendChild(img);
      };
      reader.readAsDataURL(file);
    }
  });
}

// Sürükle & Bırak sistemi
if (pano && dropZone) {
  pano.addEventListener("dragover", (e) => {
    e.preventDefault();
    dropZone.style.display = "block";
  });

  pano.addEventListener("dragleave", (e) => {
    dropZone.style.display = "none";
  });

  pano.addEventListener("drop", (e) => {
    e.preventDefault();
    dropZone.style.display = "none";
    const files = e.dataTransfer.files;
    for (let file of files) {
      if (!file.type.startsWith("image/")) continue;
      const reader = new FileReader();
      reader.onload = function(ev) {
        const img = document.createElement("img");
        img.src = ev.target.result;
        img.className = "pano-resim";
        pano.appendChild(img);
      };
      reader.readAsDataURL(file);
    }
  });
}
