const clients = [
    {
        name: "Анна",
        active: true
    }
];

const addBtnDiv = document.getElementById("addBtn");
const clientNameInput = document.getElementById("clientName");
const clientActiveInput = document.getElementById("clientActive");
const listDiv = document.getElementById("ListAllClients");
const activeCountDiv = document.getElementById("activeCount");

addBtnDiv.addEventListener("click", function () {

    let name = clientNameInput.value; // c input всегда value
    let active = clientActiveInput.checked; // проверяем поставлена галочка или нет
    
    clients.push({
        name: name,
        active: active
    });

    clientNameInput.value = "";
    clientActiveInput.checked = false;
     
    activeCountDivFunc(); // обновляем счётчик
});


function showAll() {
    listDiv.innerText = "";

    for (let i = 0; i < clients.length; i = i + 1) {
        let client = clients[i];
        let status = "";
        if (client.active == true) {
            status = "Активный";
        } else {
            status = "Неактивный";
        }

        listDiv.innerText += `${client.name} — ${status}\n`;
    }
};


function onlyActive() {
    listDiv.innerText = "";

    for (let i = 0; i < clients.length; i = i + 1) {
        let client = clients[i];
        
        if (client.active === true) {
            let text = client.name + " — Активный";
            listDiv.innerText = listDiv.innerText + text + "\n";
        }
    }
};


function activeCountDivFunc() {
    let score = 0;
    for (let i = 0; i < clients.length; i = i + 1) {
        let client = clients[i];

        if (client.active === true) {
            score += 1;
        }
    }
    activeCountDiv.innerText = "Активные клиенты: " + score;
};


showAll();
activeCountDivFunc();






