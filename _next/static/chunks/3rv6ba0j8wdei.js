(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,854363,e=>{"use strict";var r=e.i(843476),o=e.i(271645),a=e.i(689664),s=e.i(508734);let t={sm:{borderRadius:32,borderWidth:1,width:70,height:36},md:{borderRadius:16,borderWidth:1},line:{borderRadius:16,borderWidth:1},"pulse-outside":{borderRadius:16,borderWidth:1},"pulse-inner":{borderRadius:16,borderWidth:1}},i={sm:{dark:{strokeOpacity:.46,innerOpacity:.24,bloomOpacity:.38,innerShadow:"rgba(255, 255, 255, 0.3)",saturation:1.2},light:{strokeOpacity:.12,innerOpacity:.3,bloomOpacity:.16,innerShadow:"rgba(0, 0, 0, 0.14)",saturation:1.8}},md:{dark:{strokeOpacity:.26,innerOpacity:.42,bloomOpacity:.24,innerShadow:"rgba(255, 255, 255, 0.27)",saturation:1.2},light:{strokeOpacity:.12,innerOpacity:.26,bloomOpacity:.34,innerShadow:"rgba(0, 0, 0, 0.14)",saturation:1.5}},line:{dark:{strokeOpacity:1.14,innerOpacity:.7,bloomOpacity:.8,innerShadow:"rgba(255, 255, 255, 0.1)",saturation:1.2},light:{strokeOpacity:.16,innerOpacity:.32,bloomOpacity:.3,innerShadow:"rgba(0, 0, 0, 0.14)",saturation:1.95}},"pulse-outside":{dark:{strokeOpacity:.94,innerOpacity:.34,bloomOpacity:.3,innerShadow:"transparent",saturation:1.2,brightness:1.9,hairlineOpacity:0},light:{strokeOpacity:1.96,innerOpacity:1.04,bloomOpacity:.42,innerShadow:"transparent",saturation:.6,brightness:1.7,hairlineOpacity:0}},"pulse-inner":{dark:{strokeOpacity:1.54,innerOpacity:.44,bloomOpacity:.66,innerShadow:"transparent",saturation:1.2,brightness:.75},light:{strokeOpacity:.32,innerOpacity:.4,bloomOpacity:.8,innerShadow:"transparent",saturation:.75,brightness:1.3}}};i.md.dark,i.md.light;let l={colorful:{border:[{color:"rgb(255, 50, 100)",pos:"33% -7.4%",size:"70px 40px"},{color:"rgb(40, 140, 255)",pos:"12% -5%",size:"60px 35px"},{color:"rgb(50, 200, 80)",pos:"2.1% 68.3%",size:"40px 70px"},{color:"rgb(30, 185, 170)",pos:"2.1% 68.3%",size:"20px 35px"},{color:"rgb(100, 70, 255)",pos:"74.4% 100%",size:"180px 32px"},{color:"rgb(40, 140, 255)",pos:"55% 100%",size:"85px 26px"},{color:"rgb(255, 120, 40)",pos:"93.9% 0%",size:"74px 32px"},{color:"rgb(240, 50, 180)",pos:"100% 27.1%",size:"26px 42px"},{color:"rgb(180, 40, 240)",pos:"100% 27.1%",size:"52px 48px"}],spike:{primary:"rgb(255, 60, 80)",secondary:"rgba(40, 190, 180, 0.98)"},spikeLt:{primary:"rgb(200, 30, 60)",secondary:"rgb(20, 150, 140)"}},mono:{border:[{color:"rgb(180, 180, 180)",pos:"33% -7.4%",size:"70px 40px"},{color:"rgb(140, 140, 140)",pos:"12% -5%",size:"60px 35px"},{color:"rgb(160, 160, 160)",pos:"2.1% 68.3%",size:"40px 70px"},{color:"rgb(130, 130, 130)",pos:"2.1% 68.3%",size:"20px 35px"},{color:"rgb(170, 170, 170)",pos:"74.4% 100%",size:"180px 32px"},{color:"rgb(150, 150, 150)",pos:"55% 100%",size:"85px 26px"},{color:"rgb(190, 190, 190)",pos:"93.9% 0%",size:"74px 32px"},{color:"rgb(145, 145, 145)",pos:"100% 27.1%",size:"26px 42px"},{color:"rgb(165, 165, 165)",pos:"100% 27.1%",size:"52px 48px"}],spike:{primary:"rgb(200, 200, 200)",secondary:"rgb(170, 170, 170)"},spikeLt:{primary:"rgb(80, 80, 80)",secondary:"rgb(120, 120, 120)"}},ocean:{border:[{color:"rgb(100, 80, 220)",pos:"33% -7.4%",size:"70px 40px"},{color:"rgb(60, 120, 255)",pos:"12% -5%",size:"60px 35px"},{color:"rgb(80, 100, 200)",pos:"2.1% 68.3%",size:"40px 70px"},{color:"rgb(50, 140, 220)",pos:"2.1% 68.3%",size:"20px 35px"},{color:"rgb(120, 80, 255)",pos:"74.4% 100%",size:"180px 32px"},{color:"rgb(70, 130, 255)",pos:"55% 100%",size:"85px 26px"},{color:"rgb(140, 100, 240)",pos:"93.9% 0%",size:"74px 32px"},{color:"rgb(90, 110, 230)",pos:"100% 27.1%",size:"26px 42px"},{color:"rgb(130, 70, 255)",pos:"100% 27.1%",size:"52px 48px"}],spike:{primary:"rgb(100, 120, 255)",secondary:"rgba(130, 100, 220, 0.98)"},spikeLt:{primary:"rgb(60, 60, 180)",secondary:"rgb(80, 100, 200)"}},sunset:{border:[{color:"rgb(255, 80, 50)",pos:"33% -7.4%",size:"70px 40px"},{color:"rgb(255, 160, 40)",pos:"12% -5%",size:"60px 35px"},{color:"rgb(255, 120, 60)",pos:"2.1% 68.3%",size:"40px 70px"},{color:"rgb(255, 200, 50)",pos:"2.1% 68.3%",size:"20px 35px"},{color:"rgb(255, 100, 80)",pos:"74.4% 100%",size:"180px 32px"},{color:"rgb(255, 180, 60)",pos:"55% 100%",size:"85px 26px"},{color:"rgb(255, 60, 60)",pos:"93.9% 0%",size:"74px 32px"},{color:"rgb(255, 140, 50)",pos:"100% 27.1%",size:"26px 42px"},{color:"rgb(255, 90, 70)",pos:"100% 27.1%",size:"52px 48px"}],spike:{primary:"rgb(255, 140, 80)",secondary:"rgba(255, 100, 60, 0.98)"},spikeLt:{primary:"rgb(200, 80, 40)",secondary:"rgb(220, 120, 30)"}},forest:{border:[{color:"rgb(46, 160, 90)",pos:"33% -7.4%",size:"70px 40px"},{color:"rgb(30, 190, 120)",pos:"12% -5%",size:"60px 35px"},{color:"rgb(70, 180, 70)",pos:"2.1% 68.3%",size:"40px 70px"},{color:"rgb(20, 150, 130)",pos:"2.1% 68.3%",size:"20px 35px"},{color:"rgb(90, 200, 80)",pos:"74.4% 100%",size:"180px 32px"},{color:"rgb(40, 170, 110)",pos:"55% 100%",size:"85px 26px"},{color:"rgb(120, 210, 70)",pos:"93.9% 0%",size:"74px 32px"},{color:"rgb(35, 145, 100)",pos:"100% 27.1%",size:"26px 42px"},{color:"rgb(60, 195, 140)",pos:"100% 27.1%",size:"52px 48px"}],spike:{primary:"rgb(46, 160, 90)",secondary:"rgba(30, 190, 120,, 0.98)"},spikeLt:{primary:"rgb(33, 115, 65)",secondary:"rgb(22, 137, 86)"}},candy:{border:[{color:"rgb(240, 70, 170)",pos:"33% -7.4%",size:"70px 40px"},{color:"rgb(255, 90, 140)",pos:"12% -5%",size:"60px 35px"},{color:"rgb(215, 60, 200)",pos:"2.1% 68.3%",size:"40px 70px"},{color:"rgb(255, 110, 180)",pos:"2.1% 68.3%",size:"20px 35px"},{color:"rgb(200, 80, 240)",pos:"74.4% 100%",size:"180px 32px"},{color:"rgb(250, 60, 150)",pos:"55% 100%",size:"85px 26px"},{color:"rgb(230, 120, 220)",pos:"93.9% 0%",size:"74px 32px"},{color:"rgb(245, 85, 165)",pos:"100% 27.1%",size:"26px 42px"},{color:"rgb(210, 70, 230)",pos:"100% 27.1%",size:"52px 48px"}],spike:{primary:"rgb(240, 70, 170)",secondary:"rgba(255, 90, 140,, 0.98)"},spikeLt:{primary:"rgb(173, 50, 122)",secondary:"rgb(184, 65, 101)"}},ice:{border:[{color:"rgb(90, 200, 240)",pos:"33% -7.4%",size:"70px 40px"},{color:"rgb(60, 175, 230)",pos:"12% -5%",size:"60px 35px"},{color:"rgb(130, 220, 250)",pos:"2.1% 68.3%",size:"40px 70px"},{color:"rgb(70, 190, 215)",pos:"2.1% 68.3%",size:"20px 35px"},{color:"rgb(110, 210, 255)",pos:"74.4% 100%",size:"180px 32px"},{color:"rgb(50, 165, 220)",pos:"55% 100%",size:"85px 26px"},{color:"rgb(150, 230, 250)",pos:"93.9% 0%",size:"74px 32px"},{color:"rgb(85, 195, 235)",pos:"100% 27.1%",size:"26px 42px"},{color:"rgb(65, 180, 245)",pos:"100% 27.1%",size:"52px 48px"}],spike:{primary:"rgb(90, 200, 240)",secondary:"rgba(60, 175, 230,, 0.98)"},spikeLt:{primary:"rgb(65, 144, 173)",secondary:"rgb(43, 126, 166)"}},gold:{border:[{color:"rgb(240, 190, 60)",pos:"33% -7.4%",size:"70px 40px"},{color:"rgb(255, 210, 90)",pos:"12% -5%",size:"60px 35px"},{color:"rgb(225, 165, 40)",pos:"2.1% 68.3%",size:"40px 70px"},{color:"rgb(250, 200, 70)",pos:"2.1% 68.3%",size:"20px 35px"},{color:"rgb(255, 225, 120)",pos:"74.4% 100%",size:"180px 32px"},{color:"rgb(230, 175, 50)",pos:"55% 100%",size:"85px 26px"},{color:"rgb(245, 205, 85)",pos:"93.9% 0%",size:"74px 32px"},{color:"rgb(215, 155, 35)",pos:"100% 27.1%",size:"26px 42px"},{color:"rgb(255, 215, 100)",pos:"100% 27.1%",size:"52px 48px"}],spike:{primary:"rgb(240, 190, 60)",secondary:"rgba(255, 210, 90,, 0.98)"},spikeLt:{primary:"rgb(173, 137, 43)",secondary:"rgb(184, 151, 65)"}}},b={colorful:{border:[{color:"rgb(50, 200, 80)",pos:"2% 68%",size:"9px 18px"},{color:"rgb(30, 185, 170)",pos:"2% 68%",size:"4px 8px"},{color:"rgb(255, 120, 40)",pos:"72% -3%",size:"59px 9px"},{color:"rgb(100, 70, 255)",pos:"74% 100%",size:"42px 7px"},{color:"rgb(240, 50, 180)",pos:"100% 27%",size:"10px 17px"},{color:"rgb(180, 40, 240)",pos:"100% 27%",size:"10px 18px"},{color:"rgb(40, 140, 255)",pos:"100% 27%",size:"5px 10px"},{color:"rgb(255, 50, 100)",pos:"100% 27%",size:"11px 12px"}],inner:[{color:"rgba(50, 200, 80, 0.5)",pos:"2% 68%",size:"9px 18px"},{color:"rgba(30, 185, 170, 0.45)",pos:"2% 68%",size:"4px 8px"},{color:"rgba(255, 120, 40, 0.35)",pos:"72% -3%",size:"59px 9px"},{color:"rgba(100, 70, 255, 0.35)",pos:"74% 100%",size:"42px 7px"},{color:"rgba(240, 50, 180, 0.3)",pos:"100% 27%",size:"10px 17px"},{color:"rgba(180, 40, 240, 0.4)",pos:"100% 27%",size:"10px 18px"},{color:"rgba(40, 140, 255, 0.3)",pos:"100% 27%",size:"5px 10px"},{color:"rgba(255, 50, 100, 0.3)",pos:"100% 27%",size:"11px 12px"}]},mono:{border:[{color:"rgb(160, 160, 160)",pos:"2% 68%",size:"9px 18px"},{color:"rgb(140, 140, 140)",pos:"2% 68%",size:"4px 8px"},{color:"rgb(180, 180, 180)",pos:"72% -3%",size:"59px 9px"},{color:"rgb(150, 150, 150)",pos:"74% 100%",size:"42px 7px"},{color:"rgb(170, 170, 170)",pos:"100% 27%",size:"10px 17px"},{color:"rgb(155, 155, 155)",pos:"100% 27%",size:"10px 18px"},{color:"rgb(145, 145, 145)",pos:"100% 27%",size:"5px 10px"},{color:"rgb(165, 165, 165)",pos:"100% 27%",size:"11px 12px"}],inner:[{color:"rgba(160, 160, 160, 0.25)",pos:"2% 68%",size:"9px 18px"},{color:"rgba(140, 140, 140, 0.22)",pos:"2% 68%",size:"4px 8px"},{color:"rgba(180, 180, 180, 0.17)",pos:"72% -3%",size:"59px 9px"},{color:"rgba(150, 150, 150, 0.17)",pos:"74% 100%",size:"42px 7px"},{color:"rgba(170, 170, 170, 0.15)",pos:"100% 27%",size:"10px 17px"},{color:"rgba(155, 155, 155, 0.20)",pos:"100% 27%",size:"10px 18px"},{color:"rgba(145, 145, 145, 0.15)",pos:"100% 27%",size:"5px 10px"},{color:"rgba(165, 165, 165, 0.15)",pos:"100% 27%",size:"11px 12px"}]},ocean:{border:[{color:"rgb(60, 140, 200)",pos:"2% 68%",size:"9px 18px"},{color:"rgb(50, 120, 180)",pos:"2% 68%",size:"4px 8px"},{color:"rgb(100, 80, 220)",pos:"72% -3%",size:"59px 9px"},{color:"rgb(80, 100, 255)",pos:"74% 100%",size:"42px 7px"},{color:"rgb(120, 70, 240)",pos:"100% 27%",size:"10px 17px"},{color:"rgb(90, 80, 220)",pos:"100% 27%",size:"10px 18px"},{color:"rgb(70, 110, 255)",pos:"100% 27%",size:"5px 10px"},{color:"rgb(110, 90, 230)",pos:"100% 27%",size:"11px 12px"}],inner:[{color:"rgba(60, 140, 200, 0.5)",pos:"2% 68%",size:"9px 18px"},{color:"rgba(50, 120, 180, 0.45)",pos:"2% 68%",size:"4px 8px"},{color:"rgba(100, 80, 220, 0.35)",pos:"72% -3%",size:"59px 9px"},{color:"rgba(80, 100, 255, 0.35)",pos:"74% 100%",size:"42px 7px"},{color:"rgba(120, 70, 240, 0.3)",pos:"100% 27%",size:"10px 17px"},{color:"rgba(90, 80, 220, 0.4)",pos:"100% 27%",size:"10px 18px"},{color:"rgba(70, 110, 255, 0.3)",pos:"100% 27%",size:"5px 10px"},{color:"rgba(110, 90, 230, 0.3)",pos:"100% 27%",size:"11px 12px"}]},sunset:{border:[{color:"rgb(255, 180, 50)",pos:"2% 68%",size:"9px 18px"},{color:"rgb(255, 150, 40)",pos:"2% 68%",size:"4px 8px"},{color:"rgb(255, 80, 60)",pos:"72% -3%",size:"59px 9px"},{color:"rgb(255, 100, 80)",pos:"74% 100%",size:"42px 7px"},{color:"rgb(255, 60, 80)",pos:"100% 27%",size:"10px 17px"},{color:"rgb(255, 120, 60)",pos:"100% 27%",size:"10px 18px"},{color:"rgb(255, 200, 50)",pos:"100% 27%",size:"5px 10px"},{color:"rgb(255, 90, 70)",pos:"100% 27%",size:"11px 12px"}],inner:[{color:"rgba(255, 180, 50, 0.5)",pos:"2% 68%",size:"9px 18px"},{color:"rgba(255, 150, 40, 0.45)",pos:"2% 68%",size:"4px 8px"},{color:"rgba(255, 80, 60, 0.35)",pos:"72% -3%",size:"59px 9px"},{color:"rgba(255, 100, 80, 0.35)",pos:"74% 100%",size:"42px 7px"},{color:"rgba(255, 60, 80, 0.3)",pos:"100% 27%",size:"10px 17px"},{color:"rgba(255, 120, 60, 0.4)",pos:"100% 27%",size:"10px 18px"},{color:"rgba(255, 200, 50, 0.3)",pos:"100% 27%",size:"5px 10px"},{color:"rgba(255, 90, 70, 0.3)",pos:"100% 27%",size:"11px 12px"}]},forest:{border:[{color:"rgb(46, 160, 90)",pos:"2% 68%",size:"9px 18px"},{color:"rgb(30, 190, 120)",pos:"2% 68%",size:"4px 8px"},{color:"rgb(70, 180, 70)",pos:"72% -3%",size:"59px 9px"},{color:"rgb(20, 150, 130)",pos:"74% 100%",size:"42px 7px"},{color:"rgb(90, 200, 80)",pos:"100% 27%",size:"10px 17px"},{color:"rgb(40, 170, 110)",pos:"100% 27%",size:"10px 18px"},{color:"rgb(120, 210, 70)",pos:"100% 27%",size:"5px 10px"},{color:"rgb(35, 145, 100)",pos:"100% 27%",size:"11px 12px"}],inner:[{color:"rgba(60, 195, 140,, 0.5)",pos:"2% 68%",size:"9px 18px"},{color:"rgba(46, 160, 90,, 0.45)",pos:"2% 68%",size:"4px 8px"},{color:"rgba(30, 190, 120,, 0.35)",pos:"72% -3%",size:"59px 9px"},{color:"rgba(70, 180, 70,, 0.35)",pos:"74% 100%",size:"42px 7px"},{color:"rgba(20, 150, 130,, 0.3)",pos:"100% 27%",size:"10px 17px"},{color:"rgba(90, 200, 80,, 0.4)",pos:"100% 27%",size:"10px 18px"},{color:"rgba(40, 170, 110,, 0.3)",pos:"100% 27%",size:"5px 10px"},{color:"rgba(120, 210, 70,, 0.3)",pos:"100% 27%",size:"11px 12px"}]},candy:{border:[{color:"rgb(240, 70, 170)",pos:"2% 68%",size:"9px 18px"},{color:"rgb(255, 90, 140)",pos:"2% 68%",size:"4px 8px"},{color:"rgb(215, 60, 200)",pos:"72% -3%",size:"59px 9px"},{color:"rgb(255, 110, 180)",pos:"74% 100%",size:"42px 7px"},{color:"rgb(200, 80, 240)",pos:"100% 27%",size:"10px 17px"},{color:"rgb(250, 60, 150)",pos:"100% 27%",size:"10px 18px"},{color:"rgb(230, 120, 220)",pos:"100% 27%",size:"5px 10px"},{color:"rgb(245, 85, 165)",pos:"100% 27%",size:"11px 12px"}],inner:[{color:"rgba(210, 70, 230,, 0.5)",pos:"2% 68%",size:"9px 18px"},{color:"rgba(240, 70, 170,, 0.45)",pos:"2% 68%",size:"4px 8px"},{color:"rgba(255, 90, 140,, 0.35)",pos:"72% -3%",size:"59px 9px"},{color:"rgba(215, 60, 200,, 0.35)",pos:"74% 100%",size:"42px 7px"},{color:"rgba(255, 110, 180,, 0.3)",pos:"100% 27%",size:"10px 17px"},{color:"rgba(200, 80, 240,, 0.4)",pos:"100% 27%",size:"10px 18px"},{color:"rgba(250, 60, 150,, 0.3)",pos:"100% 27%",size:"5px 10px"},{color:"rgba(230, 120, 220,, 0.3)",pos:"100% 27%",size:"11px 12px"}]},ice:{border:[{color:"rgb(90, 200, 240)",pos:"2% 68%",size:"9px 18px"},{color:"rgb(60, 175, 230)",pos:"2% 68%",size:"4px 8px"},{color:"rgb(130, 220, 250)",pos:"72% -3%",size:"59px 9px"},{color:"rgb(70, 190, 215)",pos:"74% 100%",size:"42px 7px"},{color:"rgb(110, 210, 255)",pos:"100% 27%",size:"10px 17px"},{color:"rgb(50, 165, 220)",pos:"100% 27%",size:"10px 18px"},{color:"rgb(150, 230, 250)",pos:"100% 27%",size:"5px 10px"},{color:"rgb(85, 195, 235)",pos:"100% 27%",size:"11px 12px"}],inner:[{color:"rgba(65, 180, 245,, 0.5)",pos:"2% 68%",size:"9px 18px"},{color:"rgba(90, 200, 240,, 0.45)",pos:"2% 68%",size:"4px 8px"},{color:"rgba(60, 175, 230,, 0.35)",pos:"72% -3%",size:"59px 9px"},{color:"rgba(130, 220, 250,, 0.35)",pos:"74% 100%",size:"42px 7px"},{color:"rgba(70, 190, 215,, 0.3)",pos:"100% 27%",size:"10px 17px"},{color:"rgba(110, 210, 255,, 0.4)",pos:"100% 27%",size:"10px 18px"},{color:"rgba(50, 165, 220,, 0.3)",pos:"100% 27%",size:"5px 10px"},{color:"rgba(150, 230, 250,, 0.3)",pos:"100% 27%",size:"11px 12px"}]},gold:{border:[{color:"rgb(240, 190, 60)",pos:"2% 68%",size:"9px 18px"},{color:"rgb(255, 210, 90)",pos:"2% 68%",size:"4px 8px"},{color:"rgb(225, 165, 40)",pos:"72% -3%",size:"59px 9px"},{color:"rgb(250, 200, 70)",pos:"74% 100%",size:"42px 7px"},{color:"rgb(255, 225, 120)",pos:"100% 27%",size:"10px 17px"},{color:"rgb(230, 175, 50)",pos:"100% 27%",size:"10px 18px"},{color:"rgb(245, 205, 85)",pos:"100% 27%",size:"5px 10px"},{color:"rgb(215, 155, 35)",pos:"100% 27%",size:"11px 12px"}],inner:[{color:"rgba(255, 215, 100,, 0.5)",pos:"2% 68%",size:"9px 18px"},{color:"rgba(240, 190, 60,, 0.45)",pos:"2% 68%",size:"4px 8px"},{color:"rgba(255, 210, 90,, 0.35)",pos:"72% -3%",size:"59px 9px"},{color:"rgba(225, 165, 40,, 0.35)",pos:"74% 100%",size:"42px 7px"},{color:"rgba(250, 200, 70,, 0.3)",pos:"100% 27%",size:"10px 17px"},{color:"rgba(255, 225, 120,, 0.4)",pos:"100% 27%",size:"10px 18px"},{color:"rgba(230, 175, 50,, 0.3)",pos:"100% 27%",size:"5px 10px"},{color:"rgba(245, 205, 85,, 0.3)",pos:"100% 27%",size:"11px 12px"}]}},p={colorful:{dark:[{color:"rgb(255, 50, 100)",sizeW:36,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(40, 180, 220)",sizeW:30,sizeH:32,offsetX:39,offsetY:0},{color:"rgb(50, 200, 80)",sizeW:33,sizeH:28,offsetX:-36,offsetY:2},{color:"rgb(180, 40, 240)",sizeW:29,sizeH:34,offsetX:-54,offsetY:0},{color:"rgb(255, 160, 30)",sizeW:27,sizeH:30,offsetX:51,offsetY:-1},{color:"rgb(100, 70, 255)",sizeW:36,sizeH:24,offsetX:21,offsetY:1},{color:"rgb(40, 140, 255)",sizeW:30,sizeH:22,offsetX:-21,offsetY:0},{color:"rgb(240, 50, 180)",sizeW:25,sizeH:28,offsetX:66,offsetY:1},{color:"rgb(30, 185, 170)",sizeW:23,sizeH:30,offsetX:-66,offsetY:-1}],light:[{color:"rgb(255, 50, 100)",sizeW:45,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(40, 140, 255)",sizeW:35,sizeH:32,offsetX:65,offsetY:0},{color:"rgb(50, 200, 80)",sizeW:40,sizeH:28,offsetX:-60,offsetY:2},{color:"rgb(180, 40, 240)",sizeW:35,sizeH:34,offsetX:-90,offsetY:0},{color:"rgb(30, 185, 170)",sizeW:38,sizeH:30,offsetX:85,offsetY:-1},{color:"rgb(100, 70, 255)",sizeW:50,sizeH:24,offsetX:35,offsetY:1},{color:"rgb(40, 140, 255)",sizeW:40,sizeH:22,offsetX:-35,offsetY:0},{color:"rgb(255, 120, 40)",sizeW:35,sizeH:28,offsetX:110,offsetY:1},{color:"rgb(240, 50, 180)",sizeW:30,sizeH:30,offsetX:-110,offsetY:-1}]},mono:{dark:[{color:"rgb(200, 200, 200)",sizeW:36,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(170, 170, 170)",sizeW:30,sizeH:32,offsetX:39,offsetY:0},{color:"rgb(155, 155, 155)",sizeW:33,sizeH:28,offsetX:-36,offsetY:2},{color:"rgb(185, 185, 185)",sizeW:29,sizeH:34,offsetX:-54,offsetY:0},{color:"rgb(165, 165, 165)",sizeW:27,sizeH:30,offsetX:51,offsetY:-1},{color:"rgb(180, 180, 180)",sizeW:36,sizeH:24,offsetX:21,offsetY:1},{color:"rgb(160, 160, 160)",sizeW:30,sizeH:22,offsetX:-21,offsetY:0},{color:"rgb(175, 175, 175)",sizeW:25,sizeH:28,offsetX:66,offsetY:1},{color:"rgb(190, 190, 190)",sizeW:23,sizeH:30,offsetX:-66,offsetY:-1}],light:[{color:"rgb(100, 100, 100)",sizeW:45,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(80, 80, 80)",sizeW:35,sizeH:32,offsetX:65,offsetY:0},{color:"rgb(90, 90, 90)",sizeW:40,sizeH:28,offsetX:-60,offsetY:2},{color:"rgb(70, 70, 70)",sizeW:35,sizeH:34,offsetX:-90,offsetY:0},{color:"rgb(85, 85, 85)",sizeW:38,sizeH:30,offsetX:85,offsetY:-1},{color:"rgb(95, 95, 95)",sizeW:50,sizeH:24,offsetX:35,offsetY:1},{color:"rgb(75, 75, 75)",sizeW:40,sizeH:22,offsetX:-35,offsetY:0},{color:"rgb(105, 105, 105)",sizeW:35,sizeH:28,offsetX:110,offsetY:1},{color:"rgb(65, 65, 65)",sizeW:30,sizeH:30,offsetX:-110,offsetY:-1}]},ocean:{dark:[{color:"rgb(100, 80, 220)",sizeW:36,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(60, 120, 255)",sizeW:30,sizeH:32,offsetX:39,offsetY:0},{color:"rgb(80, 100, 200)",sizeW:33,sizeH:28,offsetX:-36,offsetY:2},{color:"rgb(130, 70, 255)",sizeW:29,sizeH:34,offsetX:-54,offsetY:0},{color:"rgb(70, 130, 255)",sizeW:27,sizeH:30,offsetX:51,offsetY:-1},{color:"rgb(120, 80, 255)",sizeW:36,sizeH:24,offsetX:21,offsetY:1},{color:"rgb(90, 110, 230)",sizeW:30,sizeH:22,offsetX:-21,offsetY:0},{color:"rgb(110, 90, 240)",sizeW:25,sizeH:28,offsetX:66,offsetY:1},{color:"rgb(140, 100, 255)",sizeW:23,sizeH:30,offsetX:-66,offsetY:-1}],light:[{color:"rgb(80, 60, 200)",sizeW:45,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(50, 100, 220)",sizeW:35,sizeH:32,offsetX:65,offsetY:0},{color:"rgb(70, 90, 190)",sizeW:40,sizeH:28,offsetX:-60,offsetY:2},{color:"rgb(110, 60, 220)",sizeW:35,sizeH:34,offsetX:-90,offsetY:0},{color:"rgb(60, 110, 230)",sizeW:38,sizeH:30,offsetX:85,offsetY:-1},{color:"rgb(100, 70, 240)",sizeW:50,sizeH:24,offsetX:35,offsetY:1},{color:"rgb(80, 100, 210)",sizeW:40,sizeH:22,offsetX:-35,offsetY:0},{color:"rgb(90, 80, 225)",sizeW:35,sizeH:28,offsetX:110,offsetY:1},{color:"rgb(120, 90, 245)",sizeW:30,sizeH:30,offsetX:-110,offsetY:-1}]},sunset:{dark:[{color:"rgb(255, 100, 60)",sizeW:36,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(255, 180, 50)",sizeW:30,sizeH:32,offsetX:39,offsetY:0},{color:"rgb(255, 140, 70)",sizeW:33,sizeH:28,offsetX:-36,offsetY:2},{color:"rgb(255, 80, 80)",sizeW:29,sizeH:34,offsetX:-54,offsetY:0},{color:"rgb(255, 200, 60)",sizeW:27,sizeH:30,offsetX:51,offsetY:-1},{color:"rgb(255, 120, 50)",sizeW:36,sizeH:24,offsetX:21,offsetY:1},{color:"rgb(255, 160, 80)",sizeW:30,sizeH:22,offsetX:-21,offsetY:0},{color:"rgb(255, 90, 60)",sizeW:25,sizeH:28,offsetX:66,offsetY:1},{color:"rgb(255, 70, 70)",sizeW:23,sizeH:30,offsetX:-66,offsetY:-1}],light:[{color:"rgb(220, 80, 40)",sizeW:45,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(230, 150, 30)",sizeW:35,sizeH:32,offsetX:65,offsetY:0},{color:"rgb(210, 110, 50)",sizeW:40,sizeH:28,offsetX:-60,offsetY:2},{color:"rgb(200, 60, 60)",sizeW:35,sizeH:34,offsetX:-90,offsetY:0},{color:"rgb(220, 170, 40)",sizeW:38,sizeH:30,offsetX:85,offsetY:-1},{color:"rgb(210, 100, 30)",sizeW:50,sizeH:24,offsetX:35,offsetY:1},{color:"rgb(230, 130, 60)",sizeW:40,sizeH:22,offsetX:-35,offsetY:0},{color:"rgb(190, 70, 50)",sizeW:35,sizeH:28,offsetX:110,offsetY:1},{color:"rgb(180, 50, 50)",sizeW:30,sizeH:30,offsetX:-110,offsetY:-1}]},forest:{dark:[{color:"rgb(46, 160, 90)",sizeW:36,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(30, 190, 120)",sizeW:30,sizeH:32,offsetX:39,offsetY:0},{color:"rgb(70, 180, 70)",sizeW:33,sizeH:28,offsetX:-36,offsetY:2},{color:"rgb(20, 150, 130)",sizeW:29,sizeH:34,offsetX:-54,offsetY:0},{color:"rgb(90, 200, 80)",sizeW:27,sizeH:30,offsetX:51,offsetY:-1},{color:"rgb(40, 170, 110)",sizeW:36,sizeH:24,offsetX:21,offsetY:1},{color:"rgb(120, 210, 70)",sizeW:30,sizeH:22,offsetX:-21,offsetY:0},{color:"rgb(35, 145, 100)",sizeW:25,sizeH:28,offsetX:66,offsetY:1},{color:"rgb(60, 195, 140)",sizeW:23,sizeH:30,offsetX:-66,offsetY:-1}],light:[{color:"rgb(33, 115, 65)",sizeW:45,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(22, 137, 86)",sizeW:35,sizeH:32,offsetX:65,offsetY:0},{color:"rgb(50, 130, 50)",sizeW:40,sizeH:28,offsetX:-60,offsetY:2},{color:"rgb(14, 108, 94)",sizeW:35,sizeH:34,offsetX:-90,offsetY:0},{color:"rgb(65, 144, 58)",sizeW:38,sizeH:30,offsetX:85,offsetY:-1},{color:"rgb(29, 122, 79)",sizeW:50,sizeH:24,offsetX:35,offsetY:1},{color:"rgb(86, 151, 50)",sizeW:40,sizeH:22,offsetX:-35,offsetY:0},{color:"rgb(25, 104, 72)",sizeW:35,sizeH:28,offsetX:110,offsetY:1},{color:"rgb(43, 140, 101)",sizeW:30,sizeH:30,offsetX:-110,offsetY:-1}]},candy:{dark:[{color:"rgb(240, 70, 170)",sizeW:36,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(255, 90, 140)",sizeW:30,sizeH:32,offsetX:39,offsetY:0},{color:"rgb(215, 60, 200)",sizeW:33,sizeH:28,offsetX:-36,offsetY:2},{color:"rgb(255, 110, 180)",sizeW:29,sizeH:34,offsetX:-54,offsetY:0},{color:"rgb(200, 80, 240)",sizeW:27,sizeH:30,offsetX:51,offsetY:-1},{color:"rgb(250, 60, 150)",sizeW:36,sizeH:24,offsetX:21,offsetY:1},{color:"rgb(230, 120, 220)",sizeW:30,sizeH:22,offsetX:-21,offsetY:0},{color:"rgb(245, 85, 165)",sizeW:25,sizeH:28,offsetX:66,offsetY:1},{color:"rgb(210, 70, 230)",sizeW:23,sizeH:30,offsetX:-66,offsetY:-1}],light:[{color:"rgb(173, 50, 122)",sizeW:45,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(184, 65, 101)",sizeW:35,sizeH:32,offsetX:65,offsetY:0},{color:"rgb(155, 43, 144)",sizeW:40,sizeH:28,offsetX:-60,offsetY:2},{color:"rgb(184, 79, 130)",sizeW:35,sizeH:34,offsetX:-90,offsetY:0},{color:"rgb(144, 58, 173)",sizeW:38,sizeH:30,offsetX:85,offsetY:-1},{color:"rgb(180, 43, 108)",sizeW:50,sizeH:24,offsetX:35,offsetY:1},{color:"rgb(166, 86, 158)",sizeW:40,sizeH:22,offsetX:-35,offsetY:0},{color:"rgb(176, 61, 119)",sizeW:35,sizeH:28,offsetX:110,offsetY:1},{color:"rgb(151, 50, 166)",sizeW:30,sizeH:30,offsetX:-110,offsetY:-1}]},ice:{dark:[{color:"rgb(90, 200, 240)",sizeW:36,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(60, 175, 230)",sizeW:30,sizeH:32,offsetX:39,offsetY:0},{color:"rgb(130, 220, 250)",sizeW:33,sizeH:28,offsetX:-36,offsetY:2},{color:"rgb(70, 190, 215)",sizeW:29,sizeH:34,offsetX:-54,offsetY:0},{color:"rgb(110, 210, 255)",sizeW:27,sizeH:30,offsetX:51,offsetY:-1},{color:"rgb(50, 165, 220)",sizeW:36,sizeH:24,offsetX:21,offsetY:1},{color:"rgb(150, 230, 250)",sizeW:30,sizeH:22,offsetX:-21,offsetY:0},{color:"rgb(85, 195, 235)",sizeW:25,sizeH:28,offsetX:66,offsetY:1},{color:"rgb(65, 180, 245)",sizeW:23,sizeH:30,offsetX:-66,offsetY:-1}],light:[{color:"rgb(65, 144, 173)",sizeW:45,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(43, 126, 166)",sizeW:35,sizeH:32,offsetX:65,offsetY:0},{color:"rgb(94, 158, 180)",sizeW:40,sizeH:28,offsetX:-60,offsetY:2},{color:"rgb(50, 137, 155)",sizeW:35,sizeH:34,offsetX:-90,offsetY:0},{color:"rgb(79, 151, 184)",sizeW:38,sizeH:30,offsetX:85,offsetY:-1},{color:"rgb(36, 119, 158)",sizeW:50,sizeH:24,offsetX:35,offsetY:1},{color:"rgb(108, 166, 180)",sizeW:40,sizeH:22,offsetX:-35,offsetY:0},{color:"rgb(61, 140, 169)",sizeW:35,sizeH:28,offsetX:110,offsetY:1},{color:"rgb(47, 130, 176)",sizeW:30,sizeH:30,offsetX:-110,offsetY:-1}]},gold:{dark:[{color:"rgb(240, 190, 60)",sizeW:36,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(255, 210, 90)",sizeW:30,sizeH:32,offsetX:39,offsetY:0},{color:"rgb(225, 165, 40)",sizeW:33,sizeH:28,offsetX:-36,offsetY:2},{color:"rgb(250, 200, 70)",sizeW:29,sizeH:34,offsetX:-54,offsetY:0},{color:"rgb(255, 225, 120)",sizeW:27,sizeH:30,offsetX:51,offsetY:-1},{color:"rgb(230, 175, 50)",sizeW:36,sizeH:24,offsetX:21,offsetY:1},{color:"rgb(245, 205, 85)",sizeW:30,sizeH:22,offsetX:-21,offsetY:0},{color:"rgb(215, 155, 35)",sizeW:25,sizeH:28,offsetX:66,offsetY:1},{color:"rgb(255, 215, 100)",sizeW:23,sizeH:30,offsetX:-66,offsetY:-1}],light:[{color:"rgb(173, 137, 43)",sizeW:45,sizeH:36,offsetX:0,offsetY:2},{color:"rgb(184, 151, 65)",sizeW:35,sizeH:32,offsetX:65,offsetY:0},{color:"rgb(162, 119, 29)",sizeW:40,sizeH:28,offsetX:-60,offsetY:2},{color:"rgb(180, 144, 50)",sizeW:35,sizeH:34,offsetX:-90,offsetY:0},{color:"rgb(184, 162, 86)",sizeW:38,sizeH:30,offsetX:85,offsetY:-1},{color:"rgb(166, 126, 36)",sizeW:50,sizeH:24,offsetX:35,offsetY:1},{color:"rgb(176, 148, 61)",sizeW:40,sizeH:22,offsetX:-35,offsetY:0},{color:"rgb(155, 112, 25)",sizeW:35,sizeH:28,offsetX:110,offsetY:1},{color:"rgb(184, 155, 72)",sizeW:30,sizeH:30,offsetX:-110,offsetY:-1}]}},n={colorful:[{color:"rgba(255, 50, 100, 0.48)",sizeW:33,sizeH:30,offsetX:0,offsetY:0},{color:"rgba(40, 180, 220, 0.42)",sizeW:24,sizeH:26,offsetX:39,offsetY:-3},{color:"rgba(50, 200, 80, 0.48)",sizeW:27,sizeH:24,offsetX:-36,offsetY:0},{color:"rgba(180, 40, 240, 0.42)",sizeW:23,sizeH:28,offsetX:-54,offsetY:-2},{color:"rgba(255, 160, 30, 0.50)",sizeW:24,sizeH:24,offsetX:51,offsetY:-1},{color:"rgba(100, 70, 255, 0.45)",sizeW:30,sizeH:20,offsetX:21,offsetY:0},{color:"rgba(40, 140, 255, 0.40)",sizeW:25,sizeH:18,offsetX:-21,offsetY:-2},{color:"rgba(240, 50, 180, 0.45)",sizeW:21,sizeH:24,offsetX:66,offsetY:0},{color:"rgba(30, 185, 170, 0.52)",sizeW:18,sizeH:26,offsetX:-66,offsetY:-1}],mono:[{color:"rgba(200, 200, 200, 0.48)",sizeW:33,sizeH:30,offsetX:0,offsetY:0},{color:"rgba(170, 170, 170, 0.42)",sizeW:24,sizeH:26,offsetX:39,offsetY:-3},{color:"rgba(155, 155, 155, 0.48)",sizeW:27,sizeH:24,offsetX:-36,offsetY:0},{color:"rgba(185, 185, 185, 0.42)",sizeW:23,sizeH:28,offsetX:-54,offsetY:-2},{color:"rgba(165, 165, 165, 0.50)",sizeW:24,sizeH:24,offsetX:51,offsetY:-1},{color:"rgba(180, 180, 180, 0.45)",sizeW:30,sizeH:20,offsetX:21,offsetY:0},{color:"rgba(160, 160, 160, 0.40)",sizeW:25,sizeH:18,offsetX:-21,offsetY:-2},{color:"rgba(175, 175, 175, 0.45)",sizeW:21,sizeH:24,offsetX:66,offsetY:0},{color:"rgba(190, 190, 190, 0.52)",sizeW:18,sizeH:26,offsetX:-66,offsetY:-1}],ocean:[{color:"rgba(100, 80, 220, 0.48)",sizeW:33,sizeH:30,offsetX:0,offsetY:0},{color:"rgba(60, 120, 255, 0.42)",sizeW:24,sizeH:26,offsetX:39,offsetY:-3},{color:"rgba(80, 100, 200, 0.48)",sizeW:27,sizeH:24,offsetX:-36,offsetY:0},{color:"rgba(130, 70, 255, 0.42)",sizeW:23,sizeH:28,offsetX:-54,offsetY:-2},{color:"rgba(70, 130, 255, 0.50)",sizeW:24,sizeH:24,offsetX:51,offsetY:-1},{color:"rgba(120, 80, 255, 0.45)",sizeW:30,sizeH:20,offsetX:21,offsetY:0},{color:"rgba(90, 110, 230, 0.40)",sizeW:25,sizeH:18,offsetX:-21,offsetY:-2},{color:"rgba(110, 90, 240, 0.45)",sizeW:21,sizeH:24,offsetX:66,offsetY:0},{color:"rgba(140, 100, 255, 0.52)",sizeW:18,sizeH:26,offsetX:-66,offsetY:-1}],sunset:[{color:"rgba(255, 100, 60, 0.48)",sizeW:33,sizeH:30,offsetX:0,offsetY:0},{color:"rgba(255, 180, 50, 0.42)",sizeW:24,sizeH:26,offsetX:39,offsetY:-3},{color:"rgba(255, 140, 70, 0.48)",sizeW:27,sizeH:24,offsetX:-36,offsetY:0},{color:"rgba(255, 80, 80, 0.42)",sizeW:23,sizeH:28,offsetX:-54,offsetY:-2},{color:"rgba(255, 200, 60, 0.50)",sizeW:24,sizeH:24,offsetX:51,offsetY:-1},{color:"rgba(255, 120, 50, 0.45)",sizeW:30,sizeH:20,offsetX:21,offsetY:0},{color:"rgba(255, 160, 80, 0.40)",sizeW:25,sizeH:18,offsetX:-21,offsetY:-2},{color:"rgba(255, 90, 60, 0.45)",sizeW:21,sizeH:24,offsetX:66,offsetY:0},{color:"rgba(255, 70, 70, 0.52)",sizeW:18,sizeH:26,offsetX:-66,offsetY:-1}],forest:[{color:"rgba(46, 160, 90,, 0.48)",sizeW:33,sizeH:30,offsetX:0,offsetY:0},{color:"rgba(30, 190, 120,, 0.42)",sizeW:24,sizeH:26,offsetX:39,offsetY:-3},{color:"rgba(70, 180, 70,, 0.48)",sizeW:27,sizeH:24,offsetX:-36,offsetY:0},{color:"rgba(20, 150, 130,, 0.42)",sizeW:23,sizeH:28,offsetX:-54,offsetY:-2},{color:"rgba(90, 200, 80,, 0.50)",sizeW:24,sizeH:24,offsetX:51,offsetY:-1},{color:"rgba(40, 170, 110,, 0.45)",sizeW:30,sizeH:20,offsetX:21,offsetY:0},{color:"rgba(120, 210, 70,, 0.40)",sizeW:25,sizeH:18,offsetX:-21,offsetY:-2},{color:"rgba(35, 145, 100,, 0.45)",sizeW:21,sizeH:24,offsetX:66,offsetY:0},{color:"rgba(60, 195, 140,, 0.52)",sizeW:18,sizeH:26,offsetX:-66,offsetY:-1}],candy:[{color:"rgba(240, 70, 170,, 0.48)",sizeW:33,sizeH:30,offsetX:0,offsetY:0},{color:"rgba(255, 90, 140,, 0.42)",sizeW:24,sizeH:26,offsetX:39,offsetY:-3},{color:"rgba(215, 60, 200,, 0.48)",sizeW:27,sizeH:24,offsetX:-36,offsetY:0},{color:"rgba(255, 110, 180,, 0.42)",sizeW:23,sizeH:28,offsetX:-54,offsetY:-2},{color:"rgba(200, 80, 240,, 0.50)",sizeW:24,sizeH:24,offsetX:51,offsetY:-1},{color:"rgba(250, 60, 150,, 0.45)",sizeW:30,sizeH:20,offsetX:21,offsetY:0},{color:"rgba(230, 120, 220,, 0.40)",sizeW:25,sizeH:18,offsetX:-21,offsetY:-2},{color:"rgba(245, 85, 165,, 0.45)",sizeW:21,sizeH:24,offsetX:66,offsetY:0},{color:"rgba(210, 70, 230,, 0.52)",sizeW:18,sizeH:26,offsetX:-66,offsetY:-1}],ice:[{color:"rgba(90, 200, 240,, 0.48)",sizeW:33,sizeH:30,offsetX:0,offsetY:0},{color:"rgba(60, 175, 230,, 0.42)",sizeW:24,sizeH:26,offsetX:39,offsetY:-3},{color:"rgba(130, 220, 250,, 0.48)",sizeW:27,sizeH:24,offsetX:-36,offsetY:0},{color:"rgba(70, 190, 215,, 0.42)",sizeW:23,sizeH:28,offsetX:-54,offsetY:-2},{color:"rgba(110, 210, 255,, 0.50)",sizeW:24,sizeH:24,offsetX:51,offsetY:-1},{color:"rgba(50, 165, 220,, 0.45)",sizeW:30,sizeH:20,offsetX:21,offsetY:0},{color:"rgba(150, 230, 250,, 0.40)",sizeW:25,sizeH:18,offsetX:-21,offsetY:-2},{color:"rgba(85, 195, 235,, 0.45)",sizeW:21,sizeH:24,offsetX:66,offsetY:0},{color:"rgba(65, 180, 245,, 0.52)",sizeW:18,sizeH:26,offsetX:-66,offsetY:-1}],gold:[{color:"rgba(240, 190, 60,, 0.48)",sizeW:33,sizeH:30,offsetX:0,offsetY:0},{color:"rgba(255, 210, 90,, 0.42)",sizeW:24,sizeH:26,offsetX:39,offsetY:-3},{color:"rgba(225, 165, 40,, 0.48)",sizeW:27,sizeH:24,offsetX:-36,offsetY:0},{color:"rgba(250, 200, 70,, 0.42)",sizeW:23,sizeH:28,offsetX:-54,offsetY:-2},{color:"rgba(255, 225, 120,, 0.50)",sizeW:24,sizeH:24,offsetX:51,offsetY:-1},{color:"rgba(230, 175, 50,, 0.45)",sizeW:30,sizeH:20,offsetX:21,offsetY:0},{color:"rgba(245, 205, 85,, 0.40)",sizeW:25,sizeH:18,offsetX:-21,offsetY:-2},{color:"rgba(215, 155, 35,, 0.45)",sizeW:21,sizeH:24,offsetX:66,offsetY:0},{color:"rgba(255, 215, 100,, 0.52)",sizeW:18,sizeH:26,offsetX:-66,offsetY:-1}]},c={colorful:{dark:{spikes:[{color1:"rgb(100, 70, 255)",color2:"rgba(100, 70, 255, 1)"},{color1:"rgba(255, 170, 40, 0.59)",color2:"rgba(255, 170, 40, 0.29)"},{color1:"rgb(50, 200, 100)",color2:"rgba(50, 200, 100, 1)"},{color1:"rgba(200, 50, 240, 0.91)",color2:"rgba(200, 50, 240, 0.45)"},{color1:"rgb(40, 140, 255)",color2:"rgba(40, 140, 255, 1)"}]},light:{spikes:[{color1:"rgb(80, 50, 200)",color2:"rgba(80, 50, 200, 0.8)"},{color1:"rgba(210, 130, 0, 0.7)",color2:"rgba(210, 130, 0, 0.46)"},{color1:"rgb(30, 160, 70)",color2:"rgba(30, 160, 70, 0.82)"},{color1:"rgb(160, 30, 190)",color2:"rgba(160, 30, 190, 0.7)"},{color1:"rgb(30, 100, 200)",color2:"rgba(30, 100, 200, 0.78)"}]}},mono:{dark:{spikes:[{color1:"rgb(200, 200, 200)",color2:"rgba(200, 200, 200, 1)"},{color1:"rgba(180, 180, 180, 0.59)",color2:"rgba(180, 180, 180, 0.29)"},{color1:"rgb(190, 190, 190)",color2:"rgba(190, 190, 190, 1)"},{color1:"rgba(170, 170, 170, 0.91)",color2:"rgba(170, 170, 170, 0.45)"},{color1:"rgb(185, 185, 185)",color2:"rgba(185, 185, 185, 1)"}]},light:{spikes:[{color1:"rgb(80, 80, 80)",color2:"rgba(80, 80, 80, 0.8)"},{color1:"rgba(100, 100, 100, 0.7)",color2:"rgba(100, 100, 100, 0.46)"},{color1:"rgb(70, 70, 70)",color2:"rgba(70, 70, 70, 0.82)"},{color1:"rgb(90, 90, 90)",color2:"rgba(90, 90, 90, 0.7)"},{color1:"rgb(85, 85, 85)",color2:"rgba(85, 85, 85, 0.78)"}]}},ocean:{dark:{spikes:[{color1:"rgb(100, 80, 255)",color2:"rgb(100, 80, 255)"},{color1:"rgba(80, 130, 220, 0.59)",color2:"rgba(80, 130, 220, 0.29)"},{color1:"rgb(60, 100, 255)",color2:"rgb(60, 100, 255)"},{color1:"rgba(90, 120, 200, 0.91)",color2:"rgba(90, 120, 200, 0.45)"},{color1:"rgb(120, 90, 255)",color2:"rgb(120, 90, 255)"}]},light:{spikes:[{color1:"rgb(50, 40, 180)",color2:"rgba(50, 40, 180, 0.8)"},{color1:"rgba(40, 80, 200, 0.7)",color2:"rgba(40, 80, 200, 0.46)"},{color1:"rgb(30, 50, 190)",color2:"rgba(30, 50, 190, 0.82)"},{color1:"rgb(60, 90, 180)",color2:"rgba(60, 90, 180, 0.7)"},{color1:"rgb(70, 60, 200)",color2:"rgba(70, 60, 200, 0.78)"}]}},sunset:{dark:{spikes:[{color1:"rgb(255, 100, 80)",color2:"rgb(255, 100, 80)"},{color1:"rgba(255, 150, 80, 0.59)",color2:"rgba(255, 150, 80, 0.29)"},{color1:"rgb(255, 80, 60)",color2:"rgb(255, 80, 60)"},{color1:"rgba(255, 120, 50, 0.91)",color2:"rgba(255, 120, 50, 0.45)"},{color1:"rgb(255, 140, 70)",color2:"rgb(255, 140, 70)"}]},light:{spikes:[{color1:"rgb(200, 60, 30)",color2:"rgba(200, 60, 30, 0.8)"},{color1:"rgba(220, 100, 20, 0.7)",color2:"rgba(220, 100, 20, 0.46)"},{color1:"rgb(180, 40, 20)",color2:"rgba(180, 40, 20, 0.82)"},{color1:"rgb(210, 80, 10)",color2:"rgba(210, 80, 10, 0.7)"},{color1:"rgb(190, 70, 30)",color2:"rgba(190, 70, 30, 0.78)"}]}},forest:{dark:{spikes:[{color1:"rgb(46, 160, 90)",color2:"rgb(30, 190, 120)"},{color1:"rgba(70, 180, 70,, 0.59)",color2:"rgba(20, 150, 130,, 0.29)"},{color1:"rgb(90, 200, 80)",color2:"rgb(40, 170, 110)"},{color1:"rgba(120, 210, 70,, 0.91)",color2:"rgba(35, 145, 100,, 0.45)"},{color1:"rgb(60, 195, 140)",color2:"rgb(46, 160, 90)"}]},light:{spikes:[{color1:"rgb(33, 115, 65)",color2:"rgba(22, 137, 86,, 0.8)"},{color1:"rgba(50, 130, 50,, 0.7)",color2:"rgba(14, 108, 94,, 0.46)"},{color1:"rgb(65, 144, 58)",color2:"rgba(29, 122, 79,, 0.82)"},{color1:"rgb(86, 151, 50)",color2:"rgba(25, 104, 72,, 0.7)"},{color1:"rgb(43, 140, 101)",color2:"rgba(33, 115, 65,, 0.78)"}]}},candy:{dark:{spikes:[{color1:"rgb(240, 70, 170)",color2:"rgb(255, 90, 140)"},{color1:"rgba(215, 60, 200,, 0.59)",color2:"rgba(255, 110, 180,, 0.29)"},{color1:"rgb(200, 80, 240)",color2:"rgb(250, 60, 150)"},{color1:"rgba(230, 120, 220,, 0.91)",color2:"rgba(245, 85, 165,, 0.45)"},{color1:"rgb(210, 70, 230)",color2:"rgb(240, 70, 170)"}]},light:{spikes:[{color1:"rgb(173, 50, 122)",color2:"rgba(184, 65, 101,, 0.8)"},{color1:"rgba(155, 43, 144,, 0.7)",color2:"rgba(184, 79, 130,, 0.46)"},{color1:"rgb(144, 58, 173)",color2:"rgba(180, 43, 108,, 0.82)"},{color1:"rgb(166, 86, 158)",color2:"rgba(176, 61, 119,, 0.7)"},{color1:"rgb(151, 50, 166)",color2:"rgba(173, 50, 122,, 0.78)"}]}},ice:{dark:{spikes:[{color1:"rgb(90, 200, 240)",color2:"rgb(60, 175, 230)"},{color1:"rgba(130, 220, 250,, 0.59)",color2:"rgba(70, 190, 215,, 0.29)"},{color1:"rgb(110, 210, 255)",color2:"rgb(50, 165, 220)"},{color1:"rgba(150, 230, 250,, 0.91)",color2:"rgba(85, 195, 235,, 0.45)"},{color1:"rgb(65, 180, 245)",color2:"rgb(90, 200, 240)"}]},light:{spikes:[{color1:"rgb(65, 144, 173)",color2:"rgba(43, 126, 166,, 0.8)"},{color1:"rgba(94, 158, 180,, 0.7)",color2:"rgba(50, 137, 155,, 0.46)"},{color1:"rgb(79, 151, 184)",color2:"rgba(36, 119, 158,, 0.82)"},{color1:"rgb(108, 166, 180)",color2:"rgba(61, 140, 169,, 0.7)"},{color1:"rgb(47, 130, 176)",color2:"rgba(65, 144, 173,, 0.78)"}]}},gold:{dark:{spikes:[{color1:"rgb(240, 190, 60)",color2:"rgb(255, 210, 90)"},{color1:"rgba(225, 165, 40,, 0.59)",color2:"rgba(250, 200, 70,, 0.29)"},{color1:"rgb(255, 225, 120)",color2:"rgb(230, 175, 50)"},{color1:"rgba(245, 205, 85,, 0.91)",color2:"rgba(215, 155, 35,, 0.45)"},{color1:"rgb(255, 215, 100)",color2:"rgb(240, 190, 60)"}]},light:{spikes:[{color1:"rgb(173, 137, 43)",color2:"rgba(184, 151, 65,, 0.8)"},{color1:"rgba(162, 119, 29,, 0.7)",color2:"rgba(180, 144, 50,, 0.46)"},{color1:"rgb(184, 162, 86)",color2:"rgba(166, 126, 36,, 0.82)"},{color1:"rgb(176, 148, 61)",color2:"rgba(155, 112, 25,, 0.7)"},{color1:"rgb(184, 155, 72)",color2:"rgba(173, 137, 43,, 0.78)"}]}}};function f(e,r){let o=e.match(/^rgba\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*[\d.]+\s*\)$/);if(o)return`rgba(${o[1]}, ${o[2]}, ${o[3]}, ${r})`;let a=e.match(/^rgb\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)$/);return a?`rgba(${a[1]}, ${a[2]}, ${a[3]}, ${r})`:e}function g(e,r){let o=e.match(/^rgba\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)$/);if(o)return`rgba(${o[1]}, ${o[2]}, ${o[3]}, ${(parseFloat(o[4])*r).toFixed(2)})`;let a=e.match(/^rgb\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)\s*\)$/);return a?`rgba(${a[1]}, ${a[2]}, ${a[3]}, ${r.toFixed(2)})`:e}let d=[{region:1,quad:"tl"},{region:2,quad:"tl"},{region:3,quad:"bl"},{region:1,quad:"bl"},{region:2,quad:"br"},{region:3,quad:"br"},{region:1,quad:"tr"},{region:2,quad:"tr"},{region:3,quad:"tr"}],x=[[65,35],[55,30],[35,65],[15,30],[173,28],[80,22],[69,28],[22,38],[47,44]],m=[{ci:0,region:1,quad:"tl",w:84,h:48},{ci:1,region:2,quad:"tl",w:72,h:42},{ci:2,region:3,quad:"bl",w:48,h:84},{ci:4,region:2,quad:"br",w:216,h:38},{ci:5,region:3,quad:"br",w:102,h:31},{ci:6,region:1,quad:"tr",w:89,h:38},{ci:8,region:3,quad:"tr",w:62,h:58}],$=[{ci:0,region:1,quad:"tl",w:80,h:19,x:"27%",y:"0%"},{ci:6,region:2,quad:"tr",w:74,h:11,x:"73%",y:"-1%"},{ci:7,region:3,quad:"tr",w:15,h:44,x:"100%",y:"33%"},{ci:8,region:1,quad:"br",w:19,h:38,x:"101%",y:"72%"},{ci:4,region:2,quad:"br",w:84,h:13,x:"67%",y:"100%"},{ci:1,region:3,quad:"bl",w:60,h:21,x:"24%",y:"101%"},{ci:2,region:1,quad:"bl",w:17,h:40,x:"0%",y:"60%"},{ci:3,region:2,quad:"tl",w:13,h:32,x:"-1%",y:"28%"}],z=[{ci:0,region:1,quad:"tl",w:110,h:30,x:"27%",y:"3%"},{ci:6,region:2,quad:"tr",w:100,h:20,x:"73%",y:"1%"},{ci:7,region:3,quad:"tr",w:26,h:62,x:"100%",y:"33%"},{ci:8,region:1,quad:"br",w:30,h:56,x:"101%",y:"72%"},{ci:4,region:2,quad:"br",w:120,h:22,x:"67%",y:"99%"},{ci:1,region:3,quad:"bl",w:88,h:32,x:"24%",y:"99%"},{ci:2,region:1,quad:"bl",w:28,h:58,x:"0%",y:"60%"}];function u(e,r,o,a,s,t,i,l){let b,p;return`radial-gradient(ellipse calc(${r}px * var(--bw${a}-${l}) * var(--pulse-glow-sx, 1) * var(--pulse-glow-boost, 1)) calc(${o}px * var(--bh${a}-${l}) * var(--bgh-${l}) * var(--pulse-glow-sy, 1) * var(--pulse-glow-boost, 1)) at calc(${t} + var(--bx${a}-${l})) calc(${i} + var(--by${a}-${l})), ${p=(b=e.match(/^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/))?`${b[1]}, ${b[2]}, ${b[3]}`:"255, 255, 255",`rgba(${p}, var(--bop-${s}-${l}))`}, transparent)`}function h(e,r,o){let a=l[r].border;return e.map(e=>{let r=a[e.ci],[s,t]=r.pos.split(" ");return u(r.color,e.w,e.h,e.region,e.quad,e.x??s,e.y??t,o)}).join(",\n    ")}function v(e,r,o){let a=l[r].border,s=+o.toFixed(3);return e.map(e=>{let r=a[e.ci],[o,t]=r.pos.split(" "),i=e.x??o,l=e.y??t,b=r.color.match(/^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/),p=b?`${b[1]}, ${b[2]}, ${b[3]}`:"255, 255, 255";return`radial-gradient(ellipse calc(${e.w}px * var(--pulse-glow-sx, 1) * var(--pulse-glow-boost, 1)) calc(${e.h}px * var(--pulse-glow-sy, 1) * var(--pulse-glow-boost, 1)) at ${i} ${l}, rgba(${p}, ${s}), transparent)`}).join(",\n    ")}function y(e){return`
[data-beam="${e}"][data-paused],
[data-beam="${e}"][data-paused]::after,
[data-beam="${e}"][data-paused]::before,
[data-beam="${e}"][data-paused] [data-beam-bloom] {
  animation-play-state: paused !important;
}`}function k(e){let r=["bw1","bh1","bw2","bh2","bw3","bh3","bgh","bop-tl","bop-tr","bop-bl","bop-br"].map(r=>`@property --${r}-${e} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}`).join("\n\n"),o=["bx1","by1","bx2","by2","bx3","by3"].map(r=>`@property --${r}-${e} {
  syntax: "<length>";
  initial-value: 0px;
  inherits: true;
}`).join("\n\n");return`${r}

${o}

@property --beam-opacity-${e} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

@property --beam-hue-${e} {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: true;
}`}function W(e,r,o){let a="dark"===r,s=o/2.3;return"pulse-inner"===e?{sp:.28,dr:a?33:40,op:a?.48:.45,gh:a?.34:.22,bs:(a?1.9:2.6)*s,ss:(a?2.6:4.6)*s,ghs:(a?2.4:5.5)*s,huePeriod:16}:{sp:a?.28:.36,dr:a?14:19,op:.46*!!a,gh:a?.16:.58,bs:(a?2.3:3.7)*s,ss:(a?6.4:4.6)*s,ghs:(a?2.4:3.8)*s,huePeriod:14}}function X(e,r,o){return`  animation: ${r}-${e} ${o}s ease forwards;`}function Y(e,r=1){return Math.max(.5,Math.round(e*r*100)/100)}let H=new Set,w=null,j=0,F=1e3/30-2,N=2*Math.PI;function O(e){return(1-Math.cos(N*e))/2}function q(e){if(w=requestAnimationFrame(q),e-j<F)return;j=e;let r=e/1e3;H.forEach(({el:e,config:o})=>{for(let a of o.oscillators){let o=(r-a.delay)/a.period,s=a.a+(a.b-a.a)*O(o);e.style.setProperty(a.prop,"px"===a.unit?`${s.toFixed(2)}px`:s.toFixed(4))}if(o.hue){let{prop:a,range:s,period:t,continuous:i}=o.hue,l=i?r/t%1*s:-s+2*s*O(r/t);e.style.setProperty(a,`${l.toFixed(2)}deg`)}})}let M=(0,o.forwardRef)(function({children:e,size:a="md",colorVariant:s="colorful",theme:F="dark",staticColors:N=!1,duration:O,active:M=!0,borderRadius:S,brightness:C,saturation:R,hueRange:E=30,glowSize:L=1,strength:B=1,className:P,style:T,css:A,onActivate:I,onDeactivate:D,onAnimationEnd:G,...K},U){let J=(0,o.useId)().replace(/:/g,"-"),Q=function(){let[e,r]=(0,o.useState)(()=>window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");return(0,o.useEffect)(()=>{let e=window.matchMedia("(prefers-color-scheme: dark)"),o=e=>{r(e.matches?"dark":"light")};return e.addEventListener("change",o),()=>e.removeEventListener("change",o)},[]),e}(),V=(0,o.useRef)(null),[Z,_]=(0,o.useState)(M),[ee,er]=(0,o.useState)(!1),[eo,ea]=(0,o.useState)(!0),[es,et]=(0,o.useState)(null),[ei,el]=(0,o.useState)({x:1,y:1});(0,o.useEffect)(()=>{if(null!=S)return;let e=V.current;if(!e)return;let r=()=>{let r=e.firstElementChild;if(!r)return;let o=parseFloat(getComputedStyle(r).borderTopLeftRadius);!isNaN(o)&&o>0&&et(o)};r();let o=new MutationObserver(r);return o.observe(e,{childList:!0,subtree:!1}),()=>o.disconnect()},[S,e]),(0,o.useEffect)(()=>{!M||Z||ee?M||!Z||ee||er(!0):_(!0)},[M,Z,ee]),(0,o.useEffect)(()=>{let e=V.current;if(!e||"u"<typeof IntersectionObserver)return;let r=new IntersectionObserver(e=>{for(let r of e)ea(r.isIntersecting)},{rootMargin:"256px"});return r.observe(e),()=>r.disconnect()},[]),(0,o.useEffect)(()=>{if("pulse-outside"!==a)return void el({x:1,y:1});let e=V.current;if(!e)return;let r=e=>Math.max(.35,Math.min(4,e)),o=()=>{let o=e.firstElementChild;if(!o)return;let a=o.getBoundingClientRect();if(!a.width||!a.height)return;let s=+r(a.width/350).toFixed(3),t=+r(a.height/140).toFixed(3);el(e=>e.x===s&&e.y===t?e:{x:s,y:t})};if(o(),"u"<typeof ResizeObserver)return;let s=e.firstElementChild;if(!s)return;let t=new ResizeObserver(o);return t.observe(s),()=>t.disconnect()},[a,e]);let eb=(0,o.useCallback)(e=>{let r=e.animationName;r.includes("fade-out")?(_(!1),er(!1),D?.()):r.includes("fade-in")&&I?.(),G?.(e)},[I,D,G]),ep="auto"===F?Q:F,en=i[a][ep],ec=t[a],ef="pulse-inner"===a||"pulse-outside"===a,eg=S??es??ec.borderRadius,ed=O??("line"===a?3.1:ef?2.3:1.96),ex=R??en.saturation,em=C??en.brightness??1.3,e$="line"===a?Math.min(E,13):E,ez="mono"===s||N,eu=(0,o.useMemo)(()=>(function(e){let{size:r}=e;return"line"===r?function(e){let{id:r,borderRadius:o,borderWidth:a,duration:s,strokeOpacity:t,innerOpacity:i,bloomOpacity:b,innerShadow:d,colorVariant:x,staticColors:m,brightness:$,saturation:z,hueRange:u,theme:h,glowSize:v=1}=e,k=Math.max(0,o-a),W="dark"===h,X=m?"":`animation: beam-hue-shift-${r} 12s ease-in-out infinite;`,H=m?"":`animation: beam-hue-shift-bloom-${r} 8s ease-in-out infinite;`,w=m?"":`
@keyframes beam-hue-shift-${r} {
  0% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${u}deg)) brightness(${$.toFixed(2)}) saturate(${z.toFixed(2)}); }
  50% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) + ${u}deg)) brightness(${$.toFixed(2)}) saturate(${z.toFixed(2)}); }
  100% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${u}deg)) brightness(${$.toFixed(2)}) saturate(${z.toFixed(2)}); }
}

