/* ═══════════════════════════════════════════════════════
   OCULUS INDIA  ·  app.js
═══════════════════════════════════════════════════════ */

// ─────────────────────────────────────────────────────
// 1. INDIA DATA
// ─────────────────────────────────────────────────────
const INDIA_DATA = {
  "Andhra Pradesh": { districts: {
    "Anantapur":{lat:14.6819,lon:77.6006},"Chittoor":{lat:13.2172,lon:79.1003},"East Godavari":{lat:17.0005,lon:82.2475},
    "Guntur":{lat:16.3067,lon:80.4365},"Krishna":{lat:16.6036,lon:80.6480},"Kurnool":{lat:15.8281,lon:78.0373},
    "Nellore":{lat:14.4426,lon:79.9865},"Prakasam":{lat:15.3590,lon:80.0536},"Srikakulam":{lat:18.2949,lon:83.8938},
    "Visakhapatnam":{lat:17.6868,lon:83.2185},"Vizianagaram":{lat:18.1067,lon:83.3956},"West Godavari":{lat:16.9174,lon:81.3318},
    "YSR Kadapa":{lat:14.4673,lon:78.8242}
  }},
  "Arunachal Pradesh": { districts: {
    "Tawang":{lat:27.5861,lon:91.8594},"West Kameng":{lat:27.0260,lon:92.3150},"East Kameng":{lat:27.2800,lon:93.0800},
    "Papum Pare":{lat:27.0844,lon:93.6053},"Itanagar":{lat:27.0844,lon:93.6053},"East Siang":{lat:28.0630,lon:95.3320},
    "Changlang":{lat:27.1143,lon:95.7370},"Tirap":{lat:26.6620,lon:95.5290}
  }},
  "Assam": { districts: {
    "Baksa":{lat:26.6400,lon:91.1880},"Barpeta":{lat:26.3220,lon:91.0050},"Bongaigaon":{lat:26.4770,lon:90.5580},
    "Cachar":{lat:24.7857,lon:92.7789},"Dhemaji":{lat:27.4790,lon:94.5610},"Dhubri":{lat:26.0220,lon:89.9890},
    "Dibrugarh":{lat:27.4728,lon:94.9120},"Goalpara":{lat:26.1680,lon:90.6230},"Golaghat":{lat:26.5190,lon:93.9740},
    "Guwahati":{lat:26.1445,lon:91.7362},"Hailakandi":{lat:24.6850,lon:92.5600},"Jorhat":{lat:26.7565,lon:94.2037},
    "Kamrup Metro":{lat:26.1445,lon:91.7362},"Karimganj":{lat:24.8650,lon:92.3540},"Kokrajhar":{lat:26.3990,lon:90.2720},
    "Lakhimpur":{lat:27.2360,lon:94.1010},"Nagaon":{lat:26.3460,lon:92.6840},"Nalbari":{lat:26.4380,lon:91.4380},
    "Sivasagar":{lat:27.0000,lon:94.6390},"Sonitpur":{lat:26.5450,lon:92.7970},"Tinsukia":{lat:27.4966,lon:95.3535}
  }},
  "Bihar": { districts: {
    "Araria":{lat:26.1520,lon:87.4730},"Arwal":{lat:25.2380,lon:84.6830},"Aurangabad":{lat:24.7521,lon:84.3740},
    "Bhagalpur":{lat:25.2425,lon:86.9842},"Bhojpur":{lat:25.5650,lon:84.5040},"Buxar":{lat:25.5660,lon:83.9700},
    "Darbhanga":{lat:26.1524,lon:85.8980},"East Champaran":{lat:26.6520,lon:84.9180},"Gaya":{lat:24.7914,lon:84.9994},
    "Gopalganj":{lat:26.4680,lon:84.4380},"Katihar":{lat:25.5450,lon:87.5830},"Kishanganj":{lat:26.0960,lon:87.9480},
    "Muzaffarpur":{lat:26.1230,lon:85.3910},"Nalanda":{lat:25.1360,lon:85.4460},"Patna":{lat:25.5941,lon:85.1376},
    "Purnia":{lat:25.7771,lon:87.4753},"Saharsa":{lat:25.8790,lon:86.5990},"Samastipur":{lat:25.8620,lon:85.7770},
    "Saran":{lat:25.9180,lon:84.7440},"Siwan":{lat:26.2200,lon:84.3600},"Vaishali":{lat:25.7000,lon:85.1960},
    "West Champaran":{lat:27.0320,lon:84.3930}
  }},
  "Chhattisgarh": { districts: {
    "Bastar":{lat:19.0734,lon:81.9508},"Bilaspur":{lat:22.0796,lon:82.1391},"Dantewada":{lat:18.8990,lon:81.3470},
    "Dhamtari":{lat:20.7080,lon:81.5500},"Durg":{lat:21.1906,lon:81.2849},"Janjgir-Champa":{lat:22.0080,lon:82.5760},
    "Jashpur":{lat:22.8800,lon:84.1370},"Korba":{lat:22.3596,lon:82.7501},"Koriya":{lat:23.2320,lon:82.7070},
    "Mahasamund":{lat:21.1080,lon:82.0990},"Raigarh":{lat:21.8981,lon:83.3956},"Raipur":{lat:21.2514,lon:81.6296},
    "Rajnandgaon":{lat:21.0970,lon:81.0290},"Sukma":{lat:18.3830,lon:81.6540},"Surguja":{lat:23.1230,lon:83.1950}
  }},
  "Goa": { districts: {
    "North Goa":{lat:15.4909,lon:73.8278},"South Goa":{lat:15.1735,lon:74.0568}
  }},
  "Gujarat": { districts: {
    "Ahmedabad":{lat:23.0225,lon:72.5714},"Amreli":{lat:21.5990,lon:71.2220},"Anand":{lat:22.5645,lon:72.9289},
    "Aravalli":{lat:23.6340,lon:73.0010},"Banaskantha":{lat:24.1700,lon:72.4330},"Bharuch":{lat:21.7051,lon:72.9959},
    "Bhavnagar":{lat:21.7645,lon:72.1519},"Botad":{lat:22.1680,lon:71.6680},"Chhota Udaipur":{lat:22.3130,lon:74.0130},
    "Dahod":{lat:22.8350,lon:74.2580},"Dang":{lat:20.7560,lon:73.6880},"Devbhoomi Dwarka":{lat:22.2394,lon:68.9680},
    "Gandhinagar":{lat:23.2156,lon:72.6369},"Gir Somnath":{lat:20.9037,lon:70.3625},"Jamnagar":{lat:22.4707,lon:70.0577},
    "Junagadh":{lat:21.5222,lon:70.4579},"Kheda":{lat:22.7500,lon:72.6830},"Kutch":{lat:23.7337,lon:69.8597},
    "Mahisagar":{lat:23.0810,lon:73.5500},"Mehsana":{lat:23.5879,lon:72.3693},"Morbi":{lat:22.8173,lon:70.8374},
    "Narmada":{lat:21.8740,lon:73.7960},"Navsari":{lat:20.9467,lon:72.9520},"Panchmahal":{lat:22.7690,lon:73.6370},
    "Patan":{lat:23.8493,lon:72.1266},"Porbandar":{lat:21.6417,lon:69.6293},"Rajkot":{lat:22.3039,lon:70.8022},
    "Sabarkantha":{lat:23.4300,lon:73.0050},"Surat":{lat:21.1702,lon:72.8311},"Surendranagar":{lat:22.7283,lon:71.6477},
    "Tapi":{lat:21.1450,lon:73.4830},"Vadodara":{lat:22.3072,lon:73.1812},"Valsad":{lat:20.6130,lon:72.9302}
  }},
  "Haryana": { districts: {
    "Ambala":{lat:30.3782,lon:76.7767},"Bhiwani":{lat:28.7948,lon:76.1322},"Faridabad":{lat:28.4089,lon:77.3178},
    "Fatehabad":{lat:29.5130,lon:75.4550},"Gurugram":{lat:28.4595,lon:77.0266},"Hisar":{lat:29.1542,lon:75.7217},
    "Jhajjar":{lat:28.6090,lon:76.6550},"Jind":{lat:29.3160,lon:76.3140},"Kaithal":{lat:29.8010,lon:76.3990},
    "Karnal":{lat:29.6857,lon:76.9905},"Kurukshetra":{lat:29.9695,lon:76.8783},"Mahendragarh":{lat:28.2710,lon:76.1530},
    "Panipat":{lat:29.3909,lon:76.9635},"Rohtak":{lat:28.8955,lon:76.5757},"Sirsa":{lat:29.5330,lon:75.0270},
    "Sonipat":{lat:28.9928,lon:77.0200},"Yamunanagar":{lat:30.1295,lon:77.2674}
  }},
  "Himachal Pradesh": { districts: {
    "Bilaspur":{lat:31.3370,lon:76.7550},"Chamba":{lat:32.5530,lon:76.1240},"Hamirpur":{lat:31.6840,lon:76.5210},
    "Kangra":{lat:32.1000,lon:76.2670},"Kinnaur":{lat:31.5900,lon:78.1680},"Kullu":{lat:31.9579,lon:77.1093},
    "Lahaul and Spiti":{lat:32.5700,lon:77.4250},"Mandi":{lat:31.7080,lon:76.9320},"Shimla":{lat:31.1048,lon:77.1734},
    "Sirmaur":{lat:30.5600,lon:77.3760},"Solan":{lat:30.9045,lon:77.0967},"Una":{lat:31.4680,lon:76.2700}
  }},
  "Jharkhand": { districts: {
    "Bokaro":{lat:23.6693,lon:86.1511},"Dhanbad":{lat:23.7957,lon:86.4304},"Dumka":{lat:24.2690,lon:87.2470},
    "East Singhbhum":{lat:22.8046,lon:85.8312},"Giridih":{lat:24.1870,lon:86.2990},"Hazaribagh":{lat:23.9965,lon:85.3635},
    "Jamshedpur":{lat:22.8046,lon:86.1944},"Koderma":{lat:24.4640,lon:85.5960},"Latehar":{lat:23.7450,lon:84.5030},
    "Lohardaga":{lat:23.4340,lon:84.6820},"Palamu":{lat:24.0290,lon:84.0860},"Ramgarh":{lat:23.6310,lon:85.5070},
    "Ranchi":{lat:23.3441,lon:85.3096},"Sahibganj":{lat:25.2410,lon:87.6740},"West Singhbhum":{lat:22.1517,lon:85.1980}
  }},
  "Karnataka": { districts: {
    "Bagalkot":{lat:16.1692,lon:75.6963},"Ballari":{lat:15.1394,lon:76.9214},"Belagavi":{lat:15.8497,lon:74.4977},
    "Bengaluru Rural":{lat:13.2124,lon:77.4998},"Bengaluru Urban":{lat:12.9716,lon:77.5946},"Bidar":{lat:17.9140,lon:77.5197},
    "Chamarajanagar":{lat:11.9261,lon:76.9437},"Chikkamagaluru":{lat:13.3161,lon:75.7720},
    "Chitradurga":{lat:14.2251,lon:76.3980},"Dakshina Kannada":{lat:12.8438,lon:75.2479},"Davanagere":{lat:14.4644,lon:75.9218},
    "Dharwad":{lat:15.4589,lon:75.0078},"Gadag":{lat:15.4166,lon:75.6338},"Hassan":{lat:13.0034,lon:76.0994},
    "Haveri":{lat:14.7939,lon:75.3996},"Kalaburagi":{lat:17.3297,lon:76.8343},"Kodagu":{lat:12.4244,lon:75.7382},
    "Kolar":{lat:13.1360,lon:78.1294},"Koppal":{lat:15.3510,lon:76.1548},"Mandya":{lat:12.5218,lon:76.8951},
    "Mysuru":{lat:12.2958,lon:76.6394},"Raichur":{lat:16.2076,lon:77.3463},"Ramanagara":{lat:12.7159,lon:77.2819},
    "Shivamogga":{lat:13.9299,lon:75.5681},"Tumkur":{lat:13.3379,lon:77.1173},"Udupi":{lat:13.3409,lon:74.7421},
    "Uttara Kannada":{lat:14.8060,lon:74.9904},"Vijayapura":{lat:16.8302,lon:75.7100},"Yadgir":{lat:16.7730,lon:77.1380}
  }},
  "Kerala": { districts: {
    "Alappuzha":{lat:9.4981,lon:76.3388},"Ernakulam":{lat:9.9816,lon:76.2999},"Idukki":{lat:9.9189,lon:77.1025},
    "Kannur":{lat:11.8745,lon:75.3704},"Kasaragod":{lat:12.4996,lon:74.9869},"Kollam":{lat:8.8932,lon:76.6141},
    "Kottayam":{lat:9.5916,lon:76.5222},"Kozhikode":{lat:11.2588,lon:75.7804},"Malappuram":{lat:11.0510,lon:76.0710},
    "Palakkad":{lat:10.7867,lon:76.6548},"Pathanamthitta":{lat:9.2648,lon:76.7870},"Thiruvananthapuram":{lat:8.5241,lon:76.9366},
    "Thrissur":{lat:10.5276,lon:76.2144},"Wayanad":{lat:11.6854,lon:76.1320}
  }},
  "Madhya Pradesh": { districts: {
    "Bhopal":{lat:23.2599,lon:77.4126},"Indore":{lat:22.7196,lon:75.8577},"Jabalpur":{lat:23.1815,lon:79.9864},
    "Gwalior":{lat:26.2183,lon:78.1828},"Ujjain":{lat:23.1765,lon:75.7885},"Sagar":{lat:23.8388,lon:78.7378},
    "Satna":{lat:24.5740,lon:80.8330},"Rewa":{lat:24.5362,lon:81.2999},"Vidisha":{lat:23.5254,lon:77.8062},
    "Dewas":{lat:22.9623,lon:76.0545},"Dhar":{lat:22.5987,lon:75.2977},"Khandwa":{lat:21.8255,lon:76.3525},
    "Khargone":{lat:21.8235,lon:75.6072},"Burhanpur":{lat:21.3128,lon:76.2296},"Chhindwara":{lat:22.0574,lon:78.9382},
    "Hoshangabad":{lat:22.7528,lon:77.7280},"Narsinghpur":{lat:22.9490,lon:79.1930},"Seoni":{lat:22.0867,lon:79.5400},
    "Mandla":{lat:22.5990,lon:80.3780},"Balaghat":{lat:21.8133,lon:80.1863},"Morena":{lat:26.4948,lon:77.9827},
    "Bhind":{lat:26.5610,lon:78.7860},"Shivpuri":{lat:25.4390,lon:77.6600},"Datia":{lat:25.6700,lon:78.4560},
    "Tikamgarh":{lat:24.7440,lon:78.8290},"Chhatarpur":{lat:24.9198,lon:79.5946},"Panna":{lat:24.7180,lon:80.1880},
    "Damoh":{lat:23.8320,lon:79.4420},"Katni":{lat:23.8350,lon:80.4030},"Shahdol":{lat:23.2979,lon:81.3584},
    "Singrauli":{lat:24.1997,lon:82.6661},"Sidhi":{lat:24.4160,lon:81.8770},"Ratlam":{lat:23.3321,lon:75.0367},
    "Mandsaur":{lat:24.0764,lon:75.0714},"Neemuch":{lat:24.4768,lon:74.8696},"Jhabua":{lat:22.7681,lon:74.5943},
    "Betul":{lat:21.9092,lon:77.8945},"Harda":{lat:22.3390,lon:77.1030},"Rajgarh":{lat:23.6450,lon:76.7270},
    "Shajapur":{lat:23.4294,lon:76.2795},"Guna":{lat:24.6477,lon:77.3119},"Sehore":{lat:23.2038,lon:77.0847}
  }},
  "Maharashtra": { districts: {
    "Ahmednagar":{lat:19.0952,lon:74.7480},"Akola":{lat:20.7002,lon:77.0082},"Amravati":{lat:20.9374,lon:77.7796},
    "Aurangabad":{lat:19.8762,lon:75.3433},"Beed":{lat:18.9891,lon:75.7603},"Bhandara":{lat:21.1673,lon:79.6477},
    "Buldhana":{lat:20.5292,lon:76.1842},"Chandrapur":{lat:19.9615,lon:79.2961},"Dhule":{lat:20.9042,lon:74.7749},
    "Gadchiroli":{lat:19.9667,lon:79.9983},"Gondia":{lat:21.4623,lon:80.1967},"Jalgaon":{lat:21.0077,lon:75.5626},
    "Jalna":{lat:19.8347,lon:75.8816},"Kolhapur":{lat:16.7050,lon:74.2433},"Latur":{lat:18.4088,lon:76.5604},
    "Mumbai City":{lat:18.9667,lon:72.8333},"Mumbai Suburban":{lat:19.0760,lon:72.8777},"Nagpur":{lat:21.1458,lon:79.0882},
    "Nanded":{lat:19.1383,lon:77.3210},"Nashik":{lat:20.0059,lon:73.7898},"Osmanabad":{lat:18.1862,lon:76.0547},
    "Palghar":{lat:19.6970,lon:72.7652},"Parbhani":{lat:19.2704,lon:76.7748},"Pune":{lat:18.5204,lon:73.8567},
    "Raigad":{lat:18.5109,lon:73.1892},"Ratnagiri":{lat:17.0005,lon:73.3002},"Sangli":{lat:16.8524,lon:74.5815},
    "Satara":{lat:17.6805,lon:74.0183},"Solapur":{lat:17.6599,lon:75.9064},"Thane":{lat:19.2183,lon:72.9781},
    "Wardha":{lat:20.7453,lon:78.6022},"Yavatmal":{lat:20.3888,lon:78.1204}
  }},
  "Manipur": { districts: {
    "Bishnupur":{lat:24.6290,lon:93.7660},"Churachandpur":{lat:24.3337,lon:93.6773},
    "Imphal East":{lat:24.8074,lon:93.9384},"Imphal West":{lat:24.7998,lon:93.8941},
    "Senapati":{lat:25.2670,lon:94.0190},"Thoubal":{lat:24.6380,lon:94.0200},"Ukhrul":{lat:25.1250,lon:94.3600}
  }},
  "Meghalaya": { districts: {
    "East Garo Hills":{lat:25.5170,lon:90.6570},"East Khasi Hills":{lat:25.5788,lon:91.8933},
    "North Garo Hills":{lat:25.8610,lon:90.4380},"Ri Bhoi":{lat:25.9060,lon:92.0370},
    "South Garo Hills":{lat:25.1870,lon:90.4820},"West Garo Hills":{lat:25.5220,lon:90.2130},
    "West Khasi Hills":{lat:25.5260,lon:91.2520}
  }},
  "Mizoram": { districts: {
    "Aizawl":{lat:23.7271,lon:92.7176},"Champhai":{lat:23.4600,lon:93.3220},"Kolasib":{lat:24.2260,lon:92.6780},
    "Lawngtlai":{lat:22.5260,lon:92.9040},"Lunglei":{lat:22.8870,lon:92.7440},"Serchhip":{lat:23.3020,lon:92.8470}
  }},
  "Nagaland": { districts: {
    "Dimapur":{lat:25.9007,lon:93.7279},"Kohima":{lat:25.6751,lon:94.1086},"Mokokchung":{lat:26.3240,lon:94.5150},
    "Mon":{lat:26.7200,lon:95.0410},"Phek":{lat:25.6640,lon:94.4480},"Tuensang":{lat:26.2720,lon:94.8240},
    "Wokha":{lat:26.1010,lon:94.2660},"Zunheboto":{lat:25.9980,lon:94.5170}
  }},
  "Odisha": { districts: {
    "Angul":{lat:20.8404,lon:85.1013},"Balangir":{lat:20.7050,lon:83.4882},"Balasore":{lat:21.4942,lon:86.9335},
    "Bargarh":{lat:21.3339,lon:83.6189},"Bhadrak":{lat:21.0586,lon:86.4985},"Cuttack":{lat:20.4625,lon:85.8830},
    "Dhenkanal":{lat:20.6572,lon:85.5967},"Ganjam":{lat:19.3868,lon:84.6920},"Jagatsinghpur":{lat:20.2558,lon:86.1697},
    "Jajpur":{lat:20.8405,lon:86.3350},"Jharsuguda":{lat:21.8550,lon:84.0063},"Kalahandi":{lat:19.9134,lon:83.1729},
    "Kendrapara":{lat:20.4980,lon:86.4230},"Khurda":{lat:20.1820,lon:85.6140},"Koraput":{lat:18.8122,lon:82.7126},
    "Mayurbhanj":{lat:21.9280,lon:86.7290},"Nayagarh":{lat:20.1246,lon:85.0966},"Puri":{lat:19.8135,lon:85.8312},
    "Rayagada":{lat:19.1680,lon:83.4160},"Sambalpur":{lat:21.4669,lon:83.9756},"Sundargarh":{lat:22.1168,lon:84.0290}
  }},
  "Punjab": { districts: {
    "Amritsar":{lat:31.6340,lon:74.8723},"Barnala":{lat:30.3780,lon:75.5454},"Bathinda":{lat:30.2110,lon:74.9455},
    "Faridkot":{lat:30.6740,lon:74.7580},"Ferozepur":{lat:30.9353,lon:74.6124},"Gurdaspur":{lat:32.0393,lon:75.4052},
    "Hoshiarpur":{lat:31.5143,lon:75.9115},"Jalandhar":{lat:31.3260,lon:75.5762},"Kapurthala":{lat:31.3793,lon:75.3878},
    "Ludhiana":{lat:30.9010,lon:75.8573},"Mansa":{lat:29.9881,lon:75.3934},"Moga":{lat:30.8128,lon:75.1706},
    "Mohali":{lat:30.7046,lon:76.7179},"Muktsar":{lat:30.4749,lon:74.5158},"Pathankot":{lat:32.2743,lon:75.6516},
    "Patiala":{lat:30.3398,lon:76.3869},"Rupnagar":{lat:30.9652,lon:76.5259},"Sangrur":{lat:30.2444,lon:75.8419},
    "Tarn Taran":{lat:31.4512,lon:74.9279}
  }},
  "Rajasthan": { districts: {
    "Ajmer":{lat:26.4499,lon:74.6399},"Alwar":{lat:27.5530,lon:76.6346},"Banswara":{lat:23.5463,lon:74.4418},
    "Barmer":{lat:25.7521,lon:71.3967},"Bharatpur":{lat:27.2152,lon:77.5030},"Bhilwara":{lat:25.3467,lon:74.6313},
    "Bikaner":{lat:28.0229,lon:73.3119},"Bundi":{lat:25.4360,lon:75.6490},"Chittorgarh":{lat:24.8887,lon:74.6269},
    "Churu":{lat:28.2970,lon:74.9583},"Dausa":{lat:26.8890,lon:76.3340},"Dholpur":{lat:26.7038,lon:77.8924},
    "Dungarpur":{lat:23.8439,lon:73.7145},"Hanumangarh":{lat:29.5788,lon:74.3286},"Jaipur":{lat:26.9124,lon:75.7873},
    "Jaisalmer":{lat:26.9157,lon:70.9083},"Jalore":{lat:25.3460,lon:72.6142},"Jhalawar":{lat:24.5977,lon:76.1639},
    "Jhunjhunu":{lat:28.1240,lon:75.3978},"Jodhpur":{lat:26.2389,lon:73.0243},"Karauli":{lat:26.4985,lon:77.0193},
    "Kota":{lat:25.2138,lon:75.8648},"Nagaur":{lat:27.2029,lon:73.7338},"Pali":{lat:25.7712,lon:73.3234},
    "Pratapgarh":{lat:24.0337,lon:74.7788},"Rajsamand":{lat:25.0730,lon:73.8825},"Sawai Madhopur":{lat:26.0165,lon:76.3538},
    "Sikar":{lat:27.6167,lon:75.1399},"Sirohi":{lat:24.8853,lon:72.8618},"Sri Ganganagar":{lat:29.9038,lon:73.8772},
    "Tonk":{lat:26.1663,lon:75.7886},"Udaipur":{lat:24.5854,lon:73.7125}
  }},
  "Sikkim": { districts: {
    "East Sikkim":{lat:27.3314,lon:88.6138},"North Sikkim":{lat:27.9833,lon:88.5000},
    "South Sikkim":{lat:27.1410,lon:88.4410},"West Sikkim":{lat:27.2960,lon:88.1760}
  }},
  "Tamil Nadu": { districts: {
    "Chennai":{lat:13.0827,lon:80.2707},"Coimbatore":{lat:11.0168,lon:76.9558},"Cuddalore":{lat:11.7480,lon:79.7680},
    "Dharmapuri":{lat:12.1281,lon:78.1594},"Dindigul":{lat:10.3624,lon:77.9695},"Erode":{lat:11.3410,lon:77.7172},
    "Kanchipuram":{lat:12.8185,lon:79.6947},"Kanyakumari":{lat:8.0883,lon:77.5385},"Karur":{lat:10.9601,lon:78.0766},
    "Krishnagiri":{lat:12.5185,lon:78.2137},"Madurai":{lat:9.9252,lon:78.1198},"Nagapattinam":{lat:10.7672,lon:79.8449},
    "Namakkal":{lat:11.2200,lon:78.1675},"Nilgiris":{lat:11.4902,lon:76.7344},"Perambalur":{lat:11.2327,lon:78.8800},
    "Pudukkottai":{lat:10.3797,lon:78.8203},"Ramanathapuram":{lat:9.3762,lon:78.8307},"Salem":{lat:11.6643,lon:78.1460},
    "Sivaganga":{lat:9.8401,lon:78.4823},"Thanjavur":{lat:10.7870,lon:79.1378},"Theni":{lat:10.0104,lon:77.4765},
    "Thoothukudi":{lat:8.7642,lon:78.1348},"Tiruchirappalli":{lat:10.7905,lon:78.7047},"Tirunelveli":{lat:8.7139,lon:77.7567},
    "Tiruppur":{lat:11.1085,lon:77.3411},"Tiruvallur":{lat:13.1427,lon:79.9142},"Tiruvannamalai":{lat:12.2253,lon:79.0747},
    "Vellore":{lat:12.9165,lon:79.1325},"Viluppuram":{lat:11.9401,lon:79.4861},"Virudhunagar":{lat:9.5681,lon:77.9624}
  }},
  "Telangana": { districts: {
    "Adilabad":{lat:19.6640,lon:78.5320},"Hyderabad":{lat:17.3850,lon:78.4867},"Jagtial":{lat:18.7940,lon:78.9160},
    "Karimnagar":{lat:18.4386,lon:79.1288},"Khammam":{lat:17.2473,lon:80.1514},"Mahabubnagar":{lat:16.7448,lon:77.9843},
    "Mancherial":{lat:18.8690,lon:79.4580},"Medak":{lat:18.0560,lon:78.2640},"Nalgonda":{lat:17.0575,lon:79.2667},
    "Nizamabad":{lat:18.6725,lon:78.0941},"Rangareddy":{lat:17.3268,lon:78.3300},"Sangareddy":{lat:17.6240,lon:78.0860},
    "Warangal Urban":{lat:17.9689,lon:79.5941},"Warangal Rural":{lat:18.0010,lon:79.5880}
  }},
  "Tripura": { districts: {
    "Dhalai":{lat:24.0653,lon:91.8870},"Gomati":{lat:23.5430,lon:91.7940},"Khowai":{lat:24.0620,lon:91.6000},
    "North Tripura":{lat:24.3530,lon:92.0070},"South Tripura":{lat:23.2320,lon:91.6180},"West Tripura":{lat:23.8315,lon:91.2868}
  }},
  "Uttar Pradesh": { districts: {
    "Agra":{lat:27.1767,lon:78.0081},"Aligarh":{lat:27.8974,lon:78.0880},"Ayodhya":{lat:26.7922,lon:82.1998},
    "Azamgarh":{lat:26.0680,lon:83.1840},"Bahraich":{lat:27.5750,lon:81.5990},"Ballia":{lat:25.7596,lon:84.1476},
    "Bareilly":{lat:28.3670,lon:79.4304},"Basti":{lat:26.8000,lon:82.7290},"Bijnor":{lat:29.3720,lon:78.1350},
    "Bulandshahr":{lat:28.4110,lon:77.8480},"Chitrakoot":{lat:25.1893,lon:80.8979},"Deoria":{lat:26.4990,lon:83.7750},
    "Etawah":{lat:26.7853,lon:79.0198},"Farrukhabad":{lat:27.3920,lon:79.5800},"Fatehpur":{lat:25.9290,lon:80.8130},
    "Firozabad":{lat:27.1520,lon:78.3950},"Gautam Buddha Nagar":{lat:28.5730,lon:77.3210},"Ghaziabad":{lat:28.6692,lon:77.4538},
    "Ghazipur":{lat:25.5780,lon:83.5750},"Gonda":{lat:27.1330,lon:81.9660},"Gorakhpur":{lat:26.7606,lon:83.3732},
    "Hardoi":{lat:27.3970,lon:80.1330},"Hapur":{lat:28.7310,lon:77.7760},"Jhansi":{lat:25.4484,lon:78.5685},
    "Kanpur":{lat:26.4499,lon:80.3319},"Kushinagar":{lat:26.7400,lon:83.8890},"Lakhimpur Kheri":{lat:27.9464,lon:80.7760},
    "Lucknow":{lat:26.8467,lon:80.9462},"Mathura":{lat:27.4924,lon:77.6737},"Mau":{lat:25.9380,lon:83.5580},
    "Meerut":{lat:28.9845,lon:77.7064},"Mirzapur":{lat:25.1459,lon:82.5685},"Moradabad":{lat:28.8386,lon:78.7733},
    "Muzaffarnagar":{lat:29.4727,lon:77.7085},"Prayagraj":{lat:25.4358,lon:81.8463},"Raebareli":{lat:26.2317,lon:81.2291},
    "Saharanpur":{lat:29.9680,lon:77.5453},"Shahjahanpur":{lat:27.8817,lon:79.9049},"Sitapur":{lat:27.5600,lon:80.6810},
    "Sultanpur":{lat:26.2634,lon:82.0782},"Unnao":{lat:26.5490,lon:80.4877},"Varanasi":{lat:25.3176,lon:82.9739}
  }},
  "Uttarakhand": { districts: {
    "Almora":{lat:29.5971,lon:79.6591},"Bageshwar":{lat:29.8360,lon:79.7700},"Chamoli":{lat:30.4046,lon:79.3187},
    "Champawat":{lat:29.3325,lon:80.0906},"Dehradun":{lat:30.3165,lon:78.0322},"Haridwar":{lat:29.9457,lon:78.1642},
    "Nainital":{lat:29.3919,lon:79.4542},"Pauri Garhwal":{lat:30.1490,lon:78.7750},"Pithoragarh":{lat:29.5809,lon:80.2181},
    "Rudraprayag":{lat:30.2852,lon:78.9815},"Tehri Garhwal":{lat:30.3780,lon:78.4800},"Udham Singh Nagar":{lat:29.0000,lon:79.5000},
    "Uttarkashi":{lat:30.7268,lon:78.4354}
  }},
  "West Bengal": { districts: {
    "Alipurduar":{lat:26.4890,lon:89.5270},"Bankura":{lat:23.2324,lon:87.0753},"Birbhum":{lat:23.8980,lon:87.5302},
    "Cooch Behar":{lat:26.3244,lon:89.4457},"Darjeeling":{lat:27.0360,lon:88.2627},"Hooghly":{lat:22.8958,lon:88.3952},
    "Howrah":{lat:22.5958,lon:88.2636},"Jalpaiguri":{lat:26.5440,lon:88.7180},"Kolkata":{lat:22.5726,lon:88.3639},
    "Malda":{lat:25.0108,lon:88.1417},"Murshidabad":{lat:24.1856,lon:88.2754},"Nadia":{lat:23.4694,lon:88.5586},
    "North 24 Parganas":{lat:22.8553,lon:88.7235},"Paschim Medinipur":{lat:22.4232,lon:87.3199},
    "Purba Medinipur":{lat:22.1851,lon:87.7155},"Purulia":{lat:23.3311,lon:86.3645},
    "South 24 Parganas":{lat:22.1451,lon:88.4678},"Uttar Dinajpur":{lat:25.6200,lon:87.9200}
  }},
  "Delhi": { districts: {
    "Central Delhi":{lat:28.6508,lon:77.2167},"East Delhi":{lat:28.6604,lon:77.2961},"New Delhi":{lat:28.6139,lon:77.2090},
    "North Delhi":{lat:28.7041,lon:77.1025},"North East Delhi":{lat:28.6936,lon:77.2846},"North West Delhi":{lat:28.7085,lon:77.0884},
    "Shahdara":{lat:28.6710,lon:77.2894},"South Delhi":{lat:28.5245,lon:77.2066},"South East Delhi":{lat:28.5740,lon:77.2987},
    "South West Delhi":{lat:28.5678,lon:77.0577},"West Delhi":{lat:28.6440,lon:77.0912}
  }},
  "Jammu & Kashmir": { districts: {
    "Anantnag":{lat:33.7313,lon:75.1572},"Baramulla":{lat:34.2097,lon:74.3421},"Doda":{lat:33.1493,lon:75.5499},
    "Ganderbal":{lat:34.2280,lon:74.7803},"Jammu":{lat:32.7266,lon:74.8570},"Kathua":{lat:32.3849,lon:75.5180},
    "Kishtwar":{lat:33.3130,lon:75.7685},"Kulgam":{lat:33.6450,lon:75.0182},"Kupwara":{lat:34.5221,lon:74.2593},
    "Poonch":{lat:33.7720,lon:74.0950},"Pulwama":{lat:33.8740,lon:74.8985},"Rajouri":{lat:33.3790,lon:74.2990},
    "Reasi":{lat:33.0800,lon:74.8350},"Samba":{lat:32.5660,lon:75.1180},"Shopian":{lat:33.7167,lon:74.8333},
    "Srinagar":{lat:34.0837,lon:74.7973},"Udhampur":{lat:32.9200,lon:75.1350}
  }},
  "Ladakh": { districts: {
    "Kargil":{lat:34.5636,lon:76.1323},"Leh":{lat:34.1526,lon:77.5771}
  }}
};

