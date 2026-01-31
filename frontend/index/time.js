function time_main(){
    const time_text=document.getElementById("time_text");
    function update(){
        setTimeout(() =>{
            const now=new Date();
            time_text.textContent=formated(
                "當前時間: {}:{}:{}",
                now.getHours().toString().padStart(2,"0"),
                now.getMinutes().toString().padStart(2,"0"),
                now.getSeconds().toString().padStart(2,"0")
            );
        },1000);
    }

    update();
    setInterval(update,1000);
}

time_main();