// قاعدة بيانات اللاعبين — نجوم حاليون وأساطير (بيانات عامة تقريبية للعرض فقط)
const PLAYERS = [
  {id:1,name:"كيليان مبابي",club:"ريال مدريد",pos:"ST",rating:91},
  {id:2,name:"إيرلينغ هالاند",club:"مانشستر سيتي",pos:"ST",rating:91},
  {id:3,name:"روبرت ليفاندوفسكي",club:"برشلونة",pos:"ST",rating:88},
  {id:4,name:"هاري كين",club:"بايرن ميونخ",pos:"ST",rating:90},
  {id:5,name:"فيكتور أوسيمين",club:"الهلال",pos:"ST",rating:88},
  {id:6,name:"رونالدو نازاريو",club:"أسطورة",pos:"ST",rating:97},
  {id:7,name:"زلاتان إبراهيموفيتش",club:"أسطورة",pos:"ST",rating:93},
  {id:8,name:"رونالدينيو",club:"أسطورة",pos:"ST",rating:95},
  {id:9,name:"محمد صلاح",club:"ليفربول",pos:"RW",rating:90},
  {id:10,name:"فينيسيوس جونيور",club:"ريال مدريد",pos:"LW",rating:90},
  {id:11,name:"ليونيل ميسي",club:"إنتر ميامي",pos:"RW",rating:90},
  {id:12,name:"كريستيانو رونالدو",club:"النصر",pos:"ST",rating:86},
  {id:13,name:"رحيم سترلينغ",club:"أرسنال",pos:"LW",rating:82},
  {id:14,name:"بوكايو ساكا",club:"أرسنال",pos:"RW",rating:87},
  {id:15,name:"لامين يامال",club:"برشلونة",pos:"RW",rating:87},
  {id:16,name:"رياض محرز",club:"الأهلي",pos:"RW",rating:84},
  {id:17,name:"جورج وياه",club:"أسطورة",pos:"ST",rating:91},
  {id:18,name:"تييري هنري",club:"أسطورة",pos:"ST",rating:93},
  {id:19,name:"كيفن دي بروين",club:"مانشستر سيتي",pos:"CAM",rating:90},
  {id:20,name:"بيدري",club:"برشلونة",pos:"CM",rating:88},
  {id:21,name:"جود بيلينغهام",club:"ريال مدريد",pos:"CAM",rating:90},
  {id:22,name:"توني كروس",club:"أسطورة",pos:"CM",rating:88},
  {id:23,name:"زين الدين زيدان",club:"أسطورة",pos:"CAM",rating:94},
  {id:24,name:"أندريس إنييستا",club:"أسطورة",pos:"CM",rating:92},
  {id:25,name:"شابي ألونسو",club:"أسطورة",pos:"CDM",rating:89},
  {id:26,name:"رودري",club:"مانشستر سيتي",pos:"CDM",rating:91},
  {id:27,name:"دکلان رايس",club:"أرسنال",pos:"CDM",rating:87},
  {id:28,name:"باتريك فييرا",club:"أسطورة",pos:"CDM",rating:88},
  {id:29,name:"لوكا مودريتش",club:"ريال مدريد",pos:"CM",rating:87},
  {id:30,name:"إسماعيل بن ناصر",club:"الاتحاد",pos:"CM",rating:81},
  {id:31,name:"فيرجيل فان دايك",club:"ليفربول",pos:"CB",rating:90},
  {id:32,name:"رودري هيرنانديز",club:"ريال مدريد",pos:"CB",rating:89},
  {id:33,name:"باولو مالديني",club:"أسطورة",pos:"CB",rating:92},
  {id:34,name:"سيرجيو راموس",club:"أسطورة",pos:"CB",rating:90},
  {id:35,name:"فابيو كانافارو",club:"أسطورة",pos:"CB",rating:88},
  {id:36,name:"ويليام ساليبا",club:"أرسنال",pos:"CB",rating:87},
  {id:37,name:"رافاييل فاران",club:"الاتحاد",pos:"CB",rating:85},
  {id:38,name:"كارفاخال",club:"ريال مدريد",pos:"RB",rating:86},
  {id:39,name:"كافاني (ظهير)",club:"برشلونة",pos:"RB",rating:83},
  {id:40,name:"رومان ساراجوسا",club:"بايرن ميونخ",pos:"RB",rating:84},
  {id:41,name:"ثيو هيرنانديز",club:"ميلان",pos:"LB",rating:86},
  {id:42,name:"روبرتو كارلوس",club:"أسطورة",pos:"LB",rating:91},
  {id:43,name:"باولو مالدينی (LB)",club:"أسطورة",pos:"LB",rating:90},
  {id:44,name:"ألفونسو ديفيز",club:"بايرن ميونخ",pos:"LB",rating:86},
  {id:45,name:"أشرف حكيمي",club:"باريس سان جيرمان",pos:"RB",rating:87},
  {id:46,name:"مانويل نوير",club:"بايرن ميونخ",pos:"GK",rating:88},
  {id:47,name:"تيبو كورتوا",club:"ريال مدريد",pos:"GK",rating:90},
  {id:48,name:"جانلويجي بوفون",club:"أسطورة",pos:"GK",rating:91},
  {id:49,name:"إيكر كاسياس",club:"أسطورة",pos:"GK",rating:90},
  {id:50,name:"ياسين بونو",club:"الهلال",pos:"GK",rating:86},
  {id:51,name:"مصطفى محمد",club:"المنتخب الجزائري",pos:"ST",rating:78},
  {id:52,name:"رياض براهيمي",club:"بورتو",pos:"CAM",rating:80},
];

// مجموعات مراكز مرنة (أي لاعب من نفس المجموعة يمكن ترشيحه للمركز)
const POS_GROUPS = {
  GK:["GK"], CB:["CB"], LB:["LB","CB"], RB:["RB","CB"],
  CDM:["CDM","CM"], CM:["CM","CDM","CAM"], CAM:["CAM","CM"],
  LM:["LM","LW","CM"], RM:["RM","RW","CM"], LW:["LW","LM"], RW:["RW","RM"], ST:["ST"]
};

// إحداثيات التشكيلات (نسبة % من الملعب: top/left)
const FORMATIONS = {
  "4-3-3": [
    {code:"GK",top:92,left:50},
    {code:"LB",top:72,left:15},{code:"CB",top:76,left:37},{code:"CB",top:76,left:63},{code:"RB",top:72,left:85},
    {code:"CDM",top:54,left:50},{code:"CM",top:42,left:28},{code:"CM",top:42,left:72},
    {code:"LW",top:14,left:18},{code:"ST",top:8,left:50},{code:"RW",top:14,left:82}
  ],
  "4-2-3-1": [
    {code:"GK",top:92,left:50},
    {code:"LB",top:72,left:15},{code:"CB",top:76,left:37},{code:"CB",top:76,left:63},{code:"RB",top:72,left:85},
    {code:"CDM",top:56,left:35},{code:"CDM",top:56,left:65},
    {code:"LW",top:30,left:16},{code:"CAM",top:28,left:50},{code:"RW",top:30,left:84},
    {code:"ST",top:8,left:50}
  ],
  "4-4-2": [
    {code:"GK",top:92,left:50},
    {code:"LB",top:72,left:15},{code:"CB",top:76,left:37},{code:"CB",top:76,left:63},{code:"RB",top:72,left:85},
    {code:"LM",top:46,left:14},{code:"CM",top:48,left:38},{code:"CM",top:48,left:62},{code:"RM",top:46,left:86},
    {code:"ST",top:12,left:38},{code:"ST",top:12,left:62}
  ]
};
