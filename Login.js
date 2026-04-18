const scriptURL = "https://script.google.com/macros/s/AKfycbwQCBMj_m8R_9pGYtUNb4lz5AG3ONs61CBGysEA90xJZDPgZ-EwF-Ei6R6le549Gc7yzA/exec";

    document.getElementById("login").addEventListener("submit", e => {
    e.preventDefault();

    const formData = new FormData(e.target);

    fetch(scriptURL, {
    method: "POST",
    body: JSON.stringify(Object.fromEntries(formData))
    })
    .then(res => alert("Ulasan berhasil dikirim!"))
    .catch(err => alert("Error"));
    });