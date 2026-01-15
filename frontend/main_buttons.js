const button_box=document.getElementById("button_box");
button_box.innerHTML=`
<div class="button_box_main_buttons_box" id="button_box_main_buttons_box">
    <div class="box2_1" id="index">
        <img src="index.svg" class="main_button_svg" id="index_svg">
        <div class="box2_text">首頁</div>
    </div>
    <div class="box2_line"></div>
    <div class="box2_1" id="forum">
        <img src="test.svg" class="main_button_svg" id="forum_svg">
        <div class="box2_text">論壇</div>
    </div>
    <div class="box2_line"></div>
    <div class="box2_1" id="mass_organisation">
        <img src="test.svg" class="main_button_svg" id="mass_organisation_svg">
        <div class="box2_text">社團</div>
    </div>
    <div class="box2_line"></div>
    <div class="box2_1" id="notify">
        <img src="test.svg" class="main_button_svg" id="notify_svg">
        <div class="box2_text">通知</div>
    </div>
    <div class="box2_line"></div>
    <div class="box2_1" id="special_column">
        <img src="test.svg" class="main_button_svg" id="special_column_svg">
        <div class="box2_text">專欄</div>
    </div>
    <div class="box2_line"></div>
    <div class="box2_1" id="mine">
        <img src="mine.svg" class="main_button_svg" id="mine_svg">
        <div class="box2_text">我的</div>
    </div>
</div>
`;

const button_box_main_buttons_box=document.getElementById("button_box_main_buttons_box");
const hide_button=document.getElementById("hide_button");
const main_button_names=[
    "index",
    "forum",
    "mass_organisation",
    "notify",
    "special_column",
    "mine",
];
const main_buttons=[];

function get_last_url(){
    const urls=window.location.pathname.split("/");
    let url=urls.pop();
    if(url.length==0) url=urls.pop();
    return url;
}

function formated(template, ...args) {
    if (args.length === 0) return template;
    
    if (args.length === 1 && typeof args[0] === 'object' && !Array.isArray(args[0])) {
        const params = args[0];
        return template.replace(/\{(\w+)\}/g, (match, key) => {
            const value = params[key];
            return value !== undefined ? value : match;
        });
    }
    
    if (template.includes('{}')) {
        let index = 0;
        return template.replace(/{}/g, () => {
            return args[index++] !== undefined ? args[index-1] : '{}';
        });
    }
    
    return template.replace(/\{(\d+)\}/g, (match, num) => {
        const index = parseInt(num, 10);
        return args[index] !== undefined ? args[index] : match;
    });
}

function main_buttons_init(){
    for(let i=0;i<main_button_names.length;i++){
        main_buttons.push(document.getElementById(main_button_names[i]));
        main_buttons[i].addEventListener("click",()=>{
            window.location.href=main_button_names[i]+".html";
        })
    }

    const last_url=get_last_url();
    const button=document.getElementById(last_url.split(".")[0]);
    button.classList.add("now_page");
}

function main_button_svgs_init(){
    for(let i=0;i<main_button_names.length;i++){
        const svg=document.getElementById(main_button_names[i]+"_svg");
        svg.style.width=formated("{}px",svg.offsetHeight);
    }
}

main_buttons_init();
main_button_svgs_init();

