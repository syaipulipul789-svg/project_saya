/*=========================================
        PROJECT FILTER
=========================================*/

const filterButtons = document.querySelectorAll(".filter-buttons button");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Menghapus class active dari semua tombol
        filterButtons.forEach(btn => btn.classList.remove("active"));

        // Menambahkan class active ke tombol yang diklik
        button.classList.add("active");

        // Mengambil kategori dari data-filter
        const filter = button.getAttribute("data-filter");

        projectCards.forEach(card => {

            if (filter === "all") {

                card.style.display = "block";

            } else if (card.classList.contains(filter)) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

});