"use strict"


const data = [
    {"id": 1, "firstName": "علی", "lastName": "بزرگی", "nationalCode": "4421199974"},
    {"id": 2, "firstName": "عرفان", "lastName": "بختیاری", "nationalCode": "0200306278"},
    {"id": 3, "firstName": "شادمهر", "lastName": "حاجتی", "nationalCode": "2581429380"},
    {"id": 4, "firstName": "والا", "lastName": "نژادعلی", "nationalCode": "2581002000"},
    {"id": 5, "firstName": "حسین", "lastName": "شکورپناه", "nationalCode": "2640273981"}
];

function generateTableRows() {
    const tableBody = document.getElementById('dynamicTable');
    tableBody.innerHTML = '';
    data.forEach((item, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `  
                <td>${index + 1}</td>  
                <td>${item.firstName}</td>  
                <td>${item.lastName}</td>  
                <td>${item.nationalCode}</td>  
                <td>  
                    <div class="d-flex justify-content-center gap-4">  
                        <span class="fa-solid fa-eye text-success" data-bs-toggle="modal" data-bs-target="#watch" style="cursor: pointer"></span>  
                        <span class="fa-solid fa-pen-to-square text-warning" data-bs-toggle="modal" data-bs-target="#edit" style="cursor: pointer"></span>  
                        <span class="fa-solid fa-location-dot text-info" data-bs-toggle="modal" data-bs-target="#map" style="cursor: pointer"></span>  
                        <span class="fa-solid fa-trash text-danger" data-bs-toggle="modal" data-bs-target="#del" style="cursor: pointer"></span>  
                        <span class="fa-solid fa-chart-line text-primary" data-bs-toggle="modal" data-bs-target="#chart" style="cursor: pointer"></span>  
                    </div>  
                </td>  
            `;

        tableBody.appendChild(row);
    });
}

generateTableRows();

$(document).ready(function () {
    $("#add-item").on("click", function () {
        const nameValue = $("#add-name").val()
        const lastNameValue = $("#add-lastName").val()
        const nationalCodeValue = $("#add-nationalCode").val()
        const lastId = data[data.length - 1].id;
        if (nameValue === "" || lastNameValue === "" || nationalCodeValue === "") {
            return
        }

        const newItem = {
            "id": lastId + 1,
            "firstName": nameValue,
            "lastName": lastNameValue,
            "nationalCode": nationalCodeValue,
        }
        data.push(newItem);
        generateTableRows();
        $("#add").hide()

    })
})




const xValues = ["فروردین", "اردیبهشت", "خرداد", "تیر", "مرداد" , "شهریور", "مهر", "آبان", "آذز", "دی", "بهمن", "اسفند"];
const yValues = [99, 77, 55, 33, 11, 88, 66, 44, 22, 90, 80, 70];
const barColors = ["black", "black", "black", "black", "black", "black", "black", "black", "black", "black", "black", "black"];

new Chart("Chart", {
    type: "bar",
    data: {
        labels: xValues,
        datasets: [
            {
                backgroundColor: barColors,
                data: yValues,
            },
        ],
    },
});