@keyframes beam-hue-shift-bloom-${r} {
  0% { filter: blur(${Y(8,v)}px) hue-rotate(calc(var(--beam-hue-base, 0deg) - ${u+10}deg)) brightness(${$.toFixed(2)}) saturate(${z.toFixed(2)}); }
  50% { filter: blur(${Y(8,v)}px) hue-rotate(calc(var(--beam-hue-base, 0deg) + ${u+10}deg)) brightness(${$.toFixed(2)}) saturate(${z.toFixed(2)}); }
  100% { filter: blur(${Y(8,v)}px) hue-rotate(calc(var(--beam-hue-base, 0deg) - ${u+10}deg)) brightness(${$.toFixed(2)}) saturate(${z.toFixed(2)}); }
}`,j=W?`radial-gradient(
        ellipse calc(24px * var(--beam-w-${r})) calc(28px * var(--beam-h-${r})) at calc(var(--beam-x-${r}) * 100%) calc(100% + 2px),
        rgba(255, 255, 255, 0.38) 0%,
        rgba(255, 255, 255, 0.12) 30%,
        transparent 65%
      )`:`radial-gradient(
        ellipse calc(35px * var(--beam-w-${r})) calc(28px * var(--beam-h-${r})) at calc(var(--beam-x-${r}) * 100%) calc(100% + 2px),
        rgba(0, 0, 0, 0.6) 0%,
        rgba(0, 0, 0, 0.25) 35%,
        transparent 70%
      )`,F=p[x][W?"dark":"light"].map(e=>{let o=0===e.offsetX?"":e.offsetX>0?` + ${e.offsetX}px`:` - ${Math.abs(e.offsetX)}px`,a=0===e.offsetY?"":e.offsetY>0?` + ${e.offsetY}px`:` - ${Math.abs(e.offsetY)}px`;return`radial-gradient(ellipse calc(${e.sizeW}px * var(--beam-w-${r})) calc(${e.sizeH}px * var(--beam-h-${r})) at calc(var(--beam-x-${r}) * 100%${o}) calc(100%${a}), ${e.color}, transparent)`}).join(",\n       "),N=n[x].map(e=>{let o=0===e.offsetX?"":e.offsetX>0?` + ${e.offsetX}px`:` - ${Math.abs(e.offsetX)}px`,a=0===e.offsetY?"":` - ${Math.abs(e.offsetY)}px`;return`radial-gradient(ellipse calc(${e.sizeW}px * var(--beam-w-${r})) calc(${e.sizeH}px * var(--beam-h-${r})) at calc(var(--beam-x-${r}) * 100%${o}) calc(100%${a}), ${e.color}, transparent)`}).join(",\n    "),O=function(e,r,o){let a,s=(a=l[e],r?a.spike:a.spikeLt),t=c[e][r?"dark":"light"],i="mono"===e,b=i?.14:1,p=i?g(s.primary,.14):s.primary,n=i?g(s.primary,.09):s.primary,d=i?g(s.secondary,.12):s.secondary,x=i?f(s.secondary,.06):f(s.secondary,.49),m=t.spikes.map(e=>i?{color1:g(e.color1,b),color2:g(e.color2,.7*b)}:e),$=i?"12px":"0.8px",z=i?"14px":"2px",u=i?"12px":"1.2px",h=i?"42px":"92px",v=i?"38px":"72px",y=i?"40px":"85px",k=i?"32px":"60px";if(r)return`radial-gradient(ellipse calc(${$} * var(--beam-spike-${o}) * var(--beam-spike-mul, 1)) calc(${h} * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 8% calc(100% - 2px), ${p}, ${n} 30%, transparent 88%),
       radial-gradient(ellipse calc(10px * var(--beam-spike2-${o}) * var(--beam-spike-mul, 1)) calc(35px * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 22% calc(100% - 4px), ${d}, ${x} 50%, transparent 95%),
       radial-gradient(ellipse calc(${z} * (2 - var(--beam-spike-${o})) * var(--beam-spike-mul, 1)) calc(${v} * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 36% calc(100% - 3px), ${m[0].color1}, ${m[0].color2} 40%, transparent 90%),
       radial-gradient(ellipse calc(14px * var(--beam-spike2-${o}) * var(--beam-spike-mul, 1)) calc(28px * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 50% calc(100% - 2px), ${m[1].color1}, ${m[1].color2} 55%, transparent 96%),
       radial-gradient(ellipse calc(${u} * (2 - var(--beam-spike2-${o})) * var(--beam-spike-mul, 1)) calc(${y} * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 64% calc(100% - 4px), ${m[2].color1}, ${m[2].color2} 35%, transparent 89%),
       radial-gradient(ellipse calc(7px * var(--beam-spike-${o}) * var(--beam-spike-mul, 1)) calc(45px * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 78% calc(100% - 2px), ${m[3].color1}, ${m[3].color2} 48%, transparent 94%),
       radial-gradient(ellipse calc(${i?"10px":"0.6px"} * (2 - var(--beam-spike-${o})) * var(--beam-spike-mul, 1)) calc(${k} * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 92% calc(100% - 3px), ${m[4].color1}, ${m[4].color2} 42%, transparent 91%),
       radial-gradient(ellipse calc(21px * var(--beam-spike-${o})) calc(15px * var(--beam-spike2-${o})) at calc(var(--beam-x-${o}) * 100%) calc(100% + 1px), ${i?"rgba(255, 255, 255, 0.5)":"rgba(255, 255, 255, 1)"} 0%, ${i?"rgba(255, 255, 255, 0.45)":"rgba(255, 255, 255, 0.9)"} 20%, ${i?"rgba(255, 255, 255, 0.25)":"rgba(255, 255, 255, 0.5)"} 50%, transparent 100%),
       radial-gradient(ellipse calc(42px * var(--beam-w-${o})) calc(40px * var(--beam-h-${o})) at calc(var(--beam-x-${o}) * 100%) 100%, ${i?"rgba(255, 255, 255, 0.15)":"rgba(255, 255, 255, 0.3)"} 0%, ${i?"rgba(255, 255, 255, 0.06)":"rgba(255, 255, 255, 0.12)"} 25%, ${i?"rgba(255, 255, 255, 0.015)":"rgba(255, 255, 255, 0.03)"} 55%, transparent 80%)`;{let e=i?g(s.primary,.11):f(s.primary,.85),r=i?g(s.secondary,.09):f(s.secondary,.7);return`radial-gradient(ellipse calc(${$} * var(--beam-spike-${o}) * var(--beam-spike-mul, 1)) calc(${h} * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 8% calc(100% - 2px), ${p}, ${e} 30%, transparent 88%),
       radial-gradient(ellipse calc(10px * var(--beam-spike2-${o}) * var(--beam-spike-mul, 1)) calc(35px * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 22% calc(100% - 4px), ${d}, ${r} 50%, transparent 95%),
       radial-gradient(ellipse calc(${z} * (2 - var(--beam-spike-${o})) * var(--beam-spike-mul, 1)) calc(${v} * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 36% calc(100% - 3px), ${m[0].color1}, ${m[0].color2} 40%, transparent 90%),
       radial-gradient(ellipse calc(14px * var(--beam-spike2-${o}) * var(--beam-spike-mul, 1)) calc(28px * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 50% calc(100% - 2px), ${m[1].color1}, ${m[1].color2} 55%, transparent 96%),
       radial-gradient(ellipse calc(${u} * (2 - var(--beam-spike2-${o})) * var(--beam-spike-mul, 1)) calc(${y} * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 64% calc(100% - 4px), ${m[2].color1}, ${m[2].color2} 35%, transparent 89%),
       radial-gradient(ellipse calc(7px * var(--beam-spike-${o}) * var(--beam-spike-mul, 1)) calc(45px * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 78% calc(100% - 2px), ${m[3].color1}, ${m[3].color2} 48%, transparent 94%),
       radial-gradient(ellipse calc(${i?"12px":"1px"} * (2 - var(--beam-spike-${o})) * var(--beam-spike-mul, 1)) calc(${k} * var(--beam-h-${o}) * var(--beam-spike-mul, 1)) at 92% calc(100% - 3px), ${m[4].color1}, ${m[4].color2} 42%, transparent 91%),
       radial-gradient(ellipse calc(50px * var(--beam-w-${o})) calc(32px * var(--beam-h-${o})) at calc(var(--beam-x-${o}) * 100%) calc(100%), rgba(0, 0, 0, 0.5) 0%, rgba(0, 0, 0, 0.18) 30%, rgba(0, 0, 0, 0.03) 60%, transparent 85%)`}}(x,W,r),q="mono"===x?"filter: blur(6px);":"";return`
@property --beam-x-${r} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

@property --beam-w-${r} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}

@property --beam-h-${r} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}

@property --beam-spike-${r} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}

@property --beam-spike2-${r} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}

@property --beam-edge-${r} {
  syntax: "<number>";
  initial-value: 1;
  inherits: true;
}

@property --beam-opacity-${r} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

[data-beam="${r}"] {
  position: relative;
  border-radius: ${o}px;
  overflow: hidden;
}

[data-beam="${r}"][data-active] {
  animation:
    beam-travel-${r} ${s}s linear infinite,
    beam-edge-fade-${r} ${s}s linear infinite,
    beam-breathe-${r} ${(1.3*s).toFixed(1)}s ease-in-out infinite,
    beam-spike-${r} ${(1.33*s).toFixed(1)}s ease-in-out infinite,
    beam-spike2-${r} ${(1.7*s).toFixed(1)}s ease-in-out infinite,
    beam-fade-in-${r} 0.6s ease forwards;
}

[data-beam="${r}"][data-fading] {
  animation:
    beam-travel-${r} ${s}s linear infinite,
    beam-edge-fade-${r} ${s}s linear infinite,
    beam-breathe-${r} ${(1.3*s).toFixed(1)}s ease-in-out infinite,
    beam-spike-${r} ${(1.33*s).toFixed(1)}s ease-in-out infinite,
    beam-spike2-${r} ${(1.7*s).toFixed(1)}s ease-in-out infinite,
    beam-fade-out-${r} 0.5s ease forwards;
}

[data-beam="${r}"][data-active]::after,
[data-beam="${r}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${k}px;
  padding: ${a}px;
  clip-path: inset(0 round ${o}px);
  background: ${j}, ${F};
  -webkit-mask:
    radial-gradient(
      ellipse calc(78px * var(--beam-w-${r})) calc(60px * var(--beam-h-${r})) at calc(var(--beam-x-${r}) * 100%) 100%,
      white 0%, rgba(255, 255, 255, 0.5) 45%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: source-in, xor;
  mask:
    radial-gradient(
      ellipse calc(78px * var(--beam-w-${r})) calc(60px * var(--beam-h-${r})) at calc(var(--beam-x-${r}) * 100%) 100%,
      white 0%, rgba(255, 255, 255, 0.5) 45%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask-composite: intersect, exclude;
  pointer-events: none;
  z-index: 2;
  opacity: calc(var(--beam-opacity-${r}) * var(--beam-edge-${r}) * ${t.toFixed(2)} * var(--beam-stroke-opacity, 1) * var(--beam-strength, 1));
  ${X}
}

[data-beam="${r}"][data-active]::before,
[data-beam="${r}"][data-fading]::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${o}px;
  background: ${N};
  box-shadow: inset 0 0 9px 1px ${d};
  -webkit-mask-image:
    radial-gradient(
      ellipse calc(78px * var(--beam-w-${r})) calc(60px * var(--beam-h-${r})) at calc(var(--beam-x-${r}) * 100%) 100%,
      white 0%, rgba(255, 255, 255, 0.5) 45%, transparent 100%
    ),
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  -webkit-mask-composite: source-in, source-over;
  mask-image:
    radial-gradient(
      ellipse calc(78px * var(--beam-w-${r})) calc(60px * var(--beam-h-${r})) at calc(var(--beam-x-${r}) * 100%) 100%,
      white 0%, rgba(255, 255, 255, 0.5) 45%, transparent 100%
    ),
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  mask-composite: intersect, add;
  pointer-events: none;
  z-index: 1;
  opacity: calc(var(--beam-opacity-${r}) * var(--beam-edge-${r}) * ${i.toFixed(2)} * var(--beam-inner-opacity, 1) * var(--beam-strength, 1));
  clip-path: inset(0 round ${o}px);
  ${X}
}

[data-beam="${r}"] [data-beam-bloom] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: ${k}px;
  clip-path: inset(0 round ${o}px);
  padding: 0;
  -webkit-mask: radial-gradient(
    ellipse calc(84px * var(--beam-w-${r})) calc(110px * var(--beam-h-${r})) at calc(var(--beam-x-${r}) * 100%) 100%,
    white 0%, rgba(255, 255, 255, 0.5) 35%, transparent 100%
  );
  -webkit-mask-composite: source-over;
  mask: radial-gradient(
    ellipse calc(84px * var(--beam-w-${r})) calc(110px * var(--beam-h-${r})) at calc(var(--beam-x-${r}) * 100%) 100%,
    white 0%, rgba(255, 255, 255, 0.5) 35%, transparent 100%
  );
  mask-composite: add;
  background: ${O};
  ${q}
  pointer-events: none;
  z-index: 3;
  opacity: 0;
}

[data-beam="${r}"][data-active] [data-beam-bloom],
[data-beam="${r}"][data-fading] [data-beam-bloom] {
  display: block;
  opacity: calc(var(--beam-opacity-${r}) * var(--beam-edge-${r}) * ${b.toFixed(2)} * var(--beam-bloom-opacity, 1) * var(--beam-strength, 1));
  ${H}
}

@keyframes beam-travel-${r} {
  0%   { --beam-x-${r}: 0.06;  --beam-w-${r}: 0.5; }
  10%  { --beam-x-${r}: 0.15;  --beam-w-${r}: 0.8; }
  20%  { --beam-x-${r}: 0.25;  --beam-w-${r}: 1.1; }
  30%  { --beam-x-${r}: 0.35;  --beam-w-${r}: 1.3; }
  40%  { --beam-x-${r}: 0.44;  --beam-w-${r}: 1.45; }
  50%  { --beam-x-${r}: 0.5;   --beam-w-${r}: 1.5; }
  60%  { --beam-x-${r}: 0.56;  --beam-w-${r}: 1.45; }
  70%  { --beam-x-${r}: 0.65;  --beam-w-${r}: 1.3; }
  80%  { --beam-x-${r}: 0.75;  --beam-w-${r}: 1.1; }
  90%  { --beam-x-${r}: 0.85;  --beam-w-${r}: 0.8; }
  100% { --beam-x-${r}: 0.94;  --beam-w-${r}: 0.5; }
}

@keyframes beam-edge-fade-${r} {
  0%    { --beam-edge-${r}: 0; }
  12.5% { --beam-edge-${r}: 0; }
  32.5% { --beam-edge-${r}: 1; }
  67.5% { --beam-edge-${r}: 1; }
  87.5% { --beam-edge-${r}: 0; }
  100%  { --beam-edge-${r}: 0; }
}

@keyframes beam-breathe-${r} {
  0%, 100% { --beam-h-${r}: 0.8; }
  25%      { --beam-h-${r}: 1.25; }
  55%      { --beam-h-${r}: 0.85; }
  80%      { --beam-h-${r}: 1.3; }
}

@keyframes beam-spike-${r} {
  0%   { --beam-spike-${r}: 0.8; }
  25%  { --beam-spike-${r}: 1.3; }
  50%  { --beam-spike-${r}: 0.9; }
  75%  { --beam-spike-${r}: 1.4; }
  100% { --beam-spike-${r}: 0.8; }
}

@keyframes beam-spike2-${r} {
  0%   { --beam-spike2-${r}: 1.2; }
  25%  { --beam-spike2-${r}: 0.7; }
  50%  { --beam-spike2-${r}: 1.4; }
  75%  { --beam-spike2-${r}: 0.8; }
  100% { --beam-spike2-${r}: 1.2; }
}

@keyframes beam-fade-in-${r} {
  to { --beam-opacity-${r}: 1; }
}

@keyframes beam-fade-out-${r} {
  from { --beam-opacity-${r}: 1; }
  to { --beam-opacity-${r}: 0; }
}
${w}
${y(r)}
`}(e):"sm"===r?function(e){let{id:r,borderRadius:o,borderWidth:a,duration:s,strokeOpacity:t,innerOpacity:i,bloomOpacity:l,innerShadow:p,colorVariant:n,staticColors:c,brightness:f,saturation:g,hueRange:d,theme:x,glowSize:m=1}=e,$=Math.max(0,o-a),z="mono"===n?.5:1,u=c?"":`animation: beam-hue-shift-${r} 12s ease-in-out infinite;`,h=c?"":`
@keyframes beam-hue-shift-${r} {
  0% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${d}deg)) brightness(${f.toFixed(2)}) saturate(${g.toFixed(2)}); }
  50% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) + ${d}deg)) brightness(${f.toFixed(2)}) saturate(${g.toFixed(2)}); }
  100% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${d}deg)) brightness(${f.toFixed(2)}) saturate(${g.toFixed(2)}); }
}`,v="dark"===x,k=v?`conic-gradient(
        from var(--beam-angle-${r}),
        transparent 0%, transparent 54%,
        rgba(255, 255, 255, 0.1) 57%,
        rgba(255, 255, 255, 0.3) 60%,
        rgba(255, 255, 255, 0.6) 63%,
        rgba(255, 255, 255, 0.75) 66%,
        rgba(255, 255, 255, 0.6) 69%,
        rgba(255, 255, 255, 0.3) 72%,
        rgba(255, 255, 255, 0.1) 75%,
        transparent 78%, transparent 100%
      )`:`conic-gradient(
        from var(--beam-angle-${r}),
        transparent 0%, transparent 54%,
        rgba(0, 0, 0, 0.08) 57%,
        rgba(0, 0, 0, 0.2) 60%,
        rgba(0, 0, 0, 0.4) 63%,
        rgba(0, 0, 0, 0.55) 66%,
        rgba(0, 0, 0, 0.4) 69%,
        rgba(0, 0, 0, 0.2) 72%,
        rgba(0, 0, 0, 0.08) 75%,
        transparent 78%, transparent 100%
      )`,W=b[n].border.map(e=>`radial-gradient(ellipse ${e.size} at ${e.pos}, ${e.color}, transparent)`).join(",\n    "),X=b[n].inner.map(e=>`radial-gradient(ellipse ${e.size} at ${e.pos}, ${e.color}, transparent)`).join(",\n    "),H=v?`conic-gradient(
        from var(--beam-angle-${r}),
        transparent 0%, transparent 58%,
        rgba(255, 255, 255, 0.03) 62%,
        rgba(255, 255, 255, 0.08) 65%,
        rgba(255, 255, 255, 0.2) 67%,
        rgba(255, 255, 255, 0.45) 69%,
        rgba(255, 255, 255, 0.85) 70%,
        rgba(255, 255, 255, 0.85) 70.5%,
        rgba(255, 255, 255, 0.45) 71.5%,
        rgba(255, 255, 255, 0.2) 73%,
        rgba(255, 255, 255, 0.08) 75%,
        rgba(255, 255, 255, 0.03) 78%,
        transparent 82%
      )`:`conic-gradient(
        from var(--beam-angle-${r}),
        transparent 0%, transparent 58%,
        rgba(0, 0, 0, 0.02) 62%,
        rgba(0, 0, 0, 0.08) 65%,
        rgba(0, 0, 0, 0.2) 67%,
        rgba(0, 0, 0, 0.4) 69%,
        rgba(0, 0, 0, 0.6) 70%,
        rgba(0, 0, 0, 0.6) 70.5%,
        rgba(0, 0, 0, 0.4) 71.5%,
        rgba(0, 0, 0, 0.2) 73%,
        rgba(0, 0, 0, 0.08) 75%,
        rgba(0, 0, 0, 0.02) 78%,
        transparent 82%
      )`,w=`conic-gradient(
    from var(--beam-angle-${r}),
    transparent 0%, transparent 22%,
    rgba(255, 255, 255, 0.12) 28%, rgba(255, 255, 255, 0.4) 36%,
    white 46%, white 82%,
    rgba(255, 255, 255, 0.4) 88%, rgba(255, 255, 255, 0.12) 94%,
    transparent 97%, transparent 100%
  )`;return`
