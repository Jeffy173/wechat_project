const body_box=document.getElementById("body_box");

function get_weather(){
    fetch("https://api.open-meteo.com/v1/forecast?latitude=22.1667&longitude=113.5500&current_weather=true")
    .then(response=>response.json())
    .then(data=>console.log(data))
    .catch(error=>console.error("Error:",error));
}

const button=document.createElement("div");
button.textContent="get_weather";
button.addEventListener("click",get_weather);

body_box.appendChild(button);
