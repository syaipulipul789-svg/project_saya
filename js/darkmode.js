/*=========================================
        DARK MODE
=========================================*/

const darkButton = document.getElementById("darkMode");

// Saat tombol diklik
darkButton.addEventListener("click", () => {

    document.body.classList.toggle("light-mode");

    // Simpan ke localStorage
    if(document.body.classList.contains("light-mode")){

        localStorage.setItem("theme","light");

    }else{

        localStorage.setItem("theme","dark");

    }

});

// Saat halaman dibuka
window.addEventListener("DOMContentLoaded",()=>{

    const theme = localStorage.getItem("theme");

    if(theme==="light"){

        document.body.classList.add("light-mode");

    }

});