@property --beam-angle-${r} {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: true;
}

@property --beam-opacity-${r} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

[data-beam="${r}"] {
  position: relative;
  border-radius: ${o}px;
  overflow: hidden;
}

[data-beam="${r}"][data-active] {
  animation:
    beam-spin-${r} ${s}s linear infinite,
    beam-fade-in-${r} 0.6s ease forwards;
}

[data-beam="${r}"][data-fading] {
  animation:
    beam-spin-${r} ${s}s linear infinite,
    beam-fade-out-${r} 0.5s ease forwards;
}

[data-beam="${r}"][data-active]::after,
[data-beam="${r}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${$}px;
  padding: ${a}px;
  clip-path: inset(0 round ${o}px);
  background: ${k},${W};
  -webkit-mask:
    conic-gradient(
      from var(--beam-angle-${r}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: source-in, xor;
  mask:
    conic-gradient(
      from var(--beam-angle-${r}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask-composite: intersect, exclude;
  pointer-events: none;
  z-index: 2;
  opacity: calc(var(--beam-opacity-${r}) * ${(t*z).toFixed(2)} * var(--beam-stroke-opacity, 1) * var(--beam-strength, 1));
  ${u}
}

[data-beam="${r}"][data-active]::before,
[data-beam="${r}"][data-fading]::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${o}px;
  clip-path: inset(0 round ${o}px);
  background: ${X};
  box-shadow: inset 0 0 5px 1px ${p};
  -webkit-mask-image: ${w};
  -webkit-mask-composite: source-over;
  mask-image: ${w};
  mask-composite: add;
  pointer-events: none;
  z-index: 1;
  opacity: calc(var(--beam-opacity-${r}) * ${(i*z).toFixed(2)} * var(--beam-inner-opacity, 1) * var(--beam-strength, 1));
  ${u}
}

[data-beam="${r}"] [data-beam-bloom] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: ${$}px;
  clip-path: inset(0 round ${o}px);
  background: ${H};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  padding: ${a}px;
  filter: blur(${Y(8,m)}px) brightness(${f.toFixed(2)}) saturate(${g.toFixed(2)});
  pointer-events: none;
  z-index: 3;
  opacity: 0;
}

[data-beam="${r}"][data-active] [data-beam-bloom],
[data-beam="${r}"][data-fading] [data-beam-bloom] {
  display: block;
  opacity: calc(var(--beam-opacity-${r}) * ${(l*z).toFixed(2)} * var(--beam-bloom-opacity, 1) * var(--beam-strength, 1));
}

@keyframes beam-spin-${r} {
  to { --beam-angle-${r}: 360deg; }
}

@keyframes beam-fade-in-${r} {
  to { --beam-opacity-${r}: 1; }
}

@keyframes beam-fade-out-${r} {
  from { --beam-opacity-${r}: 1; }
  to { --beam-opacity-${r}: 0; }
}
${h}
${y(r)}
`}(e):"pulse-inner"===r?function(e){var r;let o,a,s,{id:t,borderRadius:i,borderWidth:b,duration:p,strokeOpacity:n,innerOpacity:c,bloomOpacity:f,colorVariant:g,staticColors:$,brightness:z,saturation:h,hueRange:H,theme:w,glowSize:j=1}=e,F="mono"===g?.5:1,N=(n*F).toFixed(2),O=(c*F).toFixed(2),q=(f*F).toFixed(2),{op:M}=W("pulse-inner",w,p),S=Y(8,j),C=z.toFixed(2),R=h.toFixed(2),E=$?`filter: brightness(${C}) saturate(${R});`:`filter: hue-rotate(calc(var(--beam-hue-base, 0deg) + var(--beam-hue-${t}))) brightness(${C}) saturate(${R});`,L=$?`filter: blur(${S}px) brightness(${C}) saturate(${R});`:`filter: blur(${S}px) hue-rotate(calc(var(--beam-hue-base, 0deg) + var(--beam-hue-${t}))) brightness(${C}) saturate(${R});`,B=l[g].border.map((e,r)=>{let{region:o,quad:a}=d[r],[s,i]=e.pos.split(" "),[l,b]=e.size.split(" ").map(parseFloat);return u(e.color,l,b,o,a,s,i,t)}).join(",\n    "),P=(r="dark"===w,o=l[g].border.map((e,r)=>{let{region:o,quad:a}=d[r],[s,i]=e.pos.split(" "),[l,b]=x[r];return u(e.color,l,b,o,a,s,i,t)}),a=r?"255, 255, 255":"0, 0, 0",s=r?.18:.08,[...o,...[["0%","0%","tl"],["100%","0%","tr"],["0%","100%","bl"],["100%","100%","br"]].map(([e,r,o])=>`radial-gradient(ellipse 60px 60px at ${e} ${r}, rgba(${a}, calc(${s} * var(--bop-${o}-${t}))), transparent 70%)`)].join(",\n    ")),T=v(m,g,1-.5*M);return`
${k(t)}

[data-beam="${t}"] {
  position: relative;
  border-radius: ${i}px;
  overflow: hidden;
  isolation: isolate;
}

[data-beam="${t}"][data-active] {
${X(t,"beam-fade-in",.6)}
}

[data-beam="${t}"][data-fading] {
${X(t,"beam-fade-out",.5)}
}

[data-beam="${t}"][data-active]::after,
[data-beam="${t}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${i}px;
  padding: ${b}px;
  clip-path: inset(0 round ${i}px);
  background: ${B};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  pointer-events: none;
  z-index: 2;
  will-change: opacity, filter;
  opacity: calc(var(--beam-opacity-${t}) * ${N} * var(--beam-stroke-opacity, 1) * var(--beam-strength, 1));
  ${E}
}

[data-beam="${t}"][data-active]::before,
[data-beam="${t}"][data-fading]::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${i}px;
  clip-path: inset(0 round ${i}px);
  background: ${P};
  -webkit-mask-image:
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  -webkit-mask-composite: source-over;
  mask-image:
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  mask-composite: add;
  pointer-events: none;
  z-index: 1;
  will-change: opacity, filter;
  opacity: calc(var(--beam-opacity-${t}) * ${O} * var(--beam-inner-opacity, 1) * var(--beam-strength, 1));
  ${E}
}

[data-beam="${t}"] [data-beam-bloom] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: ${i}px;
  clip-path: inset(0 round ${i}px);
  background: ${T};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  padding: ${b}px;
  pointer-events: none;
  z-index: 3;
  will-change: opacity;
  opacity: 0;
}

