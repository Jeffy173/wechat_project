async function weather_main(){
    const weather=await fetch("https://api.open-meteo.com/v1/forecast?latitude=22.1667&longitude=113.5500&current_weather=true")
    .then(response=>response.json())
    .catch(error=>console.error("Error:",error));

    const icon_codes={
        0: '01',  // 晴天
        1: '02',  // 大部分晴天
        2: '03',  // 部分多雲
        3: '04',  // 陰天
        45: '50', // 霧
        48: '50', // 霧凇霧
        51: '09', // 毛毛雨
        53: '09', // 中毛毛雨
        55: '09', // 濃密毛毛雨
        56: '13', // 凍毛毛雨
        57: '13', // 濃密凍毛毛雨
        61: '10', // 小雨
        63: '10', // 中雨
        65: '10', // 大雨
        66: '13', // 凍雨
        67: '13', // 大凍雨
        71: '13', // 小雪
        73: '13', // 中雪
        75: '13', // 大雪
        77: '13', // 雪粒
        80: '09', // 小陣雨
        81: '09', // 中陣雨
        82: '09', // 大陣雨
        85: '13', // 小陣雪
        86: '13', // 大陣雪
        95: '11', // 小雷暴
        96: '11', // 雷暴加小冰雹
        99: '11'  // 雷暴加大冰雹
    };

    const wind_codes=[
        {degree:45,name:"東北"},
        {degree:90,name:"東"},
        {degree:135,name:"東南"},
        {degree:180,name:"南"},
        {degree:225,name:"西南"},
        {degree:270,name:"西"},
        {degree:315,name:"西北"}
    ];

    const wmo_codes=[
        "晴", // 0
        "主要晴朗", // 1
        "局部多云", // 2
        "阴天", // 3
        "能见度因烟雾降低", // 4
        "薄雾", // 5
        "大范围浮尘", // 6
        "风吹起的尘/沙", // 7
        "发展完善的尘/沙旋风", // 8
        "目视范围内的沙尘暴", // 9
        "轻雾", // 10
        "片状浅雾", // 11
        "基本连续的浅雾", // 12
        "可见闪电，无雷声", // 13
        "可见降水，未到达地面", // 14
        "可见降水，到达远处地面", // 15
        "可见降水，到达近处地面", // 16
        "雷暴，本站无降水", // 17
        "飑", // 18
        "漏斗云", // 19
        "毛毛雨或米雪，非阵性", // 20
        "雨，非冻雨，非阵性", // 21
        "雪，非阵性", // 22
        "雨夹雪或冰粒", // 23
        "冻毛毛雨或冻雨", // 24
        "阵雨", // 25
        "阵雪或雨夹雪阵性降水", // 26
        "冰雹阵性降水，或雨夹雹", // 27
        "雾或冰雾", // 28
        "雷暴（伴有或不伴有降水）", // 29
        "轻/中度沙尘暴，减弱", // 30
        "轻/中度沙尘暴，无变化", // 31
        "轻/中度沙尘暴，增强", // 32
        "强沙尘暴，减弱", // 33
        "强沙尘暴，无变化", // 34
        "强沙尘暴，增强", // 35
        "轻/中度低吹雪", // 36
        "强高吹雪", // 37
        "轻/中度高吹雪", // 38
        "强吹雪", // 39
        "远处的雾或冰雾", // 40
        "片状的雾或冰雾", // 41
        "雾/冰雾，可见天空，变薄", // 42
        "雾/冰雾，不可见天空，变薄", // 43
        "雾/冰雾，可见天空，无变化", // 44
        "雾/冰雾，不可见天空，无变化", // 45
        "雾/冰雾，可见天空，变浓", // 46
        "雾/冰雾，不可见天空，变浓", // 47
        "雾，结霜，可见天空", // 48
        "雾，结霜，不可见天空", // 49
        "间歇性轻毛毛雨", // 50
        "连续性轻毛毛雨", // 51
        "间歇性中毛毛雨", // 52
        "连续性中毛毛雨", // 53
        "间歇性强毛毛雨", // 54
        "连续性强毛毛雨", // 55
        "轻冻毛毛雨", // 56
        "中/强冻毛毛雨", // 57
        "毛毛雨和雨，轻", // 58
        "毛毛雨和雨，中/强", // 59
        "间歇性小雨", // 60
        "连续性小雨", // 61
        "间歇性中雨", // 62
        "连续性中雨", // 63
        "间歇性大雨", // 64
        "连续性大雨", // 65
        "轻冻雨", // 66
        "中/强冻雨", // 67
        "雨或毛毛雨夹雪，轻", // 68
        "雨或毛毛雨夹雪，中/强", // 69
        "间歇性小雪", // 70
        "连续性小雪", // 71
        "间歇性中雪", // 72
        "连续性中雪", // 73
        "间歇性大雪", // 74
        "连续性大雪", // 75
        "钻石尘（伴有或不伴有雾）", // 76
        "米雪（伴有或不伴有雾）", // 77
        "孤立的星状雪晶", // 78
        "冰粒", // 79
        "小阵雨", // 80
        "中/强阵雨", // 81
        "大阵雨", // 82
        "小阵性雨夹雪", // 83
        "中/强阵性雨夹雪", // 84
        "小阵雪", // 85
        "中/强阵雪", // 86
        "小阵性雪丸/小冰雹", // 87
        "中/强阵性雪丸/小冰雹", // 88
        "小阵性冰雹，无雷暴", // 89
        "中/强阵性冰雹，无雷暴", // 90
        "小雨，过去一小时有雷暴", // 91
        "中/大雨，过去一小时有雷暴", // 92
        "小雪/雨夹雪/冰雹，过去一小时有雷暴", // 93
        "中/大雪/雨夹雪/冰雹，过去一小时有雷暴", // 94
        "雷暴，轻或中度，无冰雹", // 95
        "雷暴，轻或中度，伴有冰雹", // 96
        "雷暴，强，无冰雹", // 97
        "雷暴伴有沙尘暴", // 98
        "雷暴，强，伴有冰雹" // 99
    ];

    function get_wind_direction(){
        const degree=weather.current_weather.winddirection;
        let wind_direction="北";
        for(let i=0;i<wind_codes.length;i++){
            if(degree<wind_codes[i].degree+22.5 && degree>=wind_codes[i].degree-22.5){
                wind_direction=wind_codes[i].name;
                break;
            }
        }
        return formated("{} {}°",wind_direction,degree);
    }

    document.getElementById("weather_temperature_text").textContent=
    weather.current_weather.temperature
    +weather.current_weather_units.temperature;

    document.getElementById("weather_wind_text").textContent=formated(
        "{}風 風速: {}{}",
        get_wind_direction(),
        weather.current_weather.windspeed,
        weather.current_weather_units.windspeed
    );

    const daynight_box=document.getElementById("weather_daynight_box");
    const daynight_icon=document.createElement("img");
    daynight_icon.classList.add("weather_daynight_icon");
    daynight_icon.src=formated(
        "https://openweathermap.org/img/wn/01{}@2x.png",
        weather.current_weather.is_day?"d":"n"
    );
    daynight_box.appendChild(daynight_icon);

    const weather_icon_box=document.getElementById("weather_icon_box");
    const weather_icon=document.createElement("img");
    weather_icon.classList.add("weather_icon");
    weather_icon.src=formated(
        "https://openweathermap.org/img/wn/{}{}@2x.png",
        icon_codes[weather.current_weather.weathercode]||"01",
        weather.current_weather.is_day?"d":"n"
    );
    weather_icon_box.appendChild(weather_icon);

    weather_describe=0;
}

weather_main();