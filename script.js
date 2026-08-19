const donut = document.getElementById("donutChart");

new Chart(donut, {
    type: "doughnut",

    data: {
        labels: [
            "Active Cases",
            "Recovered",
            "Deaths"
        ],

        datasets: [{
            data: [18, 78, 4],

            backgroundColor: [
                "#22D3EE",
                "#34D399",
                "#FB7185"
            ],

            borderColor: "#111C2E",
            borderWidth: 4
        }]
    },

    options: {
        responsive: true,

        cutout: "68%",

        interaction: {
            mode: "nearest",
            intersect: true
        },

        plugins: {
            legend: {
                position: "bottom",

                labels: {
                    color: "#CBD5E1",
                    padding: 20,

                    font: {
                        size: 13
                    }
                }
            },

            tooltip: {
                enabled: true,

                callbacks: {
                    label: function(context) {

                        const value = context.raw;
                        const total = context.dataset.data
                            .reduce((sum, value) => sum + value, 0);

                        const percentage =
                            ((value / total) * 100).toFixed(1);

                        return ` ${percentage}%`;
                    }
                }
            }
        },

        animation: {
            animateRotate: true,
            duration: 1000
        }
    }
});
const searchInput = document.querySelector(".search");
const tableRows = document.querySelectorAll(".table-row:not(.table-heading)");

searchInput.addEventListener("input", function () {

    const searchValue = searchInput.value.toLowerCase();

    tableRows.forEach(function (row) {

        const country = row
            .querySelector("span")
            .textContent
            .toLowerCase();

        if (country.includes(searchValue)) {
            row.style.display = "grid";
        } else {
            row.style.display = "none";
        }

    });

});