[data-beam="${t}"][data-active] [data-beam-bloom],
[data-beam="${t}"][data-fading] [data-beam-bloom] {
  display: block;
  opacity: calc(var(--beam-opacity-${t}) * ${q} * var(--beam-bloom-opacity, 1) * var(--beam-strength, 1));
  ${L}
}

@keyframes beam-fade-in-${t} { to { --beam-opacity-${t}: 1; } }
@keyframes beam-fade-out-${t} { from { --beam-opacity-${t}: 1; } to { --beam-opacity-${t}: 0; } }
${y(t)}

@media (prefers-reduced-motion: reduce) {
  [data-beam="${t}"][data-active],
  [data-beam="${t}"][data-fading],
  [data-beam="${t}"][data-active]::after,
  [data-beam="${t}"][data-fading]::after,
  [data-beam="${t}"][data-active]::before,
  [data-beam="${t}"][data-fading]::before,
  [data-beam="${t}"][data-active] [data-beam-bloom],
  [data-beam="${t}"][data-fading] [data-beam-bloom] {
    animation: none !important;
  }
}
`}(e):"pulse-outside"===r?function(e){let{id:r,borderRadius:o,duration:a,strokeOpacity:s,innerOpacity:t,bloomOpacity:i,colorVariant:l,staticColors:b,brightness:p,saturation:n,hueRange:c,theme:f,hairlineOpacity:g=0,glowSize:d=1}=e,x="dark"===f,m="mono"===l?.5:1,u=(s*m).toFixed(2),H=(t*m).toFixed(2),w=(i*m).toFixed(2),j=x?"70, 70, 70":"0, 0, 0",F=g.toFixed(2),N=`linear-gradient(rgba(${j}, ${F}), rgba(${j}, ${F}))`,{op:O}=W("pulse-outside",f,a),q=Y(x?3:6,d),M=Y(x?22.5:15,d),S=p.toFixed(2),C=n.toFixed(2),R=b?`filter: brightness(${S}) saturate(${C});`:`filter: hue-rotate(calc(var(--beam-hue-base, 0deg) + var(--beam-hue-${r}))) brightness(${S}) saturate(${C});`,E=`brightness(var(--beam-glow-brightness, ${S})) saturate(var(--beam-glow-saturate, ${C}))`,L=b?`filter: blur(var(--beam-core-blur, ${q}px)) ${E};`:`filter: blur(var(--beam-core-blur, ${q}px)) hue-rotate(calc(var(--beam-hue-base, 0deg) + var(--beam-hue-${r}))) ${E};`,B=b?`filter: blur(var(--beam-bloom-blur, ${M}px)) ${E};`:`filter: blur(var(--beam-bloom-blur, ${M}px)) hue-rotate(calc(var(--beam-hue-base, 0deg) + var(--beam-hue-${r}))) ${E};`,P=h($,l,r),T=h($,l,r),A=v(z,l,1-.5*O),I=g>0?`${P},
    ${N}`:P;return`
