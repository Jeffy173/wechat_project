function date_main(){
    const date_day=document.getElementById("date_day");
    const now=new Date();
    const y=now.getFullYear().toString();
    let m=(now.getMonth()+1).toString();
    if(m.length<2) m="0"+m;
    let d=now.getDate().toString();
    if(d.length<2) d="0"+d;
    const day=["日","一","二","三","四","五","六"][now.getDay()];

    for(let i=0;i<4;i++) document.getElementById(formated("date_y{}",i+1)).textContent=y[i];
    for(let i=0;i<2;i++) document.getElementById(formated("date_m{}",i+1)).textContent=m[i];
    for(let i=0;i<2;i++) document.getElementById(formated("date_d{}",i+1)).textContent=d[i];
    date_day.textContent=formated("星期{}",day);
}

date_main();