// ─────────────────────────────────────────────────────
// 2. DEFAULT LOCATION
// ─────────────────────────────────────────────────────
let currentLoc = { state:'Gujarat', district:'Ahmedabad', lat:23.0225, lon:72.5714 };

// ─────────────────────────────────────────────────────
// 3. THREE.JS SKY ENGINE — moving Sun / Moon + particles
// ─────────────────────────────────────────────────────
const Sky = (() => {
  const canvas = document.getElementById('sky-canvas');
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: false });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));

  const scene  = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(75, innerWidth/innerHeight, 0.1, 1000);
  camera.position.z = 50;

  // Sky sphere
  const skyGeo = new THREE.SphereGeometry(400, 24, 24);
  const skyMat = new THREE.MeshBasicMaterial({ color: 0x050a18, side: THREE.BackSide });
  const skyMesh = new THREE.Mesh(skyGeo, skyMat);
  scene.add(skyMesh);

  // Stars
  const starGeo = new THREE.BufferGeometry();
  const starCount = 1400;
  const starPos = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount * 3; i++) starPos[i] = (Math.random() - 0.5) * 600;
  starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
  const starMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.5, transparent: true, opacity: 0 });
  const stars = new THREE.Points(starGeo, starMat);
  scene.add(stars);

  // Clouds
  const makeCloudTex = () => {
    const c = document.createElement('canvas'); c.width = 64; c.height = 64;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(32,32,0,32,32,32);
    g.addColorStop(0,'rgba(255,255,255,0.85)');
    g.addColorStop(0.5,'rgba(255,255,255,0.25)');
    g.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle = g; ctx.fillRect(0,0,64,64);
    return new THREE.CanvasTexture(c);
  };
  const cloudTex = makeCloudTex();
  const clouds = [];
  for (let i = 0; i < 18; i++) {
    const mat = new THREE.SpriteMaterial({ map: cloudTex, transparent: true, opacity: 0, color: 0xffffff });
    const s = new THREE.Sprite(mat);
    s.scale.set(50 + Math.random()*40, 30 + Math.random()*20, 1);
    s.position.set((Math.random()-.5)*280, Math.random()*30 - 5, (Math.random()-.5)*140);
    scene.add(s); clouds.push(s);
  }

  // Rain
  const rainGeo = new THREE.BufferGeometry();
  const rainCount = 3000;
  const rainPos = new Float32Array(rainCount * 3);
  for (let i = 0; i < rainCount; i++) {
    rainPos[i*3]   = (Math.random()-.5)*200;
    rainPos[i*3+1] = (Math.random()-.5)*200;
    rainPos[i*3+2] = (Math.random()-.5)*100;
  }
  rainGeo.setAttribute('position', new THREE.BufferAttribute(rainPos, 3));
  const rainMat = new THREE.PointsMaterial({ color: 0x8ab4d4, size: 1.5, transparent: true, opacity: 0 });
  const rain = new THREE.Points(rainGeo, rainMat);
  scene.add(rain);

  // SUN — glowing sphere + halo
  const sunGroup = new THREE.Group(); scene.add(sunGroup);
  const sunMesh = new THREE.Mesh(
    new THREE.SphereGeometry(3.2, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xffd87a })
  );
  const haloMesh = new THREE.Mesh(
    new THREE.SphereGeometry(5.5, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xffad30, transparent: true, opacity: 0.18 })
  );
  const haloMesh2 = new THREE.Mesh(
    new THREE.SphereGeometry(8, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xff8c00, transparent: true, opacity: 0.07 })
  );
  sunGroup.add(sunMesh, haloMesh, haloMesh2);
  const sunLight = new THREE.PointLight(0xffd87a, 2, 200); sunGroup.add(sunLight);

  // MOON — sphere with crater-like texture
  const moonGroup = new THREE.Group(); scene.add(moonGroup);
  const moonTex = (() => {
    const c = document.createElement('canvas'); c.width = 128; c.height = 128;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#c8c8d8'; ctx.fillRect(0,0,128,128);
    [
      [30,40,12],[70,20,8],[90,70,15],[50,90,6],[20,80,9],[100,50,11]
    ].forEach(([x,y,r]) => {
      const g = ctx.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,'rgba(100,100,120,0.5)');
      g.addColorStop(1,'rgba(200,200,216,0)');
      ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
    });
    return new THREE.CanvasTexture(c);
  })();
  const moonMesh = new THREE.Mesh(
    new THREE.SphereGeometry(2.4, 16, 16),
    new THREE.MeshLambertMaterial({ map: moonTex, color: 0xd8d8f0 })
  );
  const moonGlow = new THREE.Mesh(
    new THREE.SphereGeometry(3.8, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0x7090d0, transparent: true, opacity: 0.1 })
  );
  const moonLight = new THREE.PointLight(0x6080c0, 1.2, 150);
  moonGroup.add(moonMesh, moonGlow, moonLight);
  const ambientLight = new THREE.AmbientLight(0x202040, 1);
  scene.add(ambientLight);

  // Resize
  const resize = () => {
    renderer.setSize(innerWidth, innerHeight);
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
  };
  resize();
  window.addEventListener('resize', resize);

  // State
  let _isDay = true, _weatherCode = 0;
  let _sunriseH = 6, _sunsetH = 18;
  let mouseX = 0, mouseY = 0;
  document.addEventListener('mousemove', e => {
    mouseX = (e.clientX / innerWidth  - 0.5) * 0.008;
    mouseY = (e.clientY / innerHeight - 0.5) * 0.006;
  });

  const clock = new THREE.Clock();

  function getSunPosition(hour, sunrise, sunset) {
    // Arc from sunrise to sunset: angle 0 at sunrise, π at sunset
    const t = Math.max(0, Math.min(1, (hour - sunrise) / (sunset - sunrise)));
    const angle = t * Math.PI;
    const radius = 38;
    return {
      x: radius * Math.cos(Math.PI - angle),
      y: radius * Math.sin(angle) * 0.65 - 4,
      z: -30
    };
  }

  function getMoonPosition(hour, sunrise, sunset) {
    // Night arc from sunset to sunrise next day
    const dayLen = sunset - sunrise;
    const nightLen = 24 - dayLen;
    let t;
    if (hour >= sunset) t = (hour - sunset) / nightLen;
    else t = (hour + (24 - sunset)) / nightLen;
    t = Math.max(0, Math.min(1, t));
    const angle = t * Math.PI;
    const radius = 35;
    return {
      x: radius * Math.cos(Math.PI - angle),
      y: radius * Math.sin(angle) * 0.55 - 2,
      z: -28
    };
  }

  function setSkyColor(code, isDay) {
    let col;
    if (code >= 95) col = 0x0a0615;
    else if (code >= 50) col = isDay ? 0x1a2535 : 0x080c14;
    else if (code >= 3)  col = isDay ? 0x2a3a50 : 0x0c1020;
    else if (isDay)      col = 0x1a4a8a;
    else                 col = 0x030812;
    const target = new THREE.Color(col);
    skyMesh.material.color.lerp(target, 0.04);
    scene.fog = new THREE.FogExp2(col, 0.0015);
  }

  function update(code, isDay, sunriseH, sunsetH) {
    _isDay = isDay; _weatherCode = code; _sunriseH = sunriseH; _sunsetH = sunsetH;
    // Cloud opacity by code
    const cloudOp = code === 0 ? 0 : code < 3 ? 0.2 : code < 50 ? 0.55 : 0.75;
    clouds.forEach(c => c.material.opacity = cloudOp);
    // Rain
    rainMat.opacity = (code >= 50 && code < 80) ? 0.55 : code >= 80 ? 0.75 : 0;
    // Stars
    starMat.opacity = (!isDay && code < 3) ? 0.85 : 0;
  }

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    const now = new Date();
    const hour = now.getHours() + now.getMinutes()/60;

    // Parallax
    camera.position.x += (mouseX*14 - camera.position.x)*0.03;
    camera.position.y += (-mouseY*10 - camera.position.y)*0.03;
    camera.lookAt(0,0,0);

    // Sun/Moon positions
    const sp = getSunPosition(hour, _sunriseH, _sunsetH);
    const mp = getMoonPosition(hour, _sunriseH, _sunsetH);
    sunGroup.position.set(sp.x, sp.y, sp.z);
    moonGroup.position.set(mp.x, mp.y, mp.z);

    // Halo pulse
    haloMesh.material.opacity  = 0.12 + 0.06*Math.sin(t*1.5);
    haloMesh2.material.opacity = 0.05 + 0.03*Math.sin(t*1.1);

    // Sun visible only in day, moon only at night
    sunGroup.visible  = _isDay && _weatherCode < 3;
    moonGroup.visible = !_isDay;

    // Moon rotation
    moonMesh.rotation.y = t * 0.1;

    // Cloud drift
    clouds.forEach((c, i) => { c.position.x += 0.012; if(c.position.x > 140) c.position.x = -140; });

    // Rain fall
    if (rainMat.opacity > 0) {
      const arr = rainGeo.attributes.position.array;
      for (let i = 0; i < rainCount; i++) { arr[i*3+1] -= 0.8; if(arr[i*3+1]<-60) arr[i*3+1]=60; }
      rainGeo.attributes.position.needsUpdate = true;
    }

    // Star twinkle
    starMat.opacity = starMat.opacity > 0 ? 0.6 + 0.25*Math.sin(t*0.7) : 0;

    setSkyColor(_weatherCode, _isDay);
    renderer.render(scene, camera);
  }

  animate();
  return { update };
})();

// ─────────────────────────────────────────────────────
// 4. WEATHER HELPERS
// ─────────────────────────────────────────────────────
const ICONS = {
  0:  { em:'☀',  label:'Clear Sky' },
  1:  { em:'🌤', label:'Mainly Clear' },
  2:  { em:'⛅', label:'Partly Cloudy' },
  3:  { em:'☁',  label:'Overcast' },
  45: { em:'🌫', label:'Foggy' },
  48: { em:'🌫', label:'Icy Fog' },
  51: { em:'🌦', label:'Light Drizzle' },
  53: { em:'🌦', label:'Drizzle' },
  55: { em:'🌧', label:'Heavy Drizzle' },
  61: { em:'🌧', label:'Light Rain' },
  63: { em:'🌧', label:'Moderate Rain' },
  65: { em:'🌧', label:'Heavy Rain' },
  71: { em:'❄',  label:'Light Snow' },
  73: { em:'❄',  label:'Moderate Snow' },
  75: { em:'❄',  label:'Heavy Snow' },
  77: { em:'🌨', label:'Snow Grains' },
  80: { em:'🌦', label:'Rain Showers' },
  81: { em:'🌧', label:'Showers' },
  82: { em:'⛈',  label:'Violent Showers' },
  85: { em:'🌨', label:'Snow Showers' },
  86: { em:'🌨', label:'Heavy Snow Showers' },
  95: { em:'⛈',  label:'Thunderstorm' },
  96: { em:'⛈',  label:'Thunderstorm & Hail' },
  99: { em:'⛈',  label:'Severe Thunderstorm' }
};

function getW(code) { return ICONS[code] || { em:'🌡', label:'Variable' }; }

function fmtTime(iso) {
  if (!iso) return '--:--';
  const d = new Date(iso);
  return d.toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit', hour12:true });
}

// ─────────────────────────────────────────────────────
// 5. DAYLIGHT ARC CANVAS
// ─────────────────────────────────────────────────────
function drawDaylightArc(sunriseH, sunsetH) {
  const canvas = document.getElementById('daylight-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);

  const cx = W/2, cy = H - 14, rx = W/2 - 10, ry = H - 20;
  const toAngle = h => Math.PI - (h / 24) * Math.PI * 2;
  const now = new Date();
  const nowH = now.getHours() + now.getMinutes()/60;

  // Background arc
  ctx.beginPath();
  ctx.arc(cx, cy, rx, Math.PI, 0, false);
  ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 3; ctx.stroke();

  // Day arc
  const aStart = toAngle(sunriseH);
  const aEnd   = toAngle(sunsetH);
  const grad = ctx.createLinearGradient(0, 0, W, 0);
  grad.addColorStop(0, '#ff9f43'); grad.addColorStop(1, '#ffd166');
  ctx.beginPath();
  ctx.arc(cx, cy, rx, aStart, aEnd, false);
  ctx.strokeStyle = grad; ctx.lineWidth = 3; ctx.stroke();

  // Current position dot
  const nowAngle = toAngle(nowH);
  const dotX = cx + rx * Math.cos(nowAngle);
  const dotY = cy + ry * Math.sin(nowAngle) * (H - 20)/(rx) * 0.5;
  ctx.beginPath();
  ctx.arc(cx + rx*Math.cos(nowAngle), cy - rx*Math.sin(nowAngle)*0.65, 5, 0, Math.PI*2);
  ctx.fillStyle = (nowH >= sunriseH && nowH <= sunsetH) ? '#ffd166' : '#7090d0';
  ctx.fill();

  // Labels
  ctx.fillStyle = 'rgba(238,234,242,0.5)';
  ctx.font = '9px JetBrains Mono, monospace';
  ctx.textAlign = 'left';  ctx.fillText(`${Math.floor(sunriseH)}:${String(Math.round((sunriseH%1)*60)).padStart(2,'0')}`, 4, H-2);
  ctx.textAlign = 'right'; ctx.fillText(`${Math.floor(sunsetH)}:${String(Math.round((sunsetH%1)*60)).padStart(2,'0')}`, W-4, H-2);

  // Day length
  const dayMins = Math.round((sunsetH - sunriseH) * 60);
  document.getElementById('daylight-info').textContent = `Day length: ${Math.floor(dayMins/60)}h ${dayMins%60}m`;
}

// ─────────────────────────────────────────────────────
// 6. MAIN UI UPDATER
// ─────────────────────────────────────────────────────
function updateUI(data, district, state) {
  const cur    = data.current_weather;
  const daily  = data.daily;
  const hourly = data.hourly;
  const w      = getW(cur.weathercode);

  // Location
  document.getElementById('ui-district').textContent = district;
  document.getElementById('ui-state').textContent    = state;

  // Hero
  document.getElementById('hero-icon').textContent  = w.em;
  document.getElementById('temp').textContent        = Math.round(cur.temperature) + '°';
  document.getElementById('condition').textContent   = w.label.toUpperCase();
  document.getElementById('temp-low').textContent   = '↓ ' + Math.round(daily.temperature_2m_min[0]) + '°';
  document.getElementById('temp-high').textContent  = '↑ ' + Math.round(daily.temperature_2m_max[0]) + '°';

  // Extra badges
  document.getElementById('uv-val').textContent      = daily.uv_index_max ? daily.uv_index_max[0] : '--';
  document.getElementById('precip-val').textContent  = (daily.precipitation_sum ? daily.precipitation_sum[0] : 0) + ' mm';
  document.getElementById('sunrise-val').textContent = fmtTime(daily.sunrise ? daily.sunrise[0] : null);
  document.getElementById('sunset-val').textContent  = fmtTime(daily.sunset  ? daily.sunset[0]  : null);

  // Stats
  document.getElementById('wind').textContent      = cur.windspeed + ' km/h';
  document.getElementById('humidity').textContent  = hourly.relativehumidity_2m[0] + '%';
  document.getElementById('feelslike').textContent = Math.round(hourly.apparent_temperature[0]) + '°C';
  document.getElementById('visibility').textContent = (hourly.visibility[0]/1000).toFixed(1) + ' km';

  // Wind compass
  const wdir = cur.winddirection || 0;
  document.getElementById('compass-needle').style.transform = `rotate(${wdir}deg)`;
  document.getElementById('compass-deg').textContent = wdir + '° ' + degToCard(wdir);

  // 5-day Forecast
  const strip = document.getElementById('forecast-strip');
  strip.innerHTML = '';
  for (let i = 0; i < 6; i++) {
    const day = i === 0 ? 'Today' : new Date(daily.time[i]).toLocaleDateString('en-IN',{weekday:'short'});
    const wi  = getW(daily.weathercode[i]);
    const hi  = Math.round(daily.temperature_2m_max[i]);
    const lo  = Math.round(daily.temperature_2m_min[i]);
    const el  = document.createElement('div');
    el.className = 'fc-day';
    el.innerHTML = `<span class="fc-day-label">${day}</span><span class="fc-icon">${wi.em}</span><div class="fc-temps"><span class="fc-hi">${hi}°</span><span class="fc-lo">${lo}°</span></div>`;
    strip.appendChild(el);
  }

  // Hourly forecast (next 12 hours)
  const hStrip = document.getElementById('hourly-strip');
  hStrip.innerHTML = '';
  const nowHour = new Date().getHours();
  for (let i = nowHour; i < nowHour + 12 && i < hourly.time.length; i++) {
    const hTime = new Date(hourly.time[i]).toLocaleTimeString('en-IN',{hour:'2-digit',minute:'2-digit',hour12:true});
    const hCode = hourly.weathercode ? hourly.weathercode[i] : cur.weathercode;
    const hTemp = Math.round(hourly.temperature_2m[i]);
    const hIcon = getW(hCode).em;
    const el = document.createElement('div');
    el.className = 'hr-item';
    el.innerHTML = `<span class="hr-time">${hTime}</span><span class="hr-icon">${hIcon}</span><span class="hr-temp">${hTemp}°</span>`;
    hStrip.appendChild(el);
  }

  // Daylight arc
  if (daily.sunrise && daily.sunset) {
    const srH = new Date(daily.sunrise[0]).getHours() + new Date(daily.sunrise[0]).getMinutes()/60;
    const ssH = new Date(daily.sunset[0]).getHours()  + new Date(daily.sunset[0]).getMinutes()/60;
    drawDaylightArc(srH, ssH);
    Sky.update(cur.weathercode, cur.is_day === 1, srH, ssH);
  } else {
    Sky.update(cur.weathercode, cur.is_day === 1, 6, 18);
  }

  // Show dashboard
  document.getElementById('dashboard').classList.add('show');
}

function degToCard(d) {
  const dirs = ['N','NE','E','SE','S','SW','W','NW'];
  return dirs[Math.round(d/45) % 8];
}

// ─────────────────────────────────────────────────────
// 7. FETCH
// ─────────────────────────────────────────────────────
async function fetchWeather(lat, lon) {
  const url = `https://api.open-meteo.com/v1/forecast`
    + `?latitude=${lat}&longitude=${lon}`
    + `&current_weather=true`
    + `&daily=weathercode,temperature_2m_max,temperature_2m_min,precipitation_sum,uv_index_max,sunrise,sunset`
    + `&hourly=temperature_2m,relativehumidity_2m,apparent_temperature,visibility,weathercode`
    + `&timezone=auto`;
  const res = await fetch(url);
  if (!res.ok) throw new Error('API error');
  return await res.json();
}

async function loadLocation(state, district, lat, lon) {
  document.getElementById('temp').textContent      = '--°';
  document.getElementById('condition').textContent = 'LOADING';
  document.getElementById('hero-icon').textContent = '⟳';
  try {
    const data = await fetchWeather(lat, lon);
    updateUI(data, district, state);
    currentLoc = { state, district, lat, lon };
  } catch(e) {
    document.getElementById('condition').textContent = 'OFFLINE';
    console.error(e);
  }
}

// ─────────────────────────────────────────────────────
// 8. SELECTOR
// ─────────────────────────────────────────────────────
function buildStates() {
  const sel = document.getElementById('state-select');
  Object.keys(INDIA_DATA).sort().forEach(s => {
    const o = document.createElement('option'); o.value = s; o.textContent = s; sel.appendChild(o);
  });
}

function buildDistricts(state) {
  const sel = document.getElementById('district-select');
  sel.innerHTML = '<option value="">— Select District —</option>';
  sel.disabled  = !state;
  if (!state) return;
  Object.keys(INDIA_DATA[state].districts).sort().forEach(d => {
    const o = document.createElement('option'); o.value = d; o.textContent = d; sel.appendChild(o);
  });
}

function openSel()   { document.getElementById('selector-overlay').classList.add('open'); }
function closeSel()  {
  document.getElementById('selector-overlay').classList.remove('open');
  document.getElementById('global-search').value = '';
  document.getElementById('quick-results').innerHTML = '';
  document.getElementById('dropdown-section').style.display = '';
}
function openAbout() { document.getElementById('about-overlay').classList.add('open'); }
function closeAbout(){ document.getElementById('about-overlay').classList.remove('open'); }

document.getElementById('global-search').addEventListener('input', function() {
  const q  = this.value.trim().toLowerCase();
  const qr = document.getElementById('quick-results');
  const ds = document.getElementById('dropdown-section');
  if (!q || q.length < 2) { qr.innerHTML = ''; ds.style.display = ''; return; }
  ds.style.display = 'none';
  const results = [];
  for (const [state, sd] of Object.entries(INDIA_DATA)) {
    for (const [district, coords] of Object.entries(sd.districts)) {
      if (district.toLowerCase().includes(q) || state.toLowerCase().includes(q)) {
        results.push({state,district,...coords});
        if(results.length >= 10) break;
      }
    }
    if(results.length >= 10) break;
  }
  qr.innerHTML = results.length ? '' : '<div class="r-item"><span class="r-district" style="color:var(--muted)">No results</span></div>';
  results.forEach(r => {
    const el = document.createElement('div'); el.className = 'r-item';
    el.innerHTML = `<span class="r-district">${r.district}</span><span class="r-state">${r.state}</span>`;
    el.addEventListener('click', () => { closeSel(); loadLocation(r.state, r.district, r.lat, r.lon); });
    qr.appendChild(el);
  });
});

document.getElementById('state-select').addEventListener('change', function() {
  buildDistricts(this.value);
  document.getElementById('apply-btn').disabled = true;
});
document.getElementById('district-select').addEventListener('change', function() {
  document.getElementById('apply-btn').disabled = !this.value;
});
document.getElementById('apply-btn').addEventListener('click', () => {
  const s = document.getElementById('state-select').value;
  const d = document.getElementById('district-select').value;
  if (!s || !d) return;
  closeSel();
  loadLocation(s, d, INDIA_DATA[s].districts[d].lat, INDIA_DATA[s].districts[d].lon);
});

document.getElementById('location-btn').addEventListener('click', openSel);
document.getElementById('close-overlay-btn').addEventListener('click', closeSel);
document.getElementById('selector-overlay').addEventListener('click', e => { if(e.target===e.currentTarget) closeSel(); });

document.getElementById('about-btn').addEventListener('click', openAbout);
document.getElementById('close-about-btn').addEventListener('click', closeAbout);
document.getElementById('about-overlay').addEventListener('click', e => { if(e.target===e.currentTarget) closeAbout(); });

// ─────────────────────────────────────────────────────
// 9. INIT
// ─────────────────────────────────────────────────────
async function init() {
  buildStates();
  await loadLocation(currentLoc.state, currentLoc.district, currentLoc.lat, currentLoc.lon);
  const lo = document.getElementById('loading-overlay');
  lo.classList.add('fade');
  setTimeout(() => lo.style.display = 'none', 600);
}

init();