${k(r)}

[data-beam="${r}"] {
  position: relative;
  border-radius: ${o}px;
  overflow: visible;
  isolation: isolate;
}

[data-beam="${r}"][data-active] {
${X(r,"beam-fade-in",.6)}
}

[data-beam="${r}"][data-fading] {
${X(r,"beam-fade-out",.5)}
}
${g>0?`
/* Idle hairline — painted above the (opaque) child in the inner 1px edge ring so
   it overlaps a standard inset component border exactly. */
[data-beam="${r}"]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${o}px;
  padding: 1px;
  clip-path: inset(0 round ${o}px);
  background: ${N};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  pointer-events: none;
  z-index: 2;
}
`:""}
[data-beam="${r}"][data-active]::after,
[data-beam="${r}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${o}px;
  padding: 1px;
  clip-path: inset(0 round ${o}px);
  background: ${I};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  pointer-events: none;
  z-index: 2;
  will-change: opacity, filter;
  opacity: calc(var(--beam-opacity-${r}) * ${u} * var(--beam-stroke-opacity, 1) * var(--beam-strength, 1));
  ${R}
}

[data-beam="${r}"][data-active]::before,
[data-beam="${r}"][data-fading]::before {
  content: "";
  position: absolute;
  inset: -10px;
  z-index: -1;
  border-radius: ${o+10}px;
  background: ${T};
  transform: scale(0.95, 0.9);
  pointer-events: none;
  will-change: opacity, filter;
  opacity: calc(var(--beam-opacity-${r}) * ${H} * var(--beam-inner-opacity, 1) * var(--beam-strength, 1));
  ${L}
}

