function main_buttons_main(){
	const main_buttons_box=document.getElementById("main_buttons_box");
	const file=document.currentScript.dataset.file;

	const big_box=document.createElement("div");
	big_box.classList.add("main_buttons_big_box");
	main_buttons_box.appendChild(big_box);

	const main_buttons=[
		{
			name:"index",
			chinese_name:"首頁",
			split:true,
		},
		{
			name:"forum",
			chinese_name:"論壇",
			split:true,
		},
		{
			name:"mass_organisation",
			chinese_name:"社團",
			split:true,
		},
		{
			name:"notify",
			chinese_name:"通知",
			split:true,
		},
		{
			name:"special_column",
			chinese_name:"專欄",
			split:true,
		},
		{
			name:"mine",
			chinese_name:"我的",
			split:false,
		},
	];

	for(let i=0;i<main_buttons.length;i++){
		const button=document.createElement("div");
		button.classList.add("main_buttons_small_box");
		if (main_buttons[i].name===file) button.classList.add("main_buttons_now_page");

		const icon=document.createElement("img");
		icon.src=formated("{}.svg",main_buttons[i].name);
		icon.classList.add("main_buttons_icon");
		button.appendChild(icon);

		const text=document.createElement("div");
		text.textContent=main_buttons[i].chinese_name;
		text.classList.add("main_buttons_text");
		button.appendChild(text);

		button.addEventListener("click",()=>{window.location.href=formated("{}.html",main_buttons[i].name);})
		big_box.appendChild(button);

		if(main_buttons[i].split){
			const split=document.createElement("div");
			split.classList.add("main_buttons_split");
			big_box.appendChild(split);
		}
	}
}

main_buttons_main();