const photoInput = document.getElementById("photoInput");
const preview = document.getElementById("preview");

photoInput.addEventListener("change", function() {
  const file = this.files[0];
  if (file) {
    const reader = new FileReader();
    reader.addEventListener("load", function() {
      preview.src = reader.result;
      localStorage.setItem("photo", reader.result);
    });
    reader.readAsDataURL(file);
  }
});

function saveData() {
  const nom = document.getElementById("nom").value;
  const prenom = document.getElementById("prenom").value;
  const naissance = document.getElementById("naissance").value;

  localStorage.setItem("nom", nom);
  localStorage.setItem("prenom", prenom);
  localStorage.setItem("naissance", naissance);

  generateQR(nom, prenom, naissance);
  alert("Identité enregistrée !");
}

function generateQR(nom, prenom, naissance) {
  const data = `Nom: ${nom}\nPrénom: ${prenom}\nNaissance: ${naissance}`;
  const canvas = document.getElementById("qrCanvas");

  QRCode.toCanvas(canvas, data, function (error) {
    if (error) console.error(error);
  });
}

window.onload = function() {
  if(localStorage.getItem("photo")){
    preview.src = localStorage.getItem("photo");
  }

  document.getElementById("nom").value = localStorage.getItem("nom") || "";
  document.getElementById("prenom").value = localStorage.getItem("prenom") || "";
  document.getElementById("naissance").value = localStorage.getItem("naissance") || "";

  if(localStorage.getItem("nom")){
    generateQR(
      localStorage.getItem("nom"),
      localStorage.getItem("prenom"),
      localStorage.getItem("naissance")
    );
  }
}