[data-beam="${r}"] [data-beam-bloom] {
  display: none;
  position: absolute;
  inset: -30px;
  z-index: -1;
  border-radius: ${o+30}px;
  background: ${A};
  transform: scale(0.95, 0.9);
  pointer-events: none;
  will-change: transform;
  opacity: 0;
}

[data-beam="${r}"][data-active] [data-beam-bloom],
[data-beam="${r}"][data-fading] [data-beam-bloom] {
  display: block;
  opacity: calc(var(--beam-opacity-${r}) * ${w} * var(--beam-bloom-opacity, 1) * var(--beam-strength, 1));
  ${B}
}

@keyframes beam-fade-in-${r} { to { --beam-opacity-${r}: 1; } }
@keyframes beam-fade-out-${r} { from { --beam-opacity-${r}: 1; } to { --beam-opacity-${r}: 0; } }
${y(r)}

@media (prefers-reduced-motion: reduce) {
  [data-beam="${r}"][data-active],
  [data-beam="${r}"][data-fading],
  [data-beam="${r}"][data-active]::after,
  [data-beam="${r}"][data-fading]::after,
  [data-beam="${r}"][data-active]::before,
  [data-beam="${r}"][data-fading]::before,
  [data-beam="${r}"][data-active] [data-beam-bloom],
  [data-beam="${r}"][data-fading] [data-beam-bloom] {
    animation: none !important;
  }
}
`}(e):function(e){let r,o,{id:a,borderRadius:s,borderWidth:t,duration:i,strokeOpacity:b,innerOpacity:p,bloomOpacity:n,innerShadow:c,colorVariant:f,staticColors:g,brightness:d,saturation:x,hueRange:m,theme:$,glowSize:z=1}=e,u=Math.max(0,s-t),h="mono"===f?.5:1,v=g?"":`animation: beam-hue-shift-${a} 12s ease-in-out infinite;`,k=g?"":`
@keyframes beam-hue-shift-${a} {
  0% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${m}deg)) brightness(${d.toFixed(2)}) saturate(${x.toFixed(2)}); }
  50% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) + ${m}deg)) brightness(${d.toFixed(2)}) saturate(${x.toFixed(2)}); }
  100% { filter: hue-rotate(calc(var(--beam-hue-base, 0deg) - ${m}deg)) brightness(${d.toFixed(2)}) saturate(${x.toFixed(2)}); }
}`,W="dark"===$,X=W?`conic-gradient(
        from var(--beam-angle-${a}),
        transparent 0%, transparent 54%,
        rgba(255, 255, 255, 0.1) 57%,
        rgba(255, 255, 255, 0.3) 60%,
        rgba(255, 255, 255, 0.6) 63%,
        rgba(255, 255, 255, 0.75) 66%,
        rgba(255, 255, 255, 0.6) 69%,
        rgba(255, 255, 255, 0.3) 72%,
        rgba(255, 255, 255, 0.1) 75%,
        transparent 78%, transparent 100%
      )`:`conic-gradient(
        from var(--beam-angle-${a}),
        transparent 0%, transparent 54%,
        rgba(0, 0, 0, 0.08) 57%,
        rgba(0, 0, 0, 0.2) 60%,
        rgba(0, 0, 0, 0.4) 63%,
        rgba(0, 0, 0, 0.55) 66%,
        rgba(0, 0, 0, 0.4) 69%,
        rgba(0, 0, 0, 0.2) 72%,
        rgba(0, 0, 0, 0.08) 75%,
        transparent 78%, transparent 100%
      )`,H=l[f].border.map(e=>`radial-gradient(ellipse ${e.size} at ${e.pos}, ${e.color}, transparent)`).join(",\n    "),w=(r=l[f],o="mono"===f?.225:.45,r.border.map(e=>{let r=e.color.replace("rgb(","rgba(").replace(")",`, ${o})`),a=e.size.split(" ").map(e=>{let r=parseInt(e);return`${Math.round(.9*r)}px`}).join(" ");return`radial-gradient(ellipse ${a} at ${e.pos}, ${r}, transparent)`}).join(",\n    ")),j=W?`conic-gradient(
        from var(--beam-angle-${a}),
        transparent 0%, transparent 58%,
        rgba(255, 255, 255, 0.03) 62%,
        rgba(255, 255, 255, 0.08) 65%,
        rgba(255, 255, 255, 0.2) 67%,
        rgba(255, 255, 255, 0.45) 69%,
        rgba(255, 255, 255, 0.85) 70%,
        rgba(255, 255, 255, 0.85) 70.5%,
        rgba(255, 255, 255, 0.45) 71.5%,
        rgba(255, 255, 255, 0.2) 73%,
        rgba(255, 255, 255, 0.08) 75%,
        rgba(255, 255, 255, 0.03) 78%,
        transparent 82%
      )`:`conic-gradient(
        from var(--beam-angle-${a}),
        transparent 0%, transparent 58%,
        rgba(0, 0, 0, 0.02) 62%,
        rgba(0, 0, 0, 0.08) 65%,
        rgba(0, 0, 0, 0.2) 67%,
        rgba(0, 0, 0, 0.4) 69%,
        rgba(0, 0, 0, 0.6) 70%,
        rgba(0, 0, 0, 0.6) 70.5%,
        rgba(0, 0, 0, 0.4) 71.5%,
        rgba(0, 0, 0, 0.2) 73%,
        rgba(0, 0, 0, 0.08) 75%,
        rgba(0, 0, 0, 0.02) 78%,
        transparent 82%
      )`;return`
