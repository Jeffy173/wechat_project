const date=document.getElementById("date");

function get_last_url(){
    const urls=window.location.pathname.split("/");
    let url=urls.pop();
    if(url.length==0) url=urls.pop();
    return url;
}

function formated(template, ...args) {
    if (args.length === 0) return template;
    
    // 如果第一個參數是對象，使用命名參數
    if (args.length === 1 && typeof args[0] === 'object' && !Array.isArray(args[0])) {
        const params = args[0];
        return template.replace(/\{(\w+)\}/g, (match, key) => {
            const value = params[key];
            return value !== undefined ? value : match;
        });
    }
    
    // 支持 {} 自動編號
    if (template.includes('{}')) {
        let index = 0;
        return template.replace(/{}/g, () => {
            return args[index++] !== undefined ? args[index-1] : '{}';
        });
    }
    
    // 支持 {0}、{1} 等索引
    return template.replace(/\{(\d+)\}/g, (match, num) => {
        const index = parseInt(num, 10);
        return args[index] !== undefined ? args[index] : match;
    });
}

function date_init(){
    date.style.borderRadius=formated("{}px",date.offsetHeight*0.25);
    const now=new Date();
    const date_small=document.createElement("div");
    date_small.classList.add("date_small");
    for(let i=0;i<4;i++){
        const y=now.getFullYear().toString();
        const new_date_small_box=document.createElement("div");
        new_date_small_box.classList.add("date_small_box");
        new_date_small_box.style.borderRadius=formated("{}px",date.offsetHeight*0.05);
        new_date_small_box.textContent=y[i];
        date_small.appendChild(new_date_small_box);
    }
    for(let i=0;i<2;i++){
        let m=(now.getMonth()+1).toString();
        if(m.length<2) m="0"+m;
        const new_date_small_box=document.createElement("div");
        new_date_small_box.style.borderRadius=formated("{}px",date.offsetHeight*0.05);
        new_date_small_box.classList.add("date_small_box");
        new_date_small_box.textContent=m[i];
        date_small.appendChild(new_date_small_box);
    }
    for(let i=0;i<2;i++){
        let d=now.getDate().toString();
        if(d.length<2) d="0"+d;
        const new_date_small_box=document.createElement("div");
        new_date_small_box.style.borderRadius=formated("{}px",date.offsetHeight*0.05);
        new_date_small_box.classList.add("date_small_box");
        new_date_small_box.textContent=d[i];
        date_small.appendChild(new_date_small_box);
    }
    date.appendChild(date_small);
    const date_day=document.createElement("div");
    date_day.classList.add("date_day");
    date_day.textContent=formated("星期{}",["日","一","二","三","四","五","六"][now.getDay()]);
    date.appendChild(date_day);
}

date_init();