@property --beam-angle-${a} {
  syntax: "<angle>";
  initial-value: 0deg;
  inherits: true;
}

@property --beam-opacity-${a} {
  syntax: "<number>";
  initial-value: 0;
  inherits: true;
}

[data-beam="${a}"] {
  position: relative;
  border-radius: ${s}px;
  overflow: hidden;
}

[data-beam="${a}"][data-active] {
  animation:
    beam-spin-${a} ${i}s linear infinite,
    beam-fade-in-${a} 0.6s ease forwards;
}

[data-beam="${a}"][data-fading] {
  animation:
    beam-spin-${a} ${i}s linear infinite,
    beam-fade-out-${a} 0.5s ease forwards;
}

[data-beam="${a}"][data-active]::after,
[data-beam="${a}"][data-fading]::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${u}px;
  padding: ${t}px;
  clip-path: inset(0 round ${s}px);
  background: ${X},${H};
  -webkit-mask:
    conic-gradient(
      from var(--beam-angle-${a}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  -webkit-mask-composite: source-in, xor;
  mask:
    conic-gradient(
      from var(--beam-angle-${a}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(#fff 0 0) content-box,
    linear-gradient(#fff 0 0);
  mask-composite: intersect, exclude;
  pointer-events: none;
  z-index: 2;
  opacity: calc(var(--beam-opacity-${a}) * ${(b*h).toFixed(2)} * var(--beam-stroke-opacity, 1) * var(--beam-strength, 1));
  ${v}
}

[data-beam="${a}"][data-active]::before,
[data-beam="${a}"][data-fading]::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: ${s}px;
  background: ${w};
  box-shadow: inset 0 0 9px 1px ${c};
  -webkit-mask-image:
    conic-gradient(
      from var(--beam-angle-${a}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  -webkit-mask-composite: source-in, source-over;
  mask-image:
    conic-gradient(
      from var(--beam-angle-${a}),
      transparent 0%, transparent 30%,
      rgba(255, 255, 255, 0.1) 36%, rgba(255, 255, 255, 0.35) 44%,
      white 52%, white 80%,
      rgba(255, 255, 255, 0.35) 86%, rgba(255, 255, 255, 0.1) 92%,
      transparent 95%, transparent 100%
    ),
    linear-gradient(white, transparent 28px, transparent calc(100% - 28px), white),
    linear-gradient(to right, white, transparent 28px, transparent calc(100% - 28px), white);
  mask-composite: intersect, add;
  pointer-events: none;
  z-index: 1;
  opacity: calc(var(--beam-opacity-${a}) * ${(p*h).toFixed(2)} * var(--beam-inner-opacity, 1) * var(--beam-strength, 1));
  clip-path: inset(0 round ${s}px);
  ${v}
}

[data-beam="${a}"] [data-beam-bloom] {
  display: none;
  position: absolute;
  inset: 0;
  border-radius: ${u}px;
  clip-path: inset(0 round ${s}px);
  background: ${j};
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask-composite: exclude;
  padding: ${t}px;
  filter: blur(${Y(8,z)}px) brightness(${d.toFixed(2)}) saturate(${x.toFixed(2)});
  pointer-events: none;
  z-index: 3;
  opacity: 0;
}

[data-beam="${a}"][data-active] [data-beam-bloom],
[data-beam="${a}"][data-fading] [data-beam-bloom] {
  display: block;
  opacity: calc(var(--beam-opacity-${a}) * ${(n*h).toFixed(2)} * var(--beam-bloom-opacity, 1) * var(--beam-strength, 1));
}

@keyframes beam-spin-${a} {
  to { --beam-angle-${a}: 360deg; }
}

@keyframes beam-fade-in-${a} {
  to { --beam-opacity-${a}: 1; }
}

@keyframes beam-fade-out-${a} {
  from { --beam-opacity-${a}: 1; }
  to { --beam-opacity-${a}: 0; }
}
${k}
${y(a)}
`}(e)})({id:J,borderRadius:eg,borderWidth:ec.borderWidth,duration:ed,strokeOpacity:en.strokeOpacity,innerOpacity:en.innerOpacity,bloomOpacity:en.bloomOpacity,innerShadow:en.innerShadow,size:a,colorVariant:s,staticColors:ez,brightness:em,saturation:ex,hueRange:e$,theme:ep,hairlineOpacity:en.hairlineOpacity,glowSize:L}),[J,eg,ec.borderWidth,ed,en.strokeOpacity,en.innerOpacity,en.bloomOpacity,en.innerShadow,en.hairlineOpacity,a,s,ez,em,ex,e$,L,ep]),eh=(0,o.useMemo)(()=>ef?function(e,r,o,a,s){if("pulse-inner"!==e&&"pulse-outside"!==e)return null;let t=W(e,r,o);return{oscillators:function(e,r){let{sp:o,dr:a,op:s,gh:t,bs:i,ss:l,ghs:b}=r;return[{prop:`--bw1-${e}`,a:1-o,b:1+1.1*o,period:.9*l,delay:0,unit:""},{prop:`--bh1-${e}`,a:1+.9*o,b:1-.85*o,period:1.26*l,delay:0,unit:""},{prop:`--bx1-${e}`,a:-a,b:.9*a,period:1.6*i,delay:0,unit:"px"},{prop:`--by1-${e}`,a:.55*a,b:-(.7*a),period:1.6*i,delay:0,unit:"px"},{prop:`--bw2-${e}`,a:1+o,b:1-.85*o,period:1.1*l,delay:0,unit:""},{prop:`--bh2-${e}`,a:1-.8*o,b:1+1.05*o,period:.81*l,delay:0,unit:""},{prop:`--bx2-${e}`,a:.8*a,b:-(.9*a),period:1.88*i,delay:0,unit:"px"},{prop:`--by2-${e}`,a:-a,b:.65*a,period:1.88*i,delay:0,unit:"px"},{prop:`--bw3-${e}`,a:1-.6*o,b:1+1.15*o,period:.98*l,delay:0,unit:""},{prop:`--bh3-${e}`,a:1+.75*o,b:1-o,period:1.4*l,delay:0,unit:""},{prop:`--bx3-${e}`,a:-(.6*a),b:a,period:1.45*i,delay:0,unit:"px"},{prop:`--by3-${e}`,a:-(.85*a),b:.45*a,period:1.45*i,delay:0,unit:"px"},{prop:`--bgh-${e}`,a:1-t,b:1+t,period:b,delay:0,unit:""},{prop:`--bop-tl-${e}`,a:1-s,b:1,period:i,delay:0,unit:""},{prop:`--bop-tr-${e}`,a:1-s,b:1,period:1.32*i,delay:.28*i,unit:""},{prop:`--bop-bl-${e}`,a:1-s,b:1,period:.84*i,delay:.55*i,unit:""},{prop:`--bop-br-${e}`,a:1-s,b:1,period:1.58*i,delay:.83*i,unit:""}]}(s,t),hue:a?null:{prop:`--beam-hue-${s}`,range:360,period:t.huePeriod,continuous:!0}}}(a,ep,ed,ez,J):null,[ef,a,ep,ed,e$,ez,J]);(0,o.useEffect)(()=>{if(!eh||!(Z||ee)||!eo)return;let e=V.current;if(e&&!window.matchMedia?.("(prefers-reduced-motion: reduce)").matches){let r;return r={el:e,config:eh},H.add(r),null==w&&(j=0,w=requestAnimationFrame(q)),()=>{H.delete(r),0===H.size&&null!=w&&(cancelAnimationFrame(w),w=null)}}},[eh,Z,ee,eo]);let ev=(0,o.useCallback)(e=>{V.current=e,"function"==typeof U?U(e):U&&(U.current=e)},[U]),ey={...T??{},"--beam-strength":Math.max(0,Math.min(1,B)),..."pulse-outside"===a?{"--pulse-glow-sx":ei.x,"--pulse-glow-sy":ei.y}:{}};return(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)("style",{children:A?`${eu}
${A.split("{id}").join(J)}`:eu}),(0,r.jsxs)("div",{...K,ref:ev,"data-beam":J,"data-active":Z&&!ee?"":void 0,"data-fading":ee?"":void 0,"data-paused":!Z||ee||eo?void 0:"",className:P,style:ey,onAnimationEnd:eb,children:[e,(0,r.jsx)("div",{"data-beam-bloom":!0})]})]})});function S({code:e,language:t="tsx"}){let[i,l]=(0,o.useState)(!1);return(0,r.jsxs)("div",{className:"relative rounded-lg border bg-muted/50 p-4 font-mono text-sm",children:[(0,r.jsx)("div",{className:"absolute right-4 top-4",children:(0,r.jsx)("button",{type:"button",onClick:()=>{navigator.clipboard.writeText(e),l(!0),setTimeout(()=>l(!1),2e3)},"aria-label":i?"Code copied to clipboard":"Copy code",className:"flex h-8 w-8 items-center justify-center rounded-md border border-border bg-background text-muted-foreground transition-[color,background-color,transform] duration-150 hover:bg-muted hover:text-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 active:scale-[0.96] motion-reduce:active:scale-100 cursor-pointer",children:i?(0,r.jsx)(a.Check,{className:"h-4 w-4 text-emerald-500"}):(0,r.jsx)(s.Copy,{className:"h-4 w-4"})})}),(0,r.jsx)("pre",{className:"overflow-x-auto",children:(0,r.jsx)("code",{className:"text-foreground/80",children:e})})]})}e.s(["default",0,function(){let[e,a]=(0,o.useState)("preview"),s=`import { BorderBeam } from "@/components/ui/border-beam";

export function BorderBeamDemo() {
  return (
    <div className="relative flex h-48 w-full max-w-sm flex-col items-center justify-center overflow-hidden rounded-2xl border bg-card p-6 shadow-md">
      <span className="text-xl font-bold tracking-tight">Border Beam</span>
      <p className="text-xs text-muted-foreground text-center mt-1">
        High-velocity neon laser traveling along the border.
      </p>
      <BorderBeam size={150} duration={8} delay={9} />
    </div>
  );
}`;return(0,r.jsxs)("div",{className:"space-y-10 max-w-4xl",children:[(0,r.jsxs)("div",{className:"space-y-2",children:[(0,r.jsxs)("div",{className:"flex items-center gap-2",children:[(0,r.jsx)("span",{className:"px-2 py-0.5 rounded-full text-[11px] font-semibold bg-blue-500/10 text-blue-500 border border-blue-500/20",children:"Card Effects"}),(0,r.jsx)("span",{className:"text-xs text-muted-foreground font-mono",children:"ui/border-beam"})]}),(0,r.jsx)("h1",{className:"text-3xl font-bold tracking-tight",children:"Border Beam"}),(0,r.jsx)("p",{className:"text-lg text-muted-foreground",children:"An animated laser beam traveling seamlessly along container borders, featuring custom gradient tails, anchors, and pulse driver physics."})]}),(0,r.jsxs)("div",{className:"space-y-4",children:[(0,r.jsxs)("div",{className:"flex items-center gap-2 border-b",children:[(0,r.jsx)("button",{onClick:()=>a("preview"),className:`pb-2 px-3 text-sm font-medium border-b-2 transition-colors cursor-pointer ${"preview"===e?"border-primary text-foreground":"border-transparent text-muted-foreground hover:text-foreground"}`,children:"Preview"}),(0,r.jsx)("button",{onClick:()=>a("code"),className:`pb-2 px-3 text-sm font-medium border-b-2 transition-colors cursor-pointer ${"code"===e?"border-primary text-foreground":"border-transparent text-muted-foreground hover:text-foreground"}`,children:"Code"})]}),"preview"===e?(0,r.jsx)("div",{className:"rounded-2xl border p-10 bg-card/40 flex items-center justify-center",children:(0,r.jsx)(M,{size:"md",className:"max-w-md w-full",children:(0,r.jsxs)("div",{className:"relative flex h-52 w-full flex-col items-center justify-center overflow-hidden rounded-2xl border bg-background/80 backdrop-blur-md p-6 shadow-xl",children:[(0,r.jsx)("span",{className:"text-2xl font-bold tracking-tight",children:"Enterprise Pro"}),(0,r.jsx)("p",{className:"text-xs text-muted-foreground text-center mt-2 max-w-xs",children:"Active pulse beam running along the perimeter of the component."}),(0,r.jsx)("div",{className:"mt-4 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold",children:"Laser Highlight"})]})})}):(0,r.jsx)(S,{code:s})]}),(0,r.jsxs)("div",{className:"space-y-4",children:[(0,r.jsx)("h2",{className:"text-xl font-bold tracking-tight",children:"Installation"}),(0,r.jsx)(S,{code:"npx @alvinahmad/qalvinui add border-beam",language:"bash"})]}),(0,r.jsxs)("div",{className:"space-y-4",children:[(0,r.jsx)("h2",{className:"text-xl font-bold tracking-tight",children:"Props Reference"}),(0,r.jsx)("div",{className:"rounded-xl border overflow-x-auto",children:(0,r.jsxs)("table",{className:"w-full text-sm text-left",children:[(0,r.jsx)("thead",{className:"bg-muted/50 border-b text-xs uppercase text-muted-foreground",children:(0,r.jsxs)("tr",{children:[(0,r.jsx)("th",{className:"px-4 py-3",children:"Prop"}),(0,r.jsx)("th",{className:"px-4 py-3",children:"Type"}),(0,r.jsx)("th",{className:"px-4 py-3",children:"Default"}),(0,r.jsx)("th",{className:"px-4 py-3",children:"Description"})]})}),(0,r.jsxs)("tbody",{className:"divide-y text-muted-foreground",children:[(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{className:"px-4 py-3 font-mono text-foreground font-semibold",children:"className"}),(0,r.jsx)("td",{className:"px-4 py-3 font-mono text-xs",children:"string"}),(0,r.jsx)("td",{className:"px-4 py-3 font-mono text-xs",children:"-"}),(0,r.jsx)("td",{className:"px-4 py-3",children:"Tailwind styling classes."})]}),(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{className:"px-4 py-3 font-mono text-foreground font-semibold",children:"colorFrom"}),(0,r.jsx)("td",{className:"px-4 py-3 font-mono text-xs",children:"string"}),(0,r.jsx)("td",{className:"px-4 py-3 font-mono text-xs",children:"#ffaa40"}),(0,r.jsx)("td",{className:"px-4 py-3",children:"Gradient start color for the traveling beam head."})]}),(0,r.jsxs)("tr",{children:[(0,r.jsx)("td",{className:"px-4 py-3 font-mono text-foreground font-semibold",children:"colorTo"}),(0,r.jsx)("td",{className:"px-4 py-3 font-mono text-xs",children:"string"}),(0,r.jsx)("td",{className:"px-4 py-3 font-mono text-xs",children:"#9c40ff"}),(0,r.jsx)("td",{className:"px-4 py-3",children:"Gradient tail color."})]})]})]})})]})]})}],854363)}]);