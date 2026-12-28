'use strict';
/* ---- generated from shared/research (scripts/research/bundle.js) ---- */
const ECGC_GRADE={"AF":"D","AL":"A2","DZ":"B1","AS":"A1","AD":"A2","AO":"C1","AG":"C2","AR":"C1","AM":"B1","AW":"A1","AU":"A1","AT":"A1","AZ":"B1","BS":"B1","BH":"A2","BD":"B2","BB":"B1","BY":"C1","BE":"A2","BZ":"B1","BJ":"C1","BM":"A1","BT":"A2","BO":"C2","BA":"B2","BW":"A2","BR":"A2","BN":"A2","BG":"A2","BF":"C2","BI":"D","KH":"A2","CM":"C2","CA":"A2","CV":"B2","KY":"A1","CF":"D","TD":"C2","CL":"A2","CN":"A2","CO":"B1","KM":"C1","CG":"D","CR":"B1","HR":"A2","CU":"B2","CY":"A2","CZ":"A1","CD":"C2","DK":"A2","DJ":"D","DM":"C1","DO":"B1","EC":"C1","EG":"C1","SV":"C2","GQ":"C1","ER":"C1","EE":"A2","SZ":"C1","ET":"D","FO":"A2","FJ":"B1","FI":"A2","FR":"A2","PF":"A2","GA":"C1","GM":"C2","GE":"B1","DE":"A1","GH":"C2","GI":"A1","GR":"B1","GL":"A2","GD":"C2","GU":"A1","GT":"B1","GN":"C1","GW":"D","GY":"A2","HT":"D","HN":"B2","HU":"A2","IS":"A2","IN":"A1","ID":"A2","IR":"C2","IQ":"C2","IE":"A1","IL":"B1","IT":"A1","JM":"B1","JP":"A1","JO":"B2","KZ":"B1","KE":"C1","KI":"C1","KW":"A2","KG":"B2","LA":"C2","LV":"A2","LB":"D","LS":"C1","LR":"B2","LY":"C2","LI":"A2","LT":"A2","LU":"A1","MO":"A2","MG":"B2","MW":"D","MY":"A2","MV":"C1","ML":"D","MT":"A2","MH":"C1","MR":"B2","MU":"B2","MX":"A2","FM":"A2","MD":"B2","MC":"A2","MN":"C1","ME":"B1","MA":"B1","MZ":"C2","MM":"C2","NA":"B1","NR":"B1","NP":"B1","NL":"A1","NC":"A2","NZ":"A1","NI":"B2","NE":"D","NG":"B2","KP":"D","MP":"A1","NO":"A1","OM":"A2","PK":"D","PW":"A1","PS":"D","PA":"B1","PG":"C1","PY":"B1","PE":"A2","PH":"A2","PL":"A2","PT":"A2","PR":"A1","QA":"A2","RO":"A2","RU":"C1","RW":"C1","WS":"C1","SM":"A1","SA":"A2","SN":"B2","RS":"B1","SC":"B2","SL":"C2","SG":"A1","SK":"A2","SI":"A2","SB":"B2","SO":"D","ZA":"B1","KR":"A1","SS":"D","ES":"A2","LK":"C2","KN":"B1","LC":"B1","VC":"C1","SD":"D","SR":"B2","SE":"A1","CH":"A1","SY":"C2","TW":"B1","TJ":"C2","TZ":"B1","TH":"A2","TL":"B1","TG":"B2","TO":"C1","TT":"A2","TN":"D","TR":"A2","TM":"B1","TV":"C1","UG":"B2","UA":"C2","AE":"A2","GB":"A1","US":"A1","UY":"A2","UZ":"B2","VU":"C1","VA":"A1","VE":"C2","VN":"A2","YE":"D","ZM":"C2","ZW":"D"};
const ECGC_SCALE={"A1":"Insignificant risk","A2":"Low risk","B1":"Moderately low risk","B2":"Moderate risk","C1":"Moderately high risk","C2":"High risk","D":"Very high risk"};
const ECGC_SRC={"source":"ECGC Ltd, Country Risk Classification List, medium and long term, with effect from 1 July 2026","retrieved":"2026-11-27"};
/* ---- shared/reference.js ---- */
/* ============ seeded random ============ */
function hashStr(s){let h=1779033703^s.length;for(let i=0;i<s.length;i++){h=Math.imul(h^s.charCodeAt(i),3432918353);h=h<<13|h>>>19;}h=Math.imul(h^h>>>16,2246822507);h=Math.imul(h^h>>>13,3266489909);return (h^=h>>>16)>>>0;}
function rng(seed){let a=hashStr(String(seed));return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
const pick=(r,arr)=>arr[Math.floor(r()*arr.length)];
/* Real clock: dates and countdowns use the actual date. */
const NOW=new Date();

/* ============ product categories ============ */
const CATS={tech:{n:'Technology & machinery',c:'#46c2d0'},agri:{n:'Agriculture & food',c:'#52c48e'},chem:{n:'Chemicals & health',c:'#ee7a6a'},mat:{n:'Energy & materials',c:'#e4b04a'},cons:{n:'Consumer & textiles',c:'#9b8cf0'}};

/* P(id,name,cat,hs,unit,usdPerUnit,kgPerUnit,dutyBase%,cbmPerTonne,moq,leadDays,defaultQty,sku,flags,certs,shelfDays) */
const PRODUCTS=[];
function P(id,name,cat,hs,unit,usd,kg,duty,cbm,moq,lead,dq,sku,flags,certs,shelf){PRODUCTS.push({id,name,cat,hs,unit,usd,kg,duty,cbm,moq,lead,dq,sku,flags:flags||[],certs:certs||[],shelf:shelf||0});}
P('elec','Electronics & components','tech','8517.62','pc',38,0.35,5,9,1000,21,20000,'Industrial IoT gateway module',['electronics'],['iso9001','ce','rohs','reach','ul','bis']);
P('batt','Batteries & solar','tech','8507.60','pc',46,2.0,7,3.2,2000,28,8000,'LFP cell 3.2V 100Ah',['hazmat','electronics'],['iso9001','ce','ul','rohs','reach']);
P('mach','Industrial machinery','tech','8459.61','unit',42000,3500,6,4.5,1,75,4,'5-axis CNC machining centre',['machine'],['iso9001','ce','iso45001','iso14001']);
P('auto','Vehicles & auto parts','tech','8708.30','pc',18,7,10,4,1000,35,6000,'Brake disc assembly',[],['iatf','iso9001','iso14001','reach']);
P('med','Medical devices','tech','9018.19','unit',1450,5.5,4,8,20,45,200,'Patient monitor, 12 inch',['regulated'],['iso13485','ce','fda','iso9001']);
P('aircraft','Aircraft components','tech','8803.30','unit',38000,220,3,5,2,90,6,'Landing gear actuator assembly',['regulated','highvalue'],['as9100','iso9001']);
P('chem','Chemicals','chem','2207.10','tonne',780,1000,6,1.1,20,25,60,'Industrial ethanol 99.9%',['hazmat'],['iso9001','reach','iso14001','iso45001']);
P('plastics','Plastics & polymers','chem','3901.20','tonne',1050,1000,7,1.8,25,20,100,'HDPE granules, blow-moulding grade',[],['iso9001','reach','iso14001','rohs']);
P('rubber','Natural rubber','chem','4001.22','tonne',2510,1000,4,1.7,20,25,80,'Natural rubber RSS3',[],['iso9001','iso14001']);
P('oil','Crude oil & fuels','mat','2709.00','tonne',915,1000,5,1.2,500,14,2000,'Brent crude oil, 38° API',['hazmat','bulk'],['iso9001','iso14001','iso45001']);
P('ores','Ores & minerals','mat','2601.11','tonne',106.1,1000,2,0.55,20000,18,50000,'Iron ore fines, 62% Fe',['bulk'],['iso9001','iso14001','iso45001']);
P('copper','Copper & metals','mat','7403.11','tonne',12951,1000,2,0.5,25,20,50,'Copper cathode, Grade A',[],['iso9001','iso14001']);
P('steel','Iron & steel','mat','7208.37','tonne',485,1000,7.5,0.45,100,25,500,'HR coil, SAE 1006',[],['iso9001','iso14001','iso45001']);
P('gems','Gold & jewellery','cons','7108.12','kg',151780,1,6,1,1,5,10,'Gold bar 1 kg, 999.9',['highvalue','kyc'],['lbma','iso9001']);
P('textile','Textiles & apparel','cons','6109.10','pc',2.8,0.18,12,14,5000,30,30000,'Cotton knit T-shirt 180 gsm',[],['gots','oeko','iso9001','fairtrade']);
P('cotton','Cotton & yarn','cons','5205.23','tonne',3300,1000,5,3.5,10,25,40,'Combed cotton yarn Ne 30s',[],['gots','oeko','fairtrade','iso9001']);
P('furn','Furniture','cons','9403.60','unit',310,48,8,9,50,45,300,'Solid oak dining table',[],['iso9001','iso14001','fsc']);
P('paper','Paper & packaging','cons','4804.11','tonne',560,1000,5,2.4,25,18,100,'Kraft liner 150 gsm',[],['fsc','iso14001','iso9001']);
P('grain','Cereals & rice','agri','1006.30','tonne',1105,1000,10,1.45,25,14,40,'Basmati rice 1121 Sella',['food'],['haccp','iso22000','organic','globalgap','halal'],360);
P('soy','Oilseeds & soybeans','agri','1201.90','tonne',463,1000,5,1.5,100,14,500,'Soybeans, non-GMO',['food','bulk'],['globalgap','organic','haccp','iso22000'],300);
P('coffee','Coffee & tea','agri','0901.11','tonne',7300,1000,8,2.6,12,16,18,'Arabica green coffee SHB',['food'],['fairtrade','organic','globalgap','haccp'],270);
P('meat','Meat & seafood','agri','0306.17','tonne',9800,1000,5,1.6,10,12,18,'Frozen shrimp 16/20',['food','perishable','reefer'],['haccp','brcgs','halal','msc','iso22000'],45);
P('food','Processed food','agri','1902.30','carton',11,3,15,3,500,25,2000,'Instant noodles 70 g x 40',['food'],['fssc','haccp','brcgs','iso22000','halal','kosher'],270);
/* Added for the Gujarat Global Excellence Conclave focus markets (Benin, Cameroon, Niger, Chad, Sri Lanka). Prices are indicative planning values. */
P('cashew','Cashew nuts (raw)','agri','0801.31','tonne',1050,1000,10,1.9,20,16,40,'Raw cashew nuts in shell, 48 lb',['food'],['haccp','iso22000','fairtrade','organic'],240);
P('sesame','Sesame seeds','agri','1207.40','tonne',1350,1000,10,1.6,20,16,40,'Sesame seeds, white hulled 99%',['food'],['haccp','iso22000','organic','globalgap'],300);
P('gum','Gum arabic','agri','1301.20','tonne',2800,1000,5,1.8,10,20,20,'Gum arabic, Kordofan grade',['food'],['haccp','iso22000','organic'],360);
P('spices','Spices & cinnamon','agri','0906.11','tonne',7000,1000,8,2.4,5,18,10,'Ceylon cinnamon quills, ALBA grade',['food'],['haccp','iso22000','organic','fairtrade'],360);
P('sugar','Sugar','agri','1701.99','tonne',560,1000,12,1.3,50,14,200,'White refined sugar ICUMSA 45',['food'],['iso22000','haccp','fssc'],540);
P('timber','Timber & sawn wood','mat','4407.29','tonne',780,1000,10,1.6,25,25,80,'Sawn tropical hardwood, kiln dried',[],['fsc','iso14001']);
P('solar','Solar & irrigation equipment','tech','8541.43','pc',85,27,5,8,500,30,4000,'Mono PERC solar panel 550 W',['electronics'],['iso9001','ce','bis','iso14001']);
const PM=Object.fromEntries(PRODUCTS.map(p=>[p.id,p]));

/* ============ real reference data and where it came from ============
   Prices marked here are real published figures (see docs/DATA_SOURCES.md). Every other product price is an
   indicative planning value and is labelled that way in the UI. */
const WB='World Bank Commodity Price Data (Pink Sheet), April 2026 monthly average';
const REFS={
  soy:{src:WB+', soybeans, $463/mt'},
  coffee:{src:WB+', coffee Arabica, $7.30/kg'},
  copper:{src:WB+', copper, $12,951/mt'},
  ores:{src:WB+', iron ore 62% Fe, $106.1/dmt'},
  rubber:{src:WB+', rubber RSS3, $2.51/kg'},
  gems:{src:WB+', gold, $4,721/troy oz = $151,780/kg'},
  oil:{src:WB+', Brent, $120.4/bbl, at about 7.6 bbl per tonne'},
  grain:{src:'Trade press, Indian basmati 1121 steam, about $1,105/t FOB New Delhi, Oct to Nov 2026'},
  steel:{src:'Mysteel, HRC SS400 3 mm export price FOB China, $485/t, 6 Nov 2026'}};
PRODUCTS.forEach(p=>{if(REFS[p.id])p.ref=REFS[p.id];});
const DATA_SOURCES=[
  ['Country risk','ECGC Ltd country risk classification (medium and long term, from 1 July 2026), grades A1 to D. Drives lane risk in payment advice.'],
  ['Market indicators','World Bank World Development Indicators and Logistics Performance Index (CC BY 4.0): GDP, goods imports, applied tariff, logistics score, liner shipping connectivity, port traffic. Latest year shown beside each figure.'],
  ['Partner markets','SVUM International Trade Show (Saurashtra Vepar Udyog Mahamandal): sectors India sells into 74 partner countries, Saurashtra clusters and open buyer requirements.'],
  ['Gujarat supply','Vibrant Gujarat Industrial Directory category listings: counts of manufacturers and exporters per product group and city. Counts only; no firm data is stored.'],
  ['Commodity prices','World Bank Commodity Price Data (Pink Sheet), April 2026 monthly averages: soybeans, coffee, copper, iron ore, rubber, gold, Brent crude.'],
  ['Rice and steel','Basmati 1121 export price from Indian trade press (Oct to Nov 2026). HRC export price from Mysteel (6 Nov 2026).'],
  ['Container freight','Drewry World Container Index, 12 Nov 2026: composite $4,305 per 40ft; Shanghai to Rotterdam $3,504, Genoa $4,168, Los Angeles $7,416, New York $9,020. Sea freight rates are calibrated to the Shanghai to Rotterdam figure.'],
  ['Merchandise trade','WTO Global Trade Outlook and Statistics, 2024 merchandise values for China, United States, Germany, Japan, South Korea (exports) and United States, China, Germany, Japan, Netherlands (imports). Other countries use approximate values.'],
  ['VAT and GST','Standard national rates as published by each tax authority (IN 18, CN 13, DE 19, NL 21, FR 20, GB 20, JP 10, KR 10, SG 9, AE 5, SA 15, TR 20, ZA 15, MX 16, AU 10, CA 5 federal GST, NG 7.5; US has no federal VAT).'],
  ['Ports and codes','UN/LOCODE port codes and the HS code chapters are the real published codes. Duty rates are indicative, not a tariff lookup.'],
  ['Conclave focus markets','India trade with Benin, Cameroon, Niger, Chad and Sri Lanka: MEA country briefs (Department of Commerce / DGCIS), UN Comtrade via Trading Economics, and the Central Bank of Sri Lanka, each figure cross-checked against a second source. Port codes verified against the UN/LOCODE list. VAT rates checked in two 2026 tax tables. Country goods-trade totals are rounded from UNCTAD, CEPII and the Central Bank of Sri Lanka and differ by source. Duty multipliers and product shares are approximate.'],
  ['Banks','Bank names, founding years, credit ratings (S&P or Fitch, approximate) and CET1 ratios from each bank\'s latest quarterly disclosure: DBS, Emirates NBD, SBI, Deutsche Bank, MUFG, JPMorgan Chase, Bank of China, Itaú Unibanco, HSBC, İşbank. Some CET1 values are from news summaries or earlier quarters. Customer scores, review counts, LC times and fees are demo values.'],
  ['Not real','Companies, bids, listings, bank customer scores, certificate numbers, reviews and product-by-country trade shares are fictional or approximate demo data.']];

/* ============ certifications ============ */
const CERTS=[];
function C(id,name,cat,short,scope,issuer,months){CERTS.push({id,name,cat,short,scope,issuer,months});}
C('iso9001','ISO 9001','Quality','Quality management','Audits how a company controls processes, records and corrective action so output is consistent.','Accredited certification bodies (IAF members)',36);
C('iso14001','ISO 14001','Environment','Environmental management','Covers waste, emissions and resource controls at the producing site.','Accredited certification bodies (IAF members)',36);
C('iso45001','ISO 45001','Safety','Occupational health and safety','Worker safety management at the plant, mine, mill or yard.','Accredited certification bodies (IAF members)',36);
C('iatf','IATF 16949','Quality','Automotive quality','Automotive supply chain quality standard layered on ISO 9001.','IATF-recognised certification bodies',36);
C('as9100','AS9100','Quality','Aerospace quality','Aerospace, space and defence quality system with traceability and configuration control.','IAQG-recognised certification bodies',36);
C('iso13485','ISO 13485','Quality','Medical device quality','Quality system for design and manufacture of medical devices.','Accredited certification bodies',36);
C('fda','FDA registration','Health','US food and drug establishment','Establishment registration with the US FDA. A registration, not an approval of the product.','US Food and Drug Administration',12);
C('fssc','FSSC 22000','Food','Food safety system','GFSI-benchmarked scheme for food manufacturing based on ISO 22000.','FSSC-licensed certification bodies',36);
C('iso22000','ISO 22000','Food','Food safety management','Hazard control across the food chain.','Accredited certification bodies',36);
C('haccp','HACCP','Food','Hazard analysis','Identifies and controls food safety hazards at critical points.','Recognised auditors or national authority',12);
C('brcgs','BRCGS Food Safety','Food','Retailer-grade food safety','GFSI-benchmarked standard widely required by retail buyers.','BRCGS-approved certification bodies',12);
C('globalgap','GLOBALG.A.P.','Food','Good agricultural practice','Farm-level safety, traceability and environmental practice for crops and livestock.','GLOBALG.A.P.-approved certification bodies',12);
C('organic','Organic (USDA / EU)','Food','Organic production','Farm and handler certification against national organic rules, with a transaction certificate per shipment.','Accredited organic control bodies',12);
C('halal','Halal','Food','Halal compliance','Slaughter, ingredient and handling compliance for Muslim-majority markets.','Recognised halal authorities',12);
C('kosher','Kosher','Food','Kosher supervision','Ingredient and process supervision for kosher markets.','Rabbinical supervisory agencies',12);
C('fairtrade','Fairtrade','Social','Fair prices and labour','Minimum prices, premiums and labour standards for smallholder supply chains.','Fairtrade International / FLOCERT',36);
C('gots','GOTS','Social','Organic textiles','Organic fibre content plus social and environmental criteria through the whole processing chain.','GOTS-approved certification bodies',12);
C('oeko','OEKO-TEX Standard 100','Product','Textile safety','Tests every component of a textile for harmful substances.','OEKO-TEX member institutes',12);
C('fsc','FSC','Environment','Responsible forestry','Chain of custody for wood, paper and furniture from managed forests.','FSC-accredited certification bodies',60);
C('msc','MSC / ASC','Environment','Sustainable seafood','Wild-catch (MSC) or farmed (ASC) seafood traceability.','Accredited certification bodies',60);
C('ce','CE marking','Compliance','EU product conformity','Manufacturer declaration that the product meets EU safety rules. Some classes need a notified body.','Manufacturer, plus notified body where required',60);
C('ul','UL listing','Compliance','Electrical product safety','Third-party safety testing for electrical and battery products, common for North America.','UL Solutions and equivalent labs',12);
C('rohs','RoHS','Compliance','Restricted substances','Limits lead, mercury, cadmium and other substances in electronics.','Test report plus declaration of conformity',24);
C('reach','REACH','Compliance','Chemical registration','EU registration and communication duties for chemical substances.','ECHA registration, supplier declaration',60);
C('bis','BIS (India)','Compliance','Indian standards mark','Mandatory Indian conformity registration for listed electronics and goods.','Bureau of Indian Standards',24);
C('lbma','LBMA Good Delivery','Quality','Precious metal refiner','Refiner listing for gold and silver bars accepted in bullion markets.','London Bullion Market Association',12);
const CM=Object.fromEntries(CERTS.map(c=>[c.id,c]));

/* ============ countries ============ */
const COUNTRIES=[];
function K(c,n,port,loc,apt,lat,lon,reg,X,M,vat,dm,cities,words,cf,exp,imp){COUNTRIES.push({c,n,port,loc,apt,lat,lon,reg,X,M,vat,dm,cities,words,cf,exp,imp});}
K('IN','India','Mundra','INMUN','AMD',22.74,69.7,'ASIA',440,700,18,1.5,['Ahmedabad','Surat','Rajkot','Vadodara','Ankleshwar','Mundra'],['Saurashtra','Kutch','Sabarmati','Narmada','Gir','Aravali'],.88,
  [['oil',14],['gems',8],['elec',8],['textile',7],['chem',7],['mach',6],['grain',4],['auto',4],['sugar',2],['solar',2],['cotton',2],['steel',2],['plastics',2]],[['oil',25],['elec',13],['gems',7],['mach',7],['chem',7],['plastics',3],['soy',3],['cashew',2],['timber',1],['spices',1],['sesame',1]]);
K('CN','China','Shanghai','CNSHA','PVG',31.2,121.5,'ASIA',3570,2587,13,.9,['Shenzhen','Ningbo','Suzhou','Qingdao','Guangzhou'],['Pearl River','Yangtze','Jinhai','Longhua','Sunrise Delta'],.9,
  [['elec',28],['mach',16],['textile',8],['batt',5],['furn',4],['auto',4],['steel',3],['plastics',3]],[['elec',22],['oil',18],['ores',12],['soy',5],['mach',5],['copper',3]]);
K('US','United States','New York / New Jersey','USNYC','JFK',40.67,-74.04,'AM',2060,3359,0,.6,['Houston','Chicago','Atlanta','Seattle','Savannah'],['Lone Star','Great Lakes','Cascade','Liberty Ridge','Prairie'],1.1,
  [['oil',12],['mach',11],['elec',9],['auto',8],['aircraft',7],['soy',3]],[['elec',14],['auto',12],['mach',11],['oil',8],['textile',5],['furn',3]]);
K('DE','Germany','Hamburg','DEHAM','FRA',53.54,9.97,'EU',1680,1425,19,.6,['Stuttgart','Munich','Dusseldorf','Bremen','Leipzig'],['Rheinland','Hansa','Schwarzwald','Elbe','Nordwerk'],1.2,
  [['auto',17],['mach',15],['chem',8],['elec',7],['med',5]],[['elec',10],['mach',8],['auto',8],['oil',8],['chem',7],['steel',3]]);
K('AE','UAE','Jebel Ali','AEJEA','DXB',25.0,55.06,'ASIA',600,490,5,.5,['Dubai','Abu Dhabi','Sharjah','Ajman'],['Gulf Crescent','Jebel','Al Noor','Al Safa','Dune'],1.0,
  [['oil',28],['gems',14],['elec',5],['plastics',5],['chem',4]],[['gems',14],['elec',12],['mach',8],['auto',8],['food',6],['grain',3]]);
K('SG','Singapore','Singapore','SGSIN','SIN',1.26,103.82,'ASIA',450,410,9,.1,['Jurong','Tuas','Woodlands','Changi'],['Straits','Orchid','Lion City','Pasir','Bayfront'],1.08,
  [['elec',28],['oil',14],['chem',12],['mach',10]],[['elec',28],['oil',16],['mach',10],['chem',7],['gems',5]]);
K('JP','Japan','Yokohama','JPYOK','NRT',35.45,139.65,'ASIA',707,743,10,.5,['Nagoya','Osaka','Yokohama','Kobe'],['Sakura','Fuji Ridge','Kansai','Setouchi','Harima'],1.15,
  [['auto',24],['mach',19],['elec',11],['chem',6],['steel',5],['med',2]],[['oil',15],['elec',14],['mach',7],['food',6],['ores',4]]);
K('KR','South Korea','Busan','KRPUS','ICN',35.1,129.04,'ASIA',684,640,10,.8,['Incheon','Ulsan','Gumi','Changwon'],['Hangang','Hallasan','Baekdu','Jeonju','Namhae'],1.05,
  [['elec',33],['auto',11],['oil',7],['steel',5],['plastics',5],['batt',4]],[['oil',22],['elec',18],['mach',8],['chem',7],['ores',6]]);
K('BR','Brazil','Santos','BRSSZ','GRU',-23.96,-46.3,'AM',340,240,17,1.6,['Sao Paulo','Curitiba','Goias','Mato Grosso'],['Cerrado','Pampas','Parana','Mata Verde','Santos Bay'],.93,
  [['soy',14],['ores',13],['oil',12],['meat',7],['coffee',4],['steel',3],['paper',2]],[['mach',14],['chem',12],['elec',12],['oil',7],['auto',6]]);
K('GB','United Kingdom','Felixstowe','GBFXT','LHR',51.96,1.35,'EU',480,700,20,.6,['Birmingham','Leeds','Bristol','Manchester'],['Thames','Pennine','Albion','Severn','Mersey'],1.12,
  [['mach',12],['auto',9],['oil',8],['gems',8],['chem',6],['aircraft',4]],[['auto',11],['elec',10],['mach',10],['oil',8],['food',4]]);
K('NL','Netherlands','Rotterdam','NLRTM','AMS',51.95,4.14,'EU',900,812,21,.6,['Eindhoven','Utrecht','Breda','Venlo'],['Rijn','Delta','Zeeland','Maas','Zuiderzee'],1.1,
  [['mach',12],['oil',11],['elec',11],['chem',10],['food',7]],[['oil',15],['elec',14],['mach',10],['chem',8],['auto',5]]);
K('FR','France','Le Havre','FRLEH','CDG',49.48,0.1,'EU',600,700,20,.6,['Lyon','Toulouse','Lille','Bordeaux'],['Loire','Provence','Rhone','Garonne','Atlantique'],1.1,
  [['aircraft',11],['mach',9],['auto',8],['chem',8],['food',6]],[['mach',10],['auto',10],['elec',9],['oil',9]]);
K('MX','Mexico','Manzanillo','MXZLO','MEX',19.05,-104.31,'AM',590,600,16,.9,['Monterrey','Guadalajara','Queretaro','Puebla'],['Sierra Madre','Bajio','Sonora','Chiapas','Yucatan'],.95,
  [['auto',24],['elec',19],['mach',12],['oil',5],['med',3]],[['elec',16],['oil',11],['mach',10],['auto',6],['plastics',5],['steel',3]]);
K('ZA','South Africa','Durban','ZADUR','JNB',-29.87,31.03,'AF',110,105,15,1.0,['Johannesburg','Cape Town','Port Elizabeth','Rustenburg'],['Karoo','Highveld','Table Bay','Kalahari','Drakensberg'],.92,
  [['ores',22],['gems',15],['auto',8],['steel',5],['chem',3]],[['oil',16],['mach',11],['elec',9],['auto',8],['chem',6]]);
K('AU','Australia','Sydney (Port Botany)','AUSYD','SYD',-33.97,151.22,'OC',370,270,10,.5,['Perth','Newcastle','Brisbane','Melbourne'],['Coral Coast','Pilbara','Murray','Outback','Southern Cross'],1.0,
  [['ores',38],['oil',20],['gems',5],['meat',5],['grain',4],['cotton',2]],[['oil',11],['auto',10],['mach',10],['elec',9]]);
K('VN','Vietnam','Ho Chi Minh City','VNSGN','SGN',10.77,106.78,'ASIA',370,360,10,1.0,['Hanoi','Da Nang','Hai Phong','Binh Duong'],['Mekong','Red River','Ha Long','Saigon Delta','Annam'],.87,
  [['elec',32],['textile',15],['mach',8],['furn',4],['coffee',3],['meat',3],['rubber',2]],[['elec',30],['mach',9],['steel',5],['textile',5],['plastics',5],['cotton',3]]);
K('SA','Saudi Arabia','Jeddah','SAJED','JED',21.48,39.17,'ASIA',300,220,15,.8,['Riyadh','Dammam','Jubail','Yanbu'],['Najd','Red Sea Gate','Tuwaiq','Hejaz','Empty Quarter'],.95,
  [['oil',70],['chem',7],['plastics',6]],[['mach',16],['auto',11],['elec',10],['food',10],['chem',6],['steel',4]]);
K('TR','Turkey','Istanbul (Ambarli)','TRIST','IST',40.97,28.69,'EU',260,360,20,1.0,['Istanbul','Bursa','Izmir','Gaziantep'],['Anatolia','Bosphorus','Aegean','Taurus','Izmir Bay'],.92,
  [['textile',14],['auto',11],['mach',10],['steel',7],['food',6]],[['oil',14],['mach',10],['elec',9],['gems',8],['chem',8],['steel',5]]);
K('NG','Nigeria','Lagos (Apapa)','NGLOS','LOS',6.45,3.37,'AF',55,55,7.5,1.4,['Lagos','Port Harcourt','Kano','Abuja'],['Niger Delta','Lagos Lagoon','Sahel','Benue','Eko'],.9,
  [['oil',80],['rubber',1]],[['oil',15],['mach',12],['grain',10],['auto',8],['chem',7]]);
K('CA','Canada','Vancouver','CAVAN','YVR',49.29,-123.1,'AM',590,570,5,.5,['Toronto','Calgary','Montreal','Edmonton'],['Northern Lights','Laurentian','Rockies','Maple Ridge','Fraser'],1.0,
  [['oil',22],['auto',12],['ores',8],['mach',6],['grain',5],['paper',3]],[['auto',14],['mach',11],['elec',9],['oil',4]]);
/* Conclave focus markets. Goods trade totals are rounded from UNCTAD / CBSL / CEPII and differ by source; product shares are approximate. */
K('BJ','Benin','Cotonou','BJCOO','COO',6.36,2.42,'AF',3.8,5.23,18,1.5,['Cotonou','Porto-Novo','Parakou','Abomey-Calavi'],['Dahomey','Oueme','Atlantique','Mono','Pendjari'],.93,
  [['cotton',28],['cashew',18],['soy',8],['food',3]],[['grain',14],['auto',10],['oil',10],['textile',7],['mach',7],['elec',4],['steel',4],['food',5],['sugar',3],['plastics',3],['solar',1]]);
K('CM','Cameroon','Douala','CMDLA','DLA',4.05,9.7,'AF',6.9,8.3,19.25,1.6,['Douala','Yaounde','Kribi','Bafoussam'],['Wouri','Sanaga','Mont Cameroun','Littoral','Adamaoua'],.92,
  [['oil',38],['timber',9],['cotton',4],['rubber',3],['ores',2]],[['oil',12],['mach',12],['grain',8],['auto',6],['elec',6],['steel',5],['chem',5],['textile',3],['plastics',3],['sugar',2],['solar',1]]);
K('NE','Niger','Cotonou (transit)','BJCOO','NIM',13.51,2.11,'AF',1.75,2.74,19,1.5,['Niamey','Zinder','Maradi','Agadez'],['Sahel','Air Massif','Djerma','Tenere','Niger Bend'],.9,
  [['oil',40],['gems',20],['ores',12],['sesame',4]],[['grain',12],['mach',10],['elec',8],['oil',8],['steel',6],['auto',5],['chem',5],['food',5],['sugar',4],['textile',4],['plastics',3],['solar',3]]);
K('TD','Chad','Douala (transit)','CMDLA','NDJ',12.13,15.05,'AF',4.5,2.1,18,1.6,["N'Djamena",'Moundou','Sarh','Abeche'],['Chari','Logone','Lake Chad','Tibesti','Sahel Gate'],.9,
  [['oil',68],['gems',10],['sesame',5],['gum',4],['cotton',3]],[['mach',12],['grain',8],['food',7],['elec',7],['steel',6],['sugar',5],['auto',5],['chem',5],['textile',4],['oil',4],['plastics',3],['solar',2]]);
K('LK','Sri Lanka','Colombo','LKCMB','CMB',6.95,79.85,'ASIA',13.6,21.48,18,1.5,['Colombo','Kandy','Galle','Negombo'],['Lanka','Ceylon','Serendib','Kelani','Mahaweli'],.92,
  [['textile',40],['coffee',12],['rubber',8],['spices',6],['food',6],['meat',3]],[['oil',22],['mach',8],['elec',8],['auto',8],['chem',6],['textile',8],['cotton',4],['plastics',4],['sugar',4],['grain',3],['steel',3],['paper',2],['solar',1]]);
const CO=Object.fromEntries(COUNTRIES.map(c=>[c.c,c]));

/* ============ Conclave focus markets ============
   Built from the Brand Vista "India, Africa and Sri Lanka trade and logistics" report (15 Nov 2026), then checked against
   the MEA country briefs (Department of Commerce / DGCIS), UN Comtrade and the Central Bank of Sri Lanka. Trade values are USD million.
   Pharmaceuticals appear in the official data but are outside the exchange's product range. */
const FOCUS_CODES=['IN','LK','BJ','CM','TD','NE'];
const FOCUS={
 IN:{geo:'South Asia · Gujarat gateway',
  ports:[['Mundra','INMUN','Gujarat. First port to quote for Gujarat container cargo to West and Central Africa and Sri Lanka.'],['Hazira','INHZA','South Gujarat industrial and container gateway. Compare with Mundra for African cargo.'],['Deendayal (Kandla)','INIXY','Gujarat. Bulk, break-bulk, liquid and general cargo. Check container service.'],['JNPA / Nhava Sheva','INNSA','Maharashtra. Broad carrier choice; benchmark against the Gujarat ports.'],['Tuticorin (V.O. Chidambaranar)','INTUT','Tamil Nadu. Closest container gateway for Sri Lanka from the south.'],['Cochin','INCOK','Kerala. Regional and Indian Ocean connectivity for southern cargo.']],
  airports:'Ahmedabad (AMD)'},
 LK:{rank:1,geo:'South Asia · Indian Ocean',opp:'Very high',logi:'Very easy',
  summary:'The largest and easiest established trade opportunity of the five. Colombo is the main container gateway, and direct Ahmedabad to Colombo flights may be available.',
  angle:'Start with buyer and seller matchmaking by product. The India–Sri Lanka Free Trade Agreement (in force since 2000) gives a framework for preferences, subject to rules of origin and product-specific conditions.',
  ports:[['Colombo','LKCMB','Principal container and transshipment hub. First port to evaluate for containerised cargo.'],['Hambantota','LKHBA','Ro-Ro, automotive, bulk and industrial cargo, depending on service and consignee.'],['Trincomalee','LKTRR','Possible bulk, industrial and regional cargo. Suitability depends on the commodity and the service.']],
  airports:'Colombo (CMB). Direct from Ahmedabad may be available.',
  outIn:['Petroleum products','Automobiles and components','Machinery','Cotton and textiles','Food products','Industrial raw materials'],
  inFrom:['Apparel and garments','Tea, spices and cinnamon','Rubber products','Coconut-based products','Seafood'],
  trade:{fy:'FY 2025-26',exp:5520,imp:1660,total:7180,split:'approx',src:'MEA India–Sri Lanka brief, Department of Commerce',
   checks:['MEA brief: merchandise trade USD 7.18 bn in FY 2025-26. The 5.52 bn / 1.66 bn split is from a PRS India summary and adds up to that total.','Central Bank of Sri Lanka, calendar 2025: imports from India 4,378, exports to India 1,041, total 5,419. The report figures (4,330.01 / 1,035.72) match this within about 1%.','UN Comtrade, calendar 2025: India exports 4,880.']},
  top:[['Mineral fuels',665.22],['Vehicles',594.53],['Machinery',329.55],['Ships and boats',325.26],['Cotton',293.27],['Knitted fabric',238.92],['Sugar',164.17],['Electrical equipment',124.83],['Paper and board',123.4]],
  duty:'India-origin goods may qualify for ISFTA preferences. Check rules of origin and the product schedule.',
  vatNote:'18% VAT (confirmed in two 2026 tax tables).'},
 BJ:{rank:2,geo:'West Africa · Gulf of Guinea',opp:'High',logi:'Good sea access. Onward transit to Niger needs care.',
  summary:'Established India trade and a regional gateway for neighbouring landlocked markets. India is Benin\'s largest trading partner.',
  angle:'Rice and cereals lead Indian exports. Benin can also act as a gateway to parts of West Africa, but onward transit to Niger must be confirmed against current border, customs and security conditions.',
  ports:[['Cotonou','BJCOO','Benin\'s principal seaport: containers, bulk, petroleum and general cargo. Appears in the published MSC India–Africa service rotation; confirm the call and frequency with MSC.']],
  airports:'Cotonou, Cadjehoun (COO). Connecting itinerary from Ahmedabad.',
  outIn:['Rice and cereals','Textiles and cotton fabrics','Vehicles and auto parts','Machinery and engineering goods','Sugar and processed food','Plastics and electrical products'],
  inFrom:['Cotton','Cashew nuts','Soybeans','Other agricultural raw materials'],
  trade:{fy:'FY 2024-25',exp:1194.98,imp:130.51,total:1325.49,src:'MEA India–Benin brief (DGCIS)',
   checks:['MEA table: FY 2022-23 was 892.81 exports and 452.58 imports. Those are the figures in the report, so they are two years old. FY 2024-25 is 1,194.98 and 130.51.','UN Comtrade, calendar 2025: India exports 973.10, of which cereals 703.59.']},
  top:[['Cereals',703.59],['Vehicles',37.0],['Machinery',30.52],['Sugar',24.43]],
  duty:'ECOWAS common external tariff bands (0 to 35%) apply. Indicative only.',
  vatNote:'18% VAT (Article 241, Benin tax code; confirmed in two sources).'},
 CM:{rank:3,geo:'Central Africa · Gulf of Guinea',opp:'High',logi:'Good sea access. Inland delivery can add cost.',
  summary:'Significant two-way trade and an established Indian business presence. Crude oil is the main Indian import; cereals lead Indian exports.',
  angle:'Industrial equipment, vehicles, food products and metals. Compare Douala and Kribi on freight, destination charges, inland haulage and clearance.',
  ports:[['Douala','CMDLA','Major traditional gateway: containers, general cargo and bulk. Also serves Chad and the Central African Republic.'],['Kribi','CMKBI','Modern deep-water port for container and other cargo. Appears in the published MSC India–Africa service rotation.']],
  airports:'Douala (DLA) and Yaounde (NSI). No direct Ahmedabad service assumed.',
  outIn:['Rice and food products','Petroleum products','Engineering equipment','Automobiles and machinery','Electrical appliances'],
  inFrom:['Crude petroleum and LNG','Timber and wood products','Agricultural products','Other raw materials'],
  trade:{fy:'FY 2024-25',exp:596,imp:337,total:933,src:'MEA India–Cameroon fact sheet',latest:'FY 2025-26, April to December: exports 441.62, imports 218.87, total 660.49 (MEA, partial year).',
   checks:['The report figures (596 / 337 / 933) match the FY 2024-25 row of the MEA fact sheet.','UN Comtrade, calendar 2025: India exports 640.58, India imports 214.22 (mineral fuels 189.16 of that).']},
  top:[['Cereals',175.68],['Aluminium',31.78],['Vehicles',31.02],['Iron and steel articles',30.29],['Plastics',29.77],['Machinery',29.42],['Sugar',25.59]],
  duty:'CEMAC common external tariff bands (5 to 30%) apply. Indicative only.',
  vatNote:'19.25% VAT (PwC tax summary, Dec 2025; older tables show 19.5%).'},
 TD:{rank:4,geo:'Central Africa · landlocked',opp:'Medium',logi:'Complex. Landlocked and dependent on transit corridors.',
  summary:'Selected opportunities in hydrocarbons, agriculture, mining, healthcare and infrastructure. Everything moves in through a neighbouring port.',
  angle:'Douala is the traditional gateway, with road and rail onward to N\'Djamena. Compare total landed cost, not only the ocean leg, and allow for transit bonds and security.',
  ports:[['Douala (Cameroon)','CMDLA','Traditional maritime gateway, then road transit to N\'Djamena.'],['Kribi (Cameroon)','CMKBI','Alternative gateway depending on cargo and route conditions.']],
  airports:'N\'Djamena (NDJ). Via Addis Ababa, Cairo, Istanbul or another hub.',
  outIn:['Rice and agricultural products','Machinery','Electrical equipment','Textiles','Construction-related products'],
  inFrom:['Crude petroleum','Selected agricultural and natural-resource products'],
  gw:{port:'Douala',loc:'CMDLA',lat:4.05,lon:9.7,country:'CM',road:2000,days:10,fee:40,alt:'Kribi (CMKBI)',warn:'Road and rail transit from Douala to N\'Djamena takes roughly 1,900 to 2,000 km. Allow for border, transit-bond and security checks, and get a written door-to-door quote.'},
  trade:{fy:'FY 2023-24',exp:79.84,imp:3.64,total:83.48,src:'MEA India–Chad brief (Department of Commerce)',latest:'FY 2024-25, April to November: exports 46.16, imports 15.57, total 61.73 (MEA, partial year).',
   checks:['The report figures (79.84 / 3.64) match the FY 2023-24 row of the MEA brief. They are one year behind.','UN Comtrade, calendar 2025: India exports 97.64. Calendar 2024: exports 82.17, imports 44.39.']},
  top:[['Sugar',11.1],['Cereal preparations',7.53],['Cotton',7.32],['Other textile articles',4.43]],
  duty:'CEMAC common external tariff bands (5 to 30%) apply. Indicative only.',
  vatNote:'18% VAT in most sources; one 2024 table shows 17.5%. Confirm with the Chad tax authority.'},
 NE:{rank:5,geo:'West Africa · landlocked',opp:'Medium',logi:'Complex. Landlocked, with border, transit and security risks.',
  summary:'Essential goods and development sectors: cereals, sugar, solar and irrigation equipment, construction materials. All cargo moves through a neighbouring port.',
  angle:'Focus on essential products. Do not assume the Benin to Niger corridor is straightforward: the direct border was still closed in mid-2026, and trucks have used the Nigeria route. Get a current written transit route first.',
  ports:[['Cotonou (Benin)','BJCOO','Default modelled gateway. Corridor access must be confirmed.'],['Lome (Togo)','TGLFW','Alternative gateway to evaluate.'],['Tema (Ghana)','GHTEM','Alternative gateway to evaluate.'],['Abidjan (Cote d\'Ivoire)','CIABJ','Alternative gateway to evaluate.'],['Lagos area (Nigeria)','NGLOS','Alternative gateway to evaluate.']],
  airports:'Niamey, Diori Hamani (NIM). Via Addis Ababa or another hub.',
  outIn:['Rice and cereals','Textiles','Sugar and processed food','Electrical equipment','Construction materials','Agricultural machinery','Irrigation and solar equipment'],
  inFrom:['Gum arabic','Sesame seeds','Resins','Semi-precious stones','Animal hides and skins'],
  gw:{port:'Cotonou',loc:'BJCOO',lat:6.35,lon:2.43,country:'BJ',road:1200,days:8,fee:30,alt:'Lome (TGLFW), Tema, Abidjan or Lagos',warn:'The direct Benin to Niger border was still closed in mid-2026 and trucks have moved via Nigeria. Get a written, current transit route before any dispatch.'},
  trade:{fy:'FY 2024-25',exp:32.92,imp:72.68,total:105.6,src:'MEA India–Niger brief (Department of Commerce)',latest:'FY 2025-26, April to January: exports 76.53, imports 10.87, total 87.30 (MEA, partial year).',
   checks:['The report figures (32.92 / 72.68 / 105.60) match the FY 2024-25 row of the MEA brief.','UN Comtrade, calendar 2025: India exports 92.54.']},
  top:[['Cereals',10.83],['Sugar',3.36],['Electrical equipment',1.11],['Machinery',1.06]],
  duty:'ECOWAS / WAEMU common external tariff bands (0 to 35%) apply. Indicative only.',
  vatNote:'19% VAT (confirmed in two tax tables).'}
};
/* Each market's total goods imports (USD million), from UNCTAD, CEPII or the Central Bank of Sri Lanka. Sources differ; treat as approximate. */
const FOCUS_IMPORTS={LK:{usd:21481,yr:'2025',src:'Central Bank of Sri Lanka (provisional)'},BJ:{usd:5230,yr:'2024',src:'UNCTAD'},CM:{usd:8300,yr:'2024',src:'CEPII BACI'},TD:{usd:2100,yr:'2024',src:'UNCTAD / Focus Economics'},NE:{usd:2742,yr:'2024',src:'UNCTAD'}};
Object.keys(FOCUS_IMPORTS).forEach(c=>{FOCUS[c].allImp=FOCUS_IMPORTS[c];});
Object.keys(FOCUS).forEach(c=>{if(CO[c])CO[c].focus=true;if(FOCUS[c].gw){CO[c].gw=FOCUS[c].gw;CO[c].landlocked=true;}});

/* customs system names (illustrative; confirm with a licensed customs broker) */
const CUSTOMS={IN:['Shipping Bill (ICEGATE)','Bill of Entry (ICEGATE)'],CN:['Export declaration (China Customs single window)','Import declaration (China Customs single window)'],US:['Electronic Export Information (AES / EEI)','Entry summary, CBP Form 7501'],
  DE:['Export declaration (ATLAS / EU ECS)','Import declaration (EU single administrative document)'],NL:['Export declaration (EU ECS)','Import declaration (EU single administrative document)'],FR:['Export declaration (EU ECS)','Import declaration (EU single administrative document)'],
  GB:['Export declaration (CDS)','Import declaration (CDS)'],AE:['Export customs declaration','Import customs declaration (Bill of Entry)'],SG:['TradeNet export permit','TradeNet import permit'],JP:['Export declaration (NACCS)','Import declaration (NACCS)'],
  KR:['Export declaration (UNI-PASS)','Import declaration (UNI-PASS)'],BR:['DU-E export declaration','DUIMP / DI import declaration'],MX:['Pedimento de exportacion','Pedimento de importacion'],ZA:['SAD500 export declaration','SAD500 import declaration'],
  AU:['Export declaration (Integrated Cargo System)','Import declaration (Integrated Cargo System)'],VN:['Export declaration (VNACCS)','Import declaration (VNACCS)'],SA:['Export declaration (FASAH)','Import declaration (FASAH)'],
  BJ:['Export declaration (Benin customs, GUCE)','Import declaration (ASYCUDA World via GUCE Benin)'],CM:['Export declaration (Cameroon customs, GUCE)','Import declaration (SYDONIA / GUCE Cameroun)'],NE:['Export declaration (Niger customs)','Import and transit declaration (ASYCUDA World, with transit bond)'],TD:['Export declaration (Chad customs)','Import and transit declaration (SYDONIA, with transit bond)'],LK:['Export declaration (Sri Lanka Customs, ASYCUDA World)','Import declaration (Sri Lanka Customs, ASYCUDA World)'],
  TR:['Export declaration (BILGE)','Import declaration (BILGE)'],NG:['Form NXP (export proceeds)','Form M and SGD import declaration'],CA:['Export declaration (CERS)','B3 customs coding form (CBSA)']};

/* land links: [rail,truck] feasible pairs */
function landModes(a,b,km){
  const eu=['DE','NL','FR','GB','TR'], gulf=['AE','SA'], na=['US','CA','MX'];
  const both=(g)=>g.includes(a)&&g.includes(b);
  let rail=false,truck=false;
  if(both(eu)){rail=true;truck=true;if((a==='TR'||b==='TR')&&km>3500){rail=true;}}
  if(both(gulf)){rail=true;truck=true;}
  if(both(na)){rail=true;truck=true;}
  if((a==='CN'&&eu.includes(b)&&b!=='GB')||(b==='CN'&&eu.includes(a)&&a!=='GB')){rail=true;truck=false;}
  if((a==='CN'&&b==='VN')||(a==='VN'&&b==='CN')){rail=true;truck=true;}
  const waf=['BJ','NE','NG','TD','CM'];if(waf.includes(a)&&waf.includes(b))truck=true;
  if(km>7500)truck=false;
  return {rail,truck};
}

/* ============ partners and flows ============ */
function km(a,b){const R=6371,toR=Math.PI/180,dLat=(b.lat-a.lat)*toR,dLon=(b.lon-a.lon)*toR;const h=Math.sin(dLat/2)**2+Math.cos(a.lat*toR)*Math.cos(b.lat*toR)*Math.sin(dLon/2)**2;return 2*R*Math.asin(Math.sqrt(h));}
function partners(code,dir){const me=CO[code];const list=COUNTRIES.filter(c=>c.c!==code).map(o=>{const d=Math.max(km(me,o),300);const w=dir==='exp'?Math.pow(o.M,.85)/Math.pow(d,.55):Math.pow(o.X,.85)/Math.pow(d,.55);return{c:o.c,w};});const tot=list.reduce((s,x)=>s+x.w,0);return list.map(x=>({c:x.c,share:x.w/tot*100})).sort((a,b)=>b.share-a.share);}
/* Route flows drawn on the map and globe: India with each focus market, plus the two transit corridors. */
const FLOWS=(()=>{const out=[];
  FOCUS_CODES.filter(c=>c!=='IN').forEach(c=>{const tr=FOCUS[c].trade;
    out.push({from:'IN',to:c,w:tr.exp,cat:c==='LK'?'mat':'agri'});
    out.push({from:c,to:'IN',w:tr.imp,cat:c==='CM'||c==='TD'?'mat':c==='LK'?'cons':'agri'});});
  out.push({from:'BJ',to:'NE',w:60,cat:'agri'},{from:'CM',to:'TD',w:60,cat:'mat'});
  return out.sort((x,y)=>y.w-x.w);})();

const PAYTERMS=['LC at sight','LC 60 days','Escrow on delivery','Documents against payment','Open account 30 days, insured'];
const INCOTERM_CODES=['EXW','FCA','FAS','FOB','CFR','CIF','CPT','CIP','DAP','DPU','DDP'];
/* ============ duties, Incoterms ============ */
const INCOTERMS=[
 ['EXW','Ex Works','BBBBBBB',0],['FCA','Free Carrier','SSBBBBB',0],['FAS','Free Alongside Ship','SSBBBBB',1],['FOB','Free On Board','SSBBBBB',1],
 ['CFR','Cost and Freight','SSSBBBB',1],['CIF','Cost, Insurance and Freight','SSSSBBB',1],['CPT','Carriage Paid To','SSSBBBB',0],['CIP','Carriage and Insurance Paid To','SSSSBBB',0],
 ['DAP','Delivered at Place','SSSSBBS',0],['DPU','Delivered at Place Unloaded','SSSSBBS',0],['DDP','Delivered Duty Paid','SSSSSSS',0]];
const IXCOLS=['Export clearance','Loading at origin','Main carriage','Cargo insurance','Import clearance','Duties & taxes','Delivery to door'];

/* Shared by the browser bundle and the Node server. In the browser `module` is undefined. */
if(typeof module==='object'&&module.exports){module.exports={FOCUS,FOCUS_CODES,REFS,DATA_SOURCES,hashStr,rng,pick,NOW,CATS,PRODUCTS,PM,CERTS,CM,COUNTRIES,CO,CUSTOMS,landModes,km,partners,FLOWS,PAYTERMS,INCOTERM_CODES,INCOTERMS,IXCOLS};}

/* ---- shared/network.js ---- */
/* ============ transport network: cities, seaports, airports and road legs ============
   Used by the Logistics view to price a shipment door to door:
   origin city -> road -> port or airport -> sea or air -> port or airport -> road -> destination city.
   Coordinates are rounded (about 2 decimal places) and road distances are great-circle distance times a
   circuity factor, with a few hand-set corridors. Planning estimates only: confirm with a forwarder.
   Port codes are UN/LOCODE; airport codes are IATA. Needs reference.js (COUNTRIES, CO, FOCUS, km). */
const NET={ports:{},airports:{},cities:{},byLoc:{},byIata:{}};
const NET_NAMES={TG:'Togo',GH:'Ghana',CI:"Cote d'Ivoire"};
function netPort(c,loc,n,lat,lon,note,o){const p=Object.assign({c,loc,n,lat,lon,note:note||''},o||{});(NET.ports[c]=NET.ports[c]||[]).push(p);NET.byLoc[loc]=p;}
function netApt(c,iata,n,lat,lon,note){const a={c,iata,n,lat,lon,note:note||''};(NET.airports[c]=NET.airports[c]||[]).push(a);NET.byIata[iata]=a;}
function netCity(c,n,lat,lon,o){(NET.cities[c]=NET.cities[c]||[]).push(Object.assign({c,n,lat,lon},o||{}));}

/* India: Gujarat first */
netPort('IN','INMUN','Mundra',22.74,69.7,'Gujarat. First port to quote for container cargo to Africa and Sri Lanka.',{pref:1});
netPort('IN','INHZA','Hazira',21.1,72.65,'South Gujarat. Container and industrial cargo.',{pref:2});
netPort('IN','INIXY','Kandla (Deendayal)',23.03,70.22,'Gujarat. Bulk, break-bulk and general cargo; check container service.',{pref:3});
netPort('IN','INNSA','Nhava Sheva (JNPA)',18.95,72.95,'Maharashtra. Broad carrier choice.',{pref:4});
netPort('IN','INTUT','Tuticorin',8.76,78.18,'Tamil Nadu. Closest container port for Sri Lanka.');
netPort('IN','INCOK','Cochin',9.97,76.27,'Kerala. Southern cargo.');
netApt('IN','AMD','Ahmedabad (Sardar Vallabhbhai Patel)',23.08,72.63,'Main air cargo airport for Gujarat.');
netApt('IN','STV','Surat',21.11,72.74,'Textile and diamond cargo; limited cargo flights.');
netApt('IN','BDQ','Vadodara',22.34,73.23,'Limited cargo flights.');
netApt('IN','BOM','Mumbai (Chhatrapati Shivaji)',19.09,72.87,'Largest cargo airport on the west coast; many airlines.');
netApt('IN','DEL','Delhi (Indira Gandhi)',28.56,77.1,'Largest cargo airport in India.');
netApt('IN','MAA','Chennai',12.99,80.17,'Southern cargo hub.');
netApt('IN','COK','Kochi',10.15,76.4,'Southern cargo.');
[['Ahmedabad',23.03,72.58],['Gandhinagar',23.22,72.65],['Surat',21.17,72.83],['Rajkot',22.3,70.8],['Vadodara',22.31,73.18],['Ankleshwar',21.63,73],['Morbi',22.82,70.84],['Mundra',22.84,69.72],['Mumbai',19.08,72.88],['Delhi',28.61,77.21],['Chennai',13.08,80.27],['Kochi',9.93,76.27]].forEach(x=>netCity('IN',...x));

/* Sri Lanka */
netPort('LK','LKCMB','Colombo',6.94,79.85,'Main container and transshipment hub.',{pref:1});
netPort('LK','LKHBA','Hambantota',6.12,81.11,'Ro-Ro, vehicles, bulk and industrial cargo.');
netPort('LK','LKTRR','Trincomalee',8.56,81.23,'Bulk and industrial cargo.');
netApt('LK','CMB','Colombo (Bandaranaike)',7.18,79.88,'Main air cargo airport.');
netApt('LK','HRI','Mattala Rajapaksa',6.28,81.12,'Limited cargo.');
[['Colombo',6.93,79.86],['Kandy',7.29,80.64],['Galle',6.03,80.22],['Negombo',7.21,79.84]].forEach(x=>netCity('LK',...x));

/* Benin */
netPort('BJ','BJCOO','Cotonou',6.35,2.43,'Principal seaport. Also a gateway for Niger.',{pref:1});
netApt('BJ','COO','Cotonou (Cadjehoun)',6.36,2.38,'Only international airport.');
[['Cotonou',6.37,2.39],['Porto-Novo',6.5,2.63],['Abomey-Calavi',6.45,2.35],['Parakou',9.34,2.63]].forEach(x=>netCity('BJ',...x));

/* Cameroon */
netPort('CM','CMDLA','Douala',4.05,9.69,'Main gateway; also serves Chad.',{pref:1});
netPort('CM','CMKBI','Kribi',2.94,9.91,'Deep-water container port.',{pref:2});
netApt('CM','DLA','Douala',4.01,9.72,'Main air cargo airport.');
netApt('CM','NSI',"Yaounde (Nsimalen)",3.72,11.55,'Capital airport.');
[['Douala',4.05,9.77],['Yaounde',3.85,11.5],['Kribi',2.94,9.91],['Bafoussam',5.48,10.42],['Ngaoundere',7.32,13.58],['Garoua',9.3,13.4]].forEach(x=>netCity('CM',...x));

/* Niger (landlocked: gateway ports are in neighbouring countries) */
netApt('NE','NIM','Niamey (Diori Hamani)',13.48,2.18,'Main airport.');
netApt('NE','ZND','Zinder',13.78,8.98,'Domestic and limited regional flights.');
[['Niamey',13.51,2.11],['Maradi',13.5,7.1],['Zinder',13.81,8.99],['Agadez',16.97,7.99]].forEach(x=>netCity('NE',...x));

/* Chad (landlocked) */
netApt('TD','NDJ',"N'Djamena",12.13,15.03,'Main airport.');
netApt('TD','MQQ','Moundou',8.62,16.07,'Regional airport.');
netApt('TD','AEH','Abeche',13.85,20.84,'Regional airport.');
[["N'Djamena",12.13,15.06],['Moundou',8.57,16.08],['Sarh',9.14,18.39],['Abeche',13.83,20.83]].forEach(x=>netCity('TD',...x));

/* Gateway ports in other countries, used by Niger and Chad */
netPort('TG','TGLFW','Lome',6.13,1.28,'Togo. Alternative gateway for Niger.');
netPort('GH','GHTEM','Tema',5.63,0.01,'Ghana. Alternative gateway for Niger.');
netPort('CI','CIABJ','Abidjan',5.3,-4.02,'Cote d\'Ivoire. Alternative gateway for Niger.');
netPort('NG','NGLOS','Lagos (Apapa)',6.45,3.37,'Nigeria. Reopened trucking route to Niger.');
NET.gateways={NE:['BJCOO','TGLFW','NGLOS','GHTEM','CIABJ'],TD:['CMDLA','CMKBI']};
/* border crossing and transit charges when cargo leaves the port's country (per tonne, days, fixed bond or escort) */
NET.transit={NE:{fee:30,days:8,fixed:350},TD:{fee:40,days:10,fixed:450}};
/* hand-set road corridors: "LOCODE>city" in km, where the direct line badly understates the road */
NET.road={"BJCOO>Niamey":1200,"BJCOO>Maradi":1500,"BJCOO>Zinder":1700,"TGLFW>Niamey":1450,"NGLOS>Niamey":1400,"NGLOS>Maradi":1250,"NGLOS>Zinder":1400,"GHTEM>Niamey":1700,"CIABJ>Niamey":2300,
  "CMDLA>N'Djamena":2000,"Douala>N'Djamena":2000,"Yaounde>N'Djamena":1850,"Cotonou>Niamey":1200,"CMKBI>N'Djamena":2150,"CMDLA>Moundou":1500,"CMKBI>Moundou":1650,"CMDLA>Sarh":1750,"CMDLA>Abeche":2600};
const NET_ROADF={IN:1,LK:1.1,BJ:1.2,CM:1.25,NE:1.3,TD:1.35,TG:1.2,GH:1.15,CI:1.15,NG:1.3};
const NET_CIRC={IN:1.25,LK:1.3,BJ:1.3,CM:1.4,NE:1.3,TD:1.4,TG:1.3,GH:1.3,CI:1.3,NG:1.35};

/* other markets get one city, port and airport from their country record, so every lane still prices */
COUNTRIES.forEach(k=>{
  if(!NET.cities[k.c])netCity(k.c,k.cities[0],k.lat,k.lon);
  if(!NET.airports[k.c])netApt(k.c,k.apt,k.apt+' airport',k.lat,k.lon,'Main international airport.');
  if(!NET.ports[k.c]&&!k.landlocked)netPort(k.c,k.loc,k.port,k.lat,k.lon,'Main container port.');
});
const netName=c=>(CO[c]&&CO[c].n)||NET_NAMES[c]||c;
const netCities=c=>NET.cities[c]||[];
const netAirports=c=>NET.airports[c]||[];
/** Sea ports usable for a country: its own, plus gateway ports abroad if it is landlocked. */
const netPorts=c=>(NET.ports[c]||[]).concat((NET.gateways[c]||[]).map(l=>NET.byLoc[l]).filter(Boolean));
function netRoadKm(a,b,loc){
  const o=loc&&NET.road[loc+'>'+b.n];if(o)return o;
  return Math.max(15,km(a,b)*(NET_CIRC[b.c]||NET_CIRC[a.c]||1.3));
}
/** Default city, then the default port or airport for it: preferred ports first if near, else the nearest. */
function netDefault(list,city){
  if(!list.length)return null;
  const pref=list.filter(x=>x.pref).sort((x,y)=>x.pref-y.pref).find(x=>km(city,x)<600);
  return pref||list.slice().sort((x,y)=>km(city,x)-km(city,y))[0];
}

/* ---- src/data.js ---- */
/* ============ live data (filled from the API) ============
   Reference tables (countries, products, certifications, Incoterms) come from shared/reference.js.
   Companies, banks and auctions come from the server. The arrays below are filled in place,
   so every view keeps reading them exactly as it did in the static demo. */
const BANKS=[],SUPPLIERS=[],BUYERS=[],RFQS=[],LOTS=[];
let BKM={},SM={};

function fill(arr,items){arr.length=0;items.forEach(x=>arr.push(x));}
function hydrateSuppliers(list){list.forEach(s=>{s.certs.forEach(c=>{c.exp=new Date(c.exp);});regTrust(s.companyId,s.name,'Supplier',s.trust,s.trustInfo);});fill(SUPPLIERS,list);SM=Object.fromEntries(SUPPLIERS.map(s=>[s.id,s]));}
function hydrateBuyers(list){list.forEach(b=>regTrust(b.companyId,b.name,'Buyer',b.trust,b.trustInfo));fill(BUYERS,list);}
function hydrateBanks(list){list.forEach(b=>regTrust('bank:'+b.id,b.name,'Bank',b.trust,b.trustInfo));fill(BANKS,list);BKM=Object.fromEntries(BANKS.map(b=>[b.id,b]));}
function hydrateAuction(it){
  it.dir=it.kind==='rfq'?-1:1;
  regTrust(it.who.companyId,it.who.name,'Company',it.who.trust,it.who.trustInfo);it.bids.forEach(b=>regTrust(b.companyId,b.name,'Company',b.trust,b.trustInfo));
  Object.defineProperty(it,'best',{configurable:true,get(){const ps=this.bids.map(b=>b.price);return ps.length?(this.dir<0?Math.min(...ps):Math.max(...ps)):this.ref;}});
  return it;}
function hydrateAuctions(list){list.forEach(hydrateAuction);fill(RFQS,list.filter(a=>a.kind==='rfq'));fill(LOTS,list.filter(a=>a.kind==='lot'));}

/* ---- src/api.js ---- */
/* ============ API client ============
   Same-origin JSON calls. The session lives in an HttpOnly cookie, never in JavaScript. */
const ME={user:null,company:null,ws:null};
async function api(path,opts={}){
  const o={method:opts.method||'GET',credentials:'same-origin',headers:{}};
  if(opts.body!==undefined){o.headers['Content-Type']='application/json';o.body=JSON.stringify(opts.body);}
  let r;try{r=await fetch('/api'+path,o);}catch(e){throw Object.assign(new Error('Cannot reach the server. Is it running?'),{code:'OFFLINE'});}
  const j=await r.json().catch(()=>({}));
  if(!r.ok){const e=new Error((j.error&&j.error.message)||('Request failed ('+r.status+')'));e.status=r.status;e.code=j.error&&j.error.code;
    if(r.status===401&&ME.user){ME.user=null;ME.company=null;ME.ws=null;renderAccount();}
    throw e;}
  return j;}
const post=(path,body)=>api(path,{method:'POST',body:body||{}});
const patch=(path,body)=>api(path,{method:'PATCH',body});

/** Site settings from the server: whether this environment carries sample listings. */
const SITE={sampleData:false};
async function loadSite(){try{Object.assign(SITE,await api('/site'));}catch(e){}renderFooter();}
function renderFooter(){const n=document.getElementById('ftNote');if(n&&SITE.sampleData&&!n.dataset.s){n.dataset.s='1';n.insertAdjacentText('beforeend',' This environment includes sample companies, bids and deals.');}}
async function loadMe(){const j=await api('/auth/me');ME.user=j.user;ME.company=j.company;ME.ws=null;if(state.trade)state.trade={sel:null};renderAccount();}
async function loadMarket(){const [s,b]=await Promise.all([api('/suppliers'),api('/buyers')]);hydrateSuppliers(s.suppliers);hydrateBuyers(b.buyers);}
async function loadAuctions(){hydrateAuctions((await api('/auctions')).auctions);}
async function loadBanks(){hydrateBanks((await api('/banks')).banks);}
async function loadWorkspace(){ME.ws=ME.user?await api('/workspace'):null;return ME.ws;}

const isBuyer=()=>ME.company&&ME.company.tradeRole==='BUYER';
const isSupplier=()=>ME.company&&ME.company.tradeRole==='SUPPLIER';
const isMine=companyId=>!!(ME.company&&companyId===ME.company.id);
const canManage=()=>!!(ME.company&&['OWNER','MANAGER'].includes(ME.company.role));

/** Runs an async action from a button: disables it, shows errors as toasts. */
async function act(btn,fn){if(btn){if(btn.disabled)return;btn.disabled=true;}
  try{return await fn();}catch(e){toast(e.message);}finally{if(btn&&btn.isConnected)btn.disabled=false;}}
/** Sends the visitor to sign in, then back to where they were. */
function needSignIn(msg){state.after=location.hash||'#overview';toast(msg||'Sign in to continue.');location.hash='login';}

/* ---- src/core.js ---- */
/* ============ core helpers ============ */
const $=(s,el=document)=>el.querySelector(s);
const $$=(s,el=document)=>[...el.querySelectorAll(s)];
const CUR={USD:{r:1,s:'$'},EUR:{r:.92,s:'€'},GBP:{r:.79,s:'£'},INR:{r:88,s:'₹'},AED:{r:3.6725,s:'AED '},CNY:{r:7.15,s:'¥'},JPY:{r:150,s:'¥'}};
const state={cache:{},cur:'USD',country:'IN',item:null,mpProduct:'all',mpCountry:'all',mpCert:'all',mpSort:'trust',mpShown:24,
  tab:{},lg:{from:'IN',to:'BJ',pid:'grain',qty:null,inco:'FOB',w:{cost:50,speed:30,co2:20},mode:null,week:0},
  pw:{from:'IN',to:'BJ',pid:'grain',qty:null,inco:'FOB',mode:'sea',doc:'invoice'},
  cert:{cat:'all',sel:null},bank:{sel:'MTB'},rec:{value:85000,trust:70,rel:'new',corr:'normal'},
  q:{role:'supplier',score:{}},
  deal:{stage:2,dispute:false}};
function money(usd,o={}){const c=CUR[state.cur];let v=usd*c.r;const a=Math.abs(v);let t;
  if(o.compact||(o.auto&&a>=1e6)){if(a>=1e9)t=(v/1e9).toFixed(a>=1e11?0:1)+'B';else if(a>=1e6)t=(v/1e6).toFixed(1)+'M';else if(a>=1e3)t=(v/1e3).toFixed(a>=1e5?0:1)+'K';else t=v.toFixed(0);}
  else{const d=o.d!==undefined?o.d:(a<100?2:0);t=v.toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});}
  return c.s+t;}
const fmt=(n,d=0)=>Number(n).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const icon=(n,cls='')=>`<svg class="ic ${cls}" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const esc=s=>String(s).replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
const dateS=d=>d.toLocaleDateString('en-GB',{day:'2-digit',month:'short',year:'numeric'});
function certChip(c){const m=CM[c.id];return `<span class="cert ${c.status==='soon'?'soon':''}" title="${esc(m.name)} · ${esc(c.no)} · expires ${dateS(c.exp)}">${icon('shield-check')}${esc(m.name.replace(' (USDA / EU)','').replace(' (India)',''))}</span>`;}
function spark(vals,w=120,h=30,col='var(--sea)',fill=true){const mn=Math.min(...vals),mx=Math.max(...vals),sp=(mx-mn)||1;const pts=vals.map((v,i)=>[i/(vals.length-1)*w,h-3-((v-mn)/sp)*(h-6)]);const d=pts.map((p,i)=>(i?'L':'M')+p[0].toFixed(1)+' '+p[1].toFixed(1)).join('');const last=pts[pts.length-1];
  return `<svg viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="trend">${fill?`<path d="${d}L${w} ${h}L0 ${h}Z" fill="${col}" opacity=".14"/>`:''}<path d="${d}" fill="none" stroke="${col}" stroke-width="1.6"/><circle cx="${last[0]}" cy="${last[1]}" r="2.6" fill="${col}"/></svg>`;}
function opts(arr,sel,fn){return arr.map(x=>{const [v,l]=fn(x);return `<option value="${v}" ${v===sel?'selected':''}>${esc(l)}</option>`;}).join('');}
const focusC=()=>FOCUS_CODES.map(c=>CO[c]);
const cOpts=(sel,only)=>{const g=a=>opts(a,sel,c=>[c.c,c.n]);return only?g(focusC()):`<optgroup label="Conclave markets">${g(focusC())}</optgroup><optgroup label="Other markets">${g(COUNTRIES.filter(c=>!c.focus))}</optgroup>`;};
const pOpts=(sel)=>opts(PRODUCTS,sel,p=>[p.id,p.name]);
/** Loading placeholder: a labelled skeleton card (screen readers hear the label). */
const skeleton=(label,lines=3)=>`<div class="card stack" role="status" aria-label="${esc(label)}"><div class="skel" style="width:32%"></div>${Array.from({length:lines},(_,i)=>`<div class="skel" style="width:${[92,78,64,85][i%4]}%"></div>`).join('')}</div>`;
function toast(msg){const t=$('#toast');t.textContent=msg;t.style.display='block';clearTimeout(toast.h);toast.h=setTimeout(()=>t.style.display='none',2600);}
function openModal(html){const m=$('#modal');m.innerHTML=`<div class="dlg" role="dialog" aria-modal="true"><button class="btn sm ghost x" data-close>Close</button>${html}</div>`;m.classList.add('open');m.scrollTop=0;document.body.style.overflow='hidden';}
/** In-page confirmation (replaces window.confirm). Resolves true only when the user confirms. */
function confirmSheet(o){return new Promise(res=>{const m=$('#modal');
  m.innerHTML=`<div class="dlg sheet" role="alertdialog" aria-modal="true" aria-labelledby="csT" aria-describedby="csB"><h3 id="csT">${esc(o.title)}</h3><p id="csB">${esc(o.body)}</p><div class="acts"><button class="btn ghost" data-cs="0">${esc(o.cancel||'Cancel')}</button><button class="btn ${o.danger?'danger':'primary'}" data-cs="1">${esc(o.confirm)}</button></div></div>`;
  m.classList.add('open');document.body.style.overflow='hidden';let settled=false;
  const done=v=>{if(settled)return;settled=true;document.removeEventListener('keydown',key);closeModal();res(v);};
  const key=e=>{if(e.key==='Escape')done(false);};document.addEventListener('keydown',key);
  $$('[data-cs]',m).forEach(b=>b.onclick=()=>done(b.dataset.cs==='1'));m.addEventListener('click',e=>{if(e.target===m)done(false);},{once:true});
  $('[data-cs="1"]',m).focus();});}
function closeModal(){const m=$('#modal');m.classList.remove('open');m.innerHTML='';document.body.style.overflow='';}
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});
document.addEventListener('click',e=>{if(e.target.id==='modal'||e.target.closest('[data-close]'))closeModal();});
/* One shared lane (from, to, product, quantity, Incoterm). Overview, Logistics and Paperwork read and write it, so
   a visitor describes the shipment once. Remembered in localStorage when available. */
const LANE_KEY='gte.lane.v2';
state.lane={from:'IN',to:'BJ',pid:'grain',qty:null,inco:'FOB'};
try{const s=JSON.parse(localStorage.getItem(LANE_KEY)||'null');
  if(s&&CO[s.from]&&CO[s.to]&&s.from!==s.to&&PM[s.pid]&&INCOTERM_CODES.includes(s.inco))state.lane={from:s.from,to:s.to,pid:s.pid,qty:s.qty>0?+s.qty:null,inco:s.inco};}catch(e){}
function saveLane(){try{localStorage.setItem(LANE_KEY,JSON.stringify(state.lane));}catch(e){}}
function bindLane(o,keys){keys.forEach(k=>Object.defineProperty(o,k,{enumerable:true,configurable:true,
  get(){return state.lane[k];},
  set(v){const l=state.lane;if(k==='pid'&&v!==l.pid)l.qty=null;l[k]=v;saveLane();}}));return o;}
bindLane(state.lg,['from','to','pid','qty','inco']);bindLane(state.pw,['from','to','pid','qty','inco']);state.home=bindLane({},['from','to','pid']);

/* ============ glossary: plain-language help for trade jargon ============ */
const GLOSSARY={
  incoterm:['Incoterm','A standard code that says who arranges and pays each leg of the journey, and where risk passes from seller to buyer.'],
  fob:['FOB: Free On Board','Seller delivers the goods on board the ship at the origin port. From there the buyer pays and carries the risk.'],
  cif:['CIF: Cost, Insurance and Freight','Seller pays freight and insurance to the destination port. Risk still passes to the buyer once the goods are loaded.'],
  exw:['EXW: Ex Works','Buyer collects from the seller\'s premises and handles everything after. The least work for the seller.'],
  hs:['HS code','Harmonised System code. A standard number for a type of product, used by customs to set duty and taxes. Shown here as an indicative code.'],
  landed:['Landed cost','Everything it costs to get the goods to the buyer\'s door: price, freight, insurance, duty and taxes.'],
  cet1:['CET1 capital','Common Equity Tier 1 ratio. How much of a bank\'s risk-weighted assets are covered by its strongest capital. Higher means a safer bank.'],
  lc:['LC: Letter of credit','A bank\'s promise to pay the seller once the agreed documents are presented. Issue time and fee vary by bank.'],
  bl:['B/L: Bill of lading','The document issued by the carrier that proves the goods were shipped, and who may collect them.'],
  cmr:['CMR','The consignment note used for international road freight.'],
  rfq:['RFQ: Request for quotation','A buyer posts what they need and suppliers send offers.'],
  reverse:['Reverse auction','The buyer posts a request and suppliers bid the price down. On GTE bids are ranked on price, trust and lead time together, not on price alone.'],
  forward:['Forward auction','The supplier lists a lot and buyers bid the price up. The highest valid bid wins.'],
  escrow:['Escrow','A neutral account holds the buyer\'s money and releases it in steps as shipping milestones are confirmed. Here it is a simulated ledger: no real money moves.']
};
function term(k,label){const g=GLOSSARY[k];return g?`<span class="term" role="button" tabindex="0" data-term="${k}">${label||g[0].split(':')[0]}</span>`:(label||k);}
let tipEl=null;
function hideTip(){if(tipEl){tipEl.remove();tipEl=null;}}
function showTip(el){hideTip();const g=GLOSSARY[el.dataset.term];if(!g)return;
  tipEl=document.createElement('div');tipEl.className='tip';tipEl.setAttribute('role','tooltip');
  tipEl.innerHTML=`<b>${g[0]}</b><p>${g[1]}</p><button class="linkish" data-gloss>See all terms</button>`;document.body.appendChild(tipEl);
  const r=el.getBoundingClientRect(),w=tipEl.offsetWidth,h=tipEl.offsetHeight;
  let x=Math.min(Math.max(8,r.left),window.innerWidth-w-8),y=r.bottom+8;if(y+h>window.innerHeight-8)y=Math.max(8,r.top-h-8);
  tipEl.style.left=x+'px';tipEl.style.top=y+'px';}
function refLine(p){return p.ref?`<span class="fs-13 mute">Reference price: ${money(p.usd)} per ${p.unit}. <span class="dim">${esc(p.ref.src)}.</span></span>`:`<span class="fs-13 mute">Indicative planning price: ${money(p.usd)} per ${p.unit}. Not a market quote.</span>`;}
function openSources(){hideTip();openModal(`<h2 class="fs-28 mb-2">Where the data comes from</h2><p class="sub">Published figures are used wherever a public source exists, with the source and date. Anything else is marked as an estimate.</p><dl class="gloss">${DATA_SOURCES.map(g=>`<dt>${g[0]}</dt><dd>${g[1]}</dd>`).join('')}</dl>`);}
function openGlossary(){hideTip();openModal(`<h2 class="fs-28 mb-2">Trade terms in plain language</h2><dl class="gloss">${Object.values(GLOSSARY).map(g=>`<dt>${g[0]}</dt><dd>${g[1]}</dd>`).join('')}</dl>`);}
document.addEventListener('click',e=>{
  const t=e.target.closest('.term');if(t){e.preventDefault();e.stopPropagation();tipEl&&tipEl._for===t?hideTip():(showTip(t),tipEl&&(tipEl._for=t));return;}
  if(e.target.closest('[data-gloss]')){e.preventDefault();openGlossary();return;}
  if(e.target.closest('[data-sources]')){e.preventDefault();openSources();return;}
  if(tipEl&&!e.target.closest('.tip'))hideTip();});
document.addEventListener('keydown',e=>{const t=e.target.closest&&e.target.closest('.term');if(t&&(e.key==='Enter'||e.key===' ')){e.preventDefault();showTip(t);tipEl&&(tipEl._for=t);}});
window.addEventListener('hashchange',hideTip);window.addEventListener('scroll',hideTip,{passive:true});

/* Trust is the only reputation signal. Every score is clickable and explains itself. */
const TRUST={};
function regTrust(key,name,kind,score,info){if(key&&info)TRUST[key]={name,kind,score,info};}
const trustBand=t=>t>=85?['Very high','good']:t>=75?['High','good']:t>=60?['Fair','warn']:['Building','sea'];
function trustChip(t,key){const inner=`<b class="${t>=85?'':'m'}">${t}</b><span class="mute">trust</span>`;
  return key&&TRUST[key]?`<button type="button" class="trust trustbtn" data-trust="${esc(key)}" aria-label="Trust score ${t}. Show why.">${inner}<span class="why">why?</span></button>`:`<span class="trust">${inner}</span>`;}
function trustBreakdownHtml(info,opts={}){
  const P=info.parts,best=P.slice().sort((a,b)=>b.points/b.max-a.points/a.max)[0],worst=P.slice().sort((a,b)=>a.points/a.max-b.points/b.max)[0];
  return `<div class="tparts">${P.map(p=>{const f=p.points/p.max;return `<div class="tpart"><div class="row between"><b class="fs-14">${esc(p.label)}</b><span class="num mono fs-13">${p.points.toFixed(p.points%1?1:0)} <span class="dim">/ ${p.max}</span></span></div>
    <div class="meter"><i style="width:${f*100}%;background:${f>=.8?'var(--good)':f>=.5?'var(--sea)':'var(--warn)'}"></i></div>
    <div class="fs-13 mt-1"><span class="c-text">${esc(p.value)}</span>${p.data?` <span class="chip ${p.data==='real'?'good':'sim'}" style="margin-left:6px">${p.data==='real'?'Published':'Estimate'}</span>`:''}</div><div class="dim fs-12">${esc(p.detail)}</div>${p.products?`<div class="mt-2"><div class="mute mono fs-12 ls-wide upper mb-1">Feedback by product</div>${p.products.length?`<div class="row">${p.products.map(x=>`<span class="chip">${esc(PM[x.pid]?PM[x.pid].name:x.pid)} · ${Math.round(x.fav*100)}% favourable · ${x.n} ${x.n===1?'review':'reviews'}${x.demo?' (baseline)':''}</span>`).join('')}</div>`:'<span class="dim fs-12">No product feedback yet. It appears here as deals complete.</span>'}</div>`:''}</div>`;}).join('')}</div>
   ${opts.noSummary?'':`<p class="mute fs-13 mt-4">${info.isNew?esc(info.note):`Strongest: <b class="c-text">${esc(best.label)}</b>. Weakest: <b class="c-text">${esc(worst.label)}</b>.`}</p>`}`;
}
function openTrust(key){
  const T=TRUST[key];if(!T)return;const [band,cls]=trustBand(T.score);const info=T.info;
  openModal(`<div class="cap">${esc(T.kind)} trust score</div><div class="row between" style="margin-right:60px;align-items:flex-end"><h2 class="fs-28 mt-1">${esc(T.name)}</h2><div class="tr"><div class="num font-d fs-40 brass">${T.score}</div><span class="chip ${cls}">${band} · out of 100</span></div></div>
   <p class="mute mt-3 mb-4" style="max-width:62ch">Trust is the only reputation measure on the exchange. It is a sum of the parts below, each with a maximum, so you can see exactly where the points come from.</p>
   ${trustBreakdownHtml(info)}
   ${info.basis==='demo'&&SITE.sampleData?'<div class="callout mt-4"><b>Sample listing.</b> This company is sample data in this environment, so its inputs are not measured records.</div>':''}${info.basis==='mixed'&&info.note?`<div class="callout mt-4">${esc(info.note)}</div>`:''}
   <div class="row mt-5"><button class="btn" data-close>Close</button></div>`);
}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-trust]');if(!b)return;e.preventDefault();e.stopPropagation();openTrust(b.dataset.trust);},true);
const cleanups=[];const onCleanup=fn=>cleanups.push(fn);
function cleanup(){while(cleanups.length){try{cleanups.pop()();}catch(e){}}}
const reduceMotion=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Lane strip: the signature component. Origin and destination UN/LOCODEs joined by the mode line. */
function laneStrip(from,to,o={}){const A=CO[from],B=CO[to];if(!A||!B)return '';
  const a=o.a||{code:A.loc,name:`${A.port}, ${A.n}`},b=o.b||{code:B.loc,name:`${B.port}, ${B.n}`};
  return `<div class="lane ${o.cls||''}" role="img" aria-label="${esc(`${a.name} to ${b.name}${o.mid?', '+o.mid:''}`)}"><div class="track"><span class="code">${esc(a.code)}</span><div class="line">${o.mid?`<span>${esc(o.mid)}</span>`:''}</div><span class="code">${esc(b.code)}</span></div>
    <div class="names"><span>${esc(a.name)}</span>${o.note?`<span>${esc(o.note)}</span>`:''}<span>${esc(b.name)}</span></div></div>`;}

/* Design tokens for canvas and SVG drawing (CSS custom properties, read once). */
const TOKC={};const tok=n=>TOKC[n]||(TOKC[n]=getComputedStyle(document.documentElement).getPropertyValue('--'+n).trim());

/* ============ world map ============ */
const LAND=[
 [[-168,66],[-156,71],[-125,70],[-95,72],[-82,69],[-64,60],[-56,52],[-66,45],[-70,42],[-76,35],[-81,31],[-80,25],[-83,29],[-90,29],[-97,26],[-97,21],[-90,21],[-87,21],[-88,16],[-83,10],[-79,8],[-83,8],[-87,13],[-92,14],[-96,16],[-105,20],[-106,23],[-112,29],[-115,30],[-117,32],[-121,35],[-124,40],[-124,47],[-130,54],[-140,60],[-150,60],[-160,58],[-165,62]],
 [[-73,78],[-60,82],[-30,83],[-20,75],[-22,70],[-40,62],[-50,64],[-55,70],[-68,76]],
 [[-85,22],[-80,23],[-74,20],[-78,20]],
 [[-77,8],[-72,12],[-62,10],[-52,5],[-50,0],[-44,-2],[-35,-5],[-35,-9],[-39,-15],[-41,-22],[-48,-26],[-53,-34],[-58,-35],[-57,-39],[-65,-41],[-66,-47],[-69,-52],[-68,-55],[-72,-54],[-75,-48],[-73,-40],[-71,-30],[-70,-18],[-76,-14],[-81,-5],[-80,0],[-77,4]],
 [[-9,37],[-9,43],[-1,43.5],[-4,48],[2,51],[8,54],[8,57],[10,54],[14,54],[22,54.5],[24,59.5],[30,60],[34,66],[41,67],[44,68],[60,69],[70,73],[80,73],[100,77],[112,74],[130,71],[140,72],[160,70],[170,70],[180,67],[180,65],[172,64],[163,62],[156,61],[150,59.5],[142,59],[137,54],[140,52],[138,47],[133,43],[130,42.5],[128,38.6],[129.5,37],[129,35],[126.5,34.5],[126,37],[125,39.5],[122,40],[121,39],[118,38],[122,37],[119,35],[121,32],[122,30],[120,26],[117,23.5],[113,22],[110,21],[108,21.5],[106,20],[106.5,18],[109,15],[109,12],[107,10.5],[105,8.7],[104,10.5],[102,12],[100.5,13.5],[99.5,13],[100,10],[100.5,7],[102,6],[103.5,4],[104,1.4],[103,2],[101,3],[100,6],[98,8],[98,10],[97,16],[94,17],[91,22],[88,21.5],[86,20],[80,15],[80,10],[77,8],[73,16],[72,21],[68,23],[66,25],[61,25],[57,26],[54,27],[50,30],[48,30],[50,26],[52,24],[54,24],[56,26],[56.5,24.5],[58.5,23.5],[59,22],[57,19],[55,17],[52,16],[45,13],[43,13],[42,17],[35,28],[34.5,31.5],[36,35],[33,36.5],[30,36.5],[27,37],[26,40.8],[23,40],[24,38],[22.5,36.5],[21,38],[21,40],[19.5,41.5],[16,43],[13.5,45.5],[12.3,45],[12.5,44],[14,42],[16,41.5],[18.5,40],[16.5,38.5],[15.7,40],[13,41.5],[10.5,43],[8.5,44.3],[6,43],[3,43.2],[3,42],[0,39.5],[-1,37.5],[-5,36]],
 [[130.5,31],[132,34],[135,35],[137,37],[139.5,38],[140,40.5],[141.5,41],[142,39],[141,36],[140,35],[137,34.5],[135,33.5],[133,33.8],[131,33]],
 [[140,42],[141.5,45.4],[145.5,43.5],[143,42]],
 [[-5.5,50],[1.5,51],[1.8,53],[-2,56],[-2,57.5],[-3,58.6],[-5.5,58.5],[-6,56],[-3,54.5],[-5,52]],
 [[-10,52],[-6,52],[-6,55],[-8,55.2],[-10,54]],
 [[-24,65],[-14,66],[-14,64.5],[-22,63.5]],
 [[5,59],[5,62],[11,65],[14,68],[19,70],[26,71],[30,70],[28,66],[24,65.5],[21,63],[19,60],[17,57],[13,55.5],[11,58.5],[8,58]],
 [[-10,30],[-6,36],[-2,35.2],[10,37],[11,33],[20,32],[25,31.7],[32,31.2],[32.5,30],[34,27],[37,21],[39,15],[43,12],[51,12],[51,10],[48,5],[41,-2],[40,-10],[40,-15],[35,-20],[35,-25],[32.5,-28.5],[27,-33.5],[20,-35],[18,-32],[15,-26],[12,-17],[13,-11],[12,-5],[9,-1],[9.5,4],[6,4.3],[4,6.3],[-2,5],[-8,4.5],[-13,8],[-17,13.5],[-17,21],[-13,27.5]],
 [[44,-25],[47,-25],[50,-15],[49.5,-12],[47,-15],[44,-20]],
 [[114,-22],[122,-18],[129,-15],[132,-11.5],[137,-12],[136,-15.5],[141,-17],[142,-11],[146,-19],[153,-26],[153,-30],[150,-37.5],[146,-39],[141,-38],[138,-35],[135,-35],[131,-31.5],[124,-33.5],[116,-35],[115,-31],[114,-26]],
 [[173,-35],[178,-37.5],[175,-41.5],[174,-39]],[[172.5,-40.5],[174,-41.7],[170.5,-46],[167,-46],[168,-44]],
 [[95,5.5],[98,4],[104,-1.5],[106,-4],[104,-5.8],[101,-3],[98,0.5]],[[105.5,-6],[114.5,-7.5],[114,-8.5],[106,-7.5]],
 [[109,1.5],[113,3],[117,7],[119,5],[118,1],[116,-4],[111,-3],[109,-1]],[[131,-1],[141,-2.5],[148,-6],[150,-10],[142,-9.5],[138,-8],[132,-4]],
 [[120,18.5],[122,18],[122,14],[124,12.5],[121,13.5],[120,15]],[[122,8],[126,9],[126,6.5],[124,6.5]],[[120,22],[122,25],[121.5,25.3],[120,23.5]],[[80,6],[82,7.5],[80,9.5]]];
const HOLES=[[[-95,59],[-92,57],[-82,55],[-79,52],[-78,56],[-77,62],[-86,64],[-94,62]],[[28,41.5],[28,44],[30,46],[34,45.5],[38,47],[40,43],[41.5,41],[36,41.5],[31,41.2]],[[47,45],[50,46],[53,45],[53,41],[54,37],[50,37],[49,40]],[[17,57],[19,60],[22,60],[24,59.5],[22,56.5],[19,55]]];
function inPoly(x,y,p){let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const xi=p[i][0],yi=p[i][1],xj=p[j][0],yj=p[j][1];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c;}return c;}
const LANDPTS=(()=>{const pts=[];let row=0;for(let lat=76;lat>=-56;lat-=2.3,row++){for(let lon=-179;lon<=180;lon+=2.3){const lo=lon+(row%2)*1.15;if(LAND.some(p=>inPoly(lo,lat,p))&&!HOLES.some(p=>inPoly(lo,lat,p)))pts.push([lo,lat]);}}return pts;})();

function WorldMap(box,o){
  const canvas=document.createElement('canvas');box.prepend(canvas);const ctx=canvas.getContext('2d');
  let W=0,H=0,dpr=1,raf=0,base=document.createElement('canvas'),hover=null,running=true;
  const cat2col={tech:tok('cat-tech'),agri:tok('cat-agri'),chem:tok('cat-chem'),mat:tok('cat-mat'),cons:tok('cat-cons')};
  const nodes=o.nodes||COUNTRIES;let arcs=o.arcs||[];
  const V=o.view;
  const proj=V?(lon,lat)=>[(lon-V.lon0)/(V.lon1-V.lon0)*W,(V.lat1-lat)/(V.lat1-V.lat0)*H]:(lon,lat)=>[(lon+180)/360*W,(76-lat)/132*H];
  function resize(){const r=box.getBoundingClientRect();W=Math.max(300,r.width);H=V?W*(V.lat1-V.lat0)/(V.lon1-V.lon0):W*132/360;dpr=window.devicePixelRatio||1;canvas.width=W*dpr;canvas.height=H*dpr;canvas.style.height=H+'px';ctx.setTransform(dpr,0,0,dpr,0,0);
    base.width=W*dpr;base.height=H*dpr;const b=base.getContext('2d');b.setTransform(dpr,0,0,dpr,0,0);b.strokeStyle='rgba(120,170,220,.07)';b.lineWidth=1;
    if(!V){for(let lon=-180;lon<=180;lon+=30){const x=(lon+180)/360*W;b.beginPath();b.moveTo(x,0);b.lineTo(x,H);b.stroke();}
    for(let lat=-60;lat<=75;lat+=15){const y=(76-lat)/132*H;b.beginPath();b.moveTo(0,y);b.lineTo(W,y);b.stroke();}}
    b.fillStyle='rgba(125,170,215,.34)';const rad=V?Math.max(1.2,Math.min(3,W/(V.lon1-V.lon0)*.35)):Math.max(.9,W/1100*1.15);LANDPTS.forEach(p=>{const q=proj(p[0],p[1]);b.beginPath();b.arc(q[0],q[1],rad,0,6.283);b.fill();});
    if(!running||reduceMotion)frame(performance.now());}
  function pt(a,b,t){const dx=b[0]-a[0],dy=b[1]-a[1],dist=Math.hypot(dx,dy);const cx=(a[0]+b[0])/2,cy=Math.max(6,(a[1]+b[1])/2-dist*.17-6);const u=1-t;return [u*u*a[0]+2*u*t*cx+t*t*b[0],u*u*a[1]+2*u*t*cy+t*t*b[1]];}
  function frame(now){ctx.clearRect(0,0,W,H);ctx.drawImage(base,0,0,W,H);
    arcs.forEach((a,i)=>{const A=nodes.find(n=>n.c===a.from),B=nodes.find(n=>n.c===a.to);if(!A||!B)return;const p0=proj(A.lon,A.lat),p1=proj(B.lon,B.lat);
      const dim=hover&&hover!==a.from&&hover!==a.to;const col=a.col||cat2col[a.cat]||tok('sea');
      ctx.globalAlpha=dim?.08:(a.hot?1:.5);ctx.strokeStyle=col;ctx.lineWidth=a.hot?2.2:1;ctx.setLineDash(a.road?[5,4]:[]);ctx.beginPath();for(let k=0;k<=40;k++){const q=pt(p0,p1,k/40);k?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);}ctx.stroke();ctx.setLineDash([]);
      if(!dim){const n=a.hot?5:2;for(let k=0;k<n;k++){const t=((now/(a.hot?3200:5200)+k/n+i*.137)%1);const q=pt(p0,p1,t);ctx.globalAlpha=a.hot?1:.9;ctx.fillStyle=col;ctx.beginPath();ctx.arc(q[0],q[1],a.hot?3:2,0,6.283);ctx.fill();}}ctx.globalAlpha=1;});
    nodes.forEach(n=>{const q=proj(n.lon,n.lat);const on=hover===n.c||(o.active&&o.active()===n.c);const hot=arcs.some(a=>a.hot&&(a.from===n.c||a.to===n.c));
      ctx.fillStyle=on||hot?'rgba(228,176,74,.28)':'rgba(70,194,208,.16)';ctx.beginPath();ctx.arc(q[0],q[1],on?13:8,0,6.283);ctx.fill();
      ctx.fillStyle=on||hot?tok('brass'):tok('text');ctx.beginPath();ctx.arc(q[0],q[1],on?4:2.8,0,6.283);ctx.fill();
      if(o.labels||on||hot){ctx.fillStyle=on||hot?tok('brass-hi'):tok('text-2');ctx.font='12px "IBM Plex Mono",monospace';ctx.fillText(n.lab||n.c,q[0]+7,q[1]-6);}});
    if(running&&!reduceMotion)raf=requestAnimationFrame(frame);}
  function near(e){const r=canvas.getBoundingClientRect();const x=e.clientX-r.left,y=e.clientY-r.top;let best=null,bd=18;nodes.forEach(n=>{const q=proj(n.lon,n.lat);const d=Math.hypot(q[0]-x,q[1]-y);if(d<bd){bd=d;best=n;}});return best;}
  const tip=o.tip;
  canvas.addEventListener('mousemove',e=>{const n=near(e);hover=n?n.c:null;canvas.style.cursor=n&&o.onClick?'pointer':'default';
    if(tip){if(n){const q=proj(n.lon,n.lat);tip.style.display='block';tip.innerHTML=o.tipHtml?o.tipHtml(n):`<b>${n.n}</b>`;const tw=tip.offsetWidth;tip.style.left=Math.min(W-tw-8,Math.max(8,q[0]+14))+'px';tip.style.top=Math.max(8,q[1]-20)+'px';}else tip.style.display='none';}
    if(reduceMotion)frame(performance.now());});
  canvas.addEventListener('mouseleave',()=>{hover=null;if(tip)tip.style.display='none';if(reduceMotion)frame(performance.now());});
  canvas.addEventListener('click',e=>{const n=near(e);if(n&&o.onClick)o.onClick(n);});
  const ro=new ResizeObserver(()=>resize());ro.observe(box);resize();raf=requestAnimationFrame(frame);
  return {setArcs(a){arcs=a;if(reduceMotion)frame(performance.now());},stop(){running=false;cancelAnimationFrame(raf);ro.disconnect();}};
}

/* ============ rotating globe (decorative background) ============
   Orthographic dotted globe. Reuses LANDPTS and the route flows from the world map. Slow spin, arcs and travelling dots.
   Pauses off-screen and in hidden tabs; prefers-reduced-motion gets one still frame. */
function GlobeBg(canvas,o={}){
  const ctx=canvas.getContext('2d'),D=Math.PI/180,TILT=.42;
  let W=0,H=0,cx=0,cy=0,R=0,raf=0,rot=-35,prev=0,onscreen=true,alive=true;
  const vec=(lon,lat)=>{const l=lon*D,p=lat*D;return [Math.cos(p)*Math.sin(l),Math.sin(p),Math.cos(p)*Math.cos(l)];};
  const land=LANDPTS.map(p=>vec(p[0],p[1]));
  const NV=Object.fromEntries(COUNTRIES.filter(c=>c.focus).map(c=>[c.c,vec(c.lon,c.lat)]));
  const col={sea:tok('sea'),text:tok('text'),brass:tok('brass'),line:tok('line-strong'),cat:{tech:tok('cat-tech'),agri:tok('cat-agri'),chem:tok('cat-chem'),mat:tok('cat-mat'),cons:tok('cat-cons')}};
  const arcs=(o.arcs||[]).filter(a=>NV[a.from]&&NV[a.to]).map((a,i)=>{const A=NV[a.from],B=NV[a.to];
    const w=Math.acos(Math.max(-1,Math.min(1,A[0]*B[0]+A[1]*B[1]+A[2]*B[2])));return {A,B,w,sw:Math.sin(w)||1,col:col.cat[a.cat]||col.sea,i};});
  const ct=Math.cos(TILT),st=Math.sin(TILT);
  let cr=1,sr=0;
  const P=v=>{const x1=v[0]*cr-v[2]*sr,z1=v[0]*sr+v[2]*cr;return [cx+R*x1,cy-R*(v[1]*ct-z1*st),v[1]*st+z1*ct];};
  const onArc=(a,s)=>{const k=1+.2*Math.sin(Math.PI*s)*Math.min(1,a.w*.9),u=Math.sin((1-s)*a.w)/a.sw*k,t=Math.sin(s*a.w)/a.sw*k;
    return [a.A[0]*u+a.B[0]*t,a.A[1]*u+a.B[1]*t,a.A[2]*u+a.B[2]*t];};
  function size(){const r=canvas.getBoundingClientRect();W=r.width;H=r.height;const dpr=Math.min(2,window.devicePixelRatio||1);
    canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);
    const narrow=W<980;cx=narrow?W*.5:W*.7;cy=narrow?H*.36:H*.38;R=narrow?Math.min(W*.62,330):Math.min(W*.3,350);}
  function line(pts,alpha){ctx.globalAlpha=alpha;ctx.beginPath();let pen=false;for(const q of pts){if(q[2]>.02){pen?ctx.lineTo(q[0],q[1]):ctx.moveTo(q[0],q[1]);pen=true;}else pen=false;}ctx.stroke();}
  function frame(now){
    const r=rot*D;cr=Math.cos(r);sr=Math.sin(r);
    ctx.clearRect(0,0,W,H);
    // sphere body and rim
    const g=ctx.createRadialGradient(cx-R*.3,cy-R*.35,R*.1,cx,cy,R);g.addColorStop(0,'rgba(40,90,140,.28)');g.addColorStop(1,'rgba(8,19,31,.05)');
    ctx.globalAlpha=1;ctx.fillStyle=g;ctx.beginPath();ctx.arc(cx,cy,R,0,6.2832);ctx.fill();
    ctx.strokeStyle=col.line;ctx.lineWidth=1.2;ctx.globalAlpha=.7;ctx.stroke();
    // graticule
    ctx.lineWidth=.8;
    for(let lat=-60;lat<=60;lat+=30){const pts=[];for(let lo=0;lo<=360;lo+=6)pts.push(P(vec(lo,lat)));line(pts,.22);}
    for(let lo=0;lo<360;lo+=30){const pts=[];for(let la=-90;la<=90;la+=6)pts.push(P(vec(lo,la)));line(pts,.22);}
    // land dots: smaller toward the limb
    ctx.fillStyle=col.sea;ctx.globalAlpha=.85;
    for(let i=0;i<land.length;i++){const q=P(land[i]);if(q[2]<=0)continue;const s=1+1.4*q[2];ctx.fillRect(q[0]-s/2,q[1]-s/2,s,s);}
    // route arcs
    ctx.lineWidth=1;
    for(const a of arcs){const pts=[];for(let k=0;k<=40;k++)pts.push(P(onArc(a,k/40)));ctx.strokeStyle=a.col;ctx.lineWidth=1.2;line(pts,.7);}
    // travelling dots
    for(const a of arcs){for(let k=0;k<2;k++){const s=((now/(7000+(a.i%5)*1100)+a.i*.137+k*.5)%1),q=P(onArc(a,s));if(q[2]<=.05)continue;
      ctx.globalAlpha=.95;ctx.fillStyle=a.col;ctx.beginPath();ctx.arc(q[0],q[1],1.9,0,6.2832);ctx.fill();}}
    // country nodes
    for(const c in NV){const q=P(NV[c]);if(q[2]<=.05)continue;
      ctx.globalAlpha=.16;ctx.fillStyle=col.sea;ctx.beginPath();ctx.arc(q[0],q[1],7,0,6.2832);ctx.fill();
      ctx.globalAlpha=.95;ctx.fillStyle=col.text;ctx.beginPath();ctx.arc(q[0],q[1],2.2,0,6.2832);ctx.fill();}
    ctx.globalAlpha=1;
  }
  function loop(now){if(!alive)return;raf=requestAnimationFrame(loop);
    if(!onscreen||document.hidden){prev=0;return;}
    const dt=prev?Math.min(80,now-prev):0;prev=now;rot+=dt*.005;frame(now);}
  size();frame(performance.now());
  const ro=new ResizeObserver(()=>{size();frame(performance.now());});ro.observe(canvas);
  const io=new IntersectionObserver(e=>{onscreen=e[0].isIntersecting;});io.observe(canvas);
  if(!reduceMotion)raf=requestAnimationFrame(loop);
  return {stop(){alive=false;cancelAnimationFrame(raf);ro.disconnect();io.disconnect();}};
}

/* ============ router ============ */
const VIEWS={};
const NAV_GROUPS=[['Explore',[['overview','Overview'],['countries','Countries'],['opportunities','Opportunities'],['supply','Gujarat supply'],['marketplace','Marketplace'],['certs','Certifications']]],['Plan a shipment',[['logistics','Logistics'],['paperwork','Paperwork']]],['Trade',[['trade','Trade pipeline'],['bidding','Bidding'],['finance','Banks & trust']]]];
const NAV=NAV_GROUPS.flatMap(g=>g[1]);
function renderNav(cur){
  $('#nav').classList.remove('open');
  $('#nav').innerHTML=`<button class="navtoggle" id="navT" aria-expanded="false" aria-controls="navP"><i class="burger" aria-hidden="true"></i>Menu</button><div class="navpanel" id="navP">${NAV_GROUPS.map(([g,items])=>`<div class="ng ${items.some(i=>i[0]===cur)?'on':''}"><button class="ngb" aria-expanded="false" aria-haspopup="true">${g}</button><div class="ngm">${items.map(([id,t])=>`<a href="#${id}" class="${id===cur?'on':''}" ${id===cur?'aria-current="page"':''}>${t}</a>`).join('')}</div></div>`).join('')}</div>`;
  const nav=$('#nav'),T=$('#navT');
  const closeAll=()=>{nav.classList.remove('open');T.setAttribute('aria-expanded','false');$$('.ng.open',nav).forEach(g=>{g.classList.remove('open');$('.ngb',g).setAttribute('aria-expanded','false');});};
  T.onclick=()=>{const o=!nav.classList.contains('open');closeAll();if(o){nav.classList.add('open');T.setAttribute('aria-expanded','true');}};
  $$('.ngb',nav).forEach(b=>b.onclick=()=>{const g=b.parentElement,o=!g.classList.contains('open');closeAll();if(o){g.classList.add('open');b.setAttribute('aria-expanded','true');}});
  nav._closeAll=closeAll;
}
document.addEventListener('click',e=>{const nav=$('#nav');if(nav&&nav._closeAll&&!e.target.closest('#nav')||e.target.closest('#nav .ngm a,#nav .navpanel>.ng a'))nav&&nav._closeAll&&nav._closeAll();});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const nav=$('#nav');nav&&nav._closeAll&&nav._closeAll();hideTip();}});
const TITLES={login:'Sign in',signup:'Create account',workspace:'Workspace'};
function route(){state.cache={};const id=(location.hash||'#overview').slice(1);const v=VIEWS[id]||VIEWS.overview;const key=VIEWS[id]?id:'overview';cleanup();closeModal();renderNav(key);renderAccount(key);const root=$('#view');root.innerHTML='';v(root);window.scrollTo(0,0);const nv=NAV.find(n=>n[0]===key);document.title=(key==='overview'?'':(nv?nv[1]:TITLES[key])+' · ')+'Global Trade Exchange';}
function renderAccount(cur){const el=$('#acct');if(!el)return;cur=cur||(location.hash||'#overview').slice(1);
  el.innerHTML=ME.user?`<a class="btn sm ${cur==='workspace'?'primary':''}" href="#workspace" title="${esc(ME.user.email)}">${esc(ME.company?ME.company.name:ME.user.name)}</a>`
    :`<a class="btn sm ${cur==='login'||cur==='signup'?'primary':''}" href="#login">Sign in</a>`;}
window.addEventListener('hashchange',route);
function rerender(){const y=window.scrollY;const id=(location.hash||'#overview').slice(1);const v=VIEWS[id]||VIEWS.overview;cleanup();const root=$('#view');root.innerHTML='';v(root);window.scrollTo(0,y);}

/* ---- src/explore.js ---- */
/* ============ shared rows + modals ============ */
function supRow(s,showCountry){const p=PM[s.pid];return `<tr class="click" data-sup="${s.id}"><td><b>${esc(s.name)}</b><div class="dim fs-12">${CO[s.c].n} · ${esc(s.city)}</div></td><td class="r num">${money(s.price)}<span class="dim"> /${p.unit}</span></td><td>${trustChip(s.trust,s.companyId)}</td><td>${s.certs.slice(0,2).map(certChip).join(' ')}</td></tr>`;}
function buyRow(b){const p=PM[b.pid];return `<tr class="click" data-buy="${b.id}"><td><b>${esc(b.name)}</b><div class="dim fs-12">${CO[b.c].n} · ${esc(b.city)}${b.verified?' · <span class="good">verified</span>':''}</div></td><td class="r num">${fmt(b.monthly)} ${p.unit}/mo</td><td class="r num">${money(b.target)}<span class="dim"> /${p.unit}</span></td><td>${trustChip(b.trust,b.companyId)}</td></tr>`;}
function bindRows(el){$$('[data-sup]',el).forEach(r=>r.onclick=()=>openSupplier(r.dataset.sup));$$('[data-buy]',el).forEach(r=>r.onclick=()=>openBuyer(r.dataset.buy));}
function openSupplier(id){
  const s=SM[id],p=PM[s.pid],co=CO[s.c];
  openModal(`<div class="row between" style="margin-right:60px"><div><div class="cap">${co.n} · ${esc(s.city)} · ${s.id}</div><h2 class="fs-28 mt-1 mb-1">${esc(s.name)}</h2><div class="row">${s.isNew?'<span class="chip sea">New on the exchange</span>':`<span class="mute">${fmt(s.deals)} deals · ${s.onTime}% on time · member ${s.years} years</span>`}${s.verified?'':'<span class="chip warn">Verification pending</span>'}</div></div>${trustChip(s.trust,s.companyId)}</div>
  <p class="mute mt-4 mb-4" style="max-width:70ch">${esc(s.desc)}</p>
  <div class="grid g2">
   <div><h3 class="fs-15 mb-2">Open price list · ${esc(p.sku)}</h3>
    <div class="tw"><table class="tbl"><thead><tr><th>Order size</th><th class="r">Price per ${p.unit}</th><th class="r">Saving</th></tr></thead><tbody>${s.tiers.map((t,i)=>`<tr><td class="num">${fmt(t.q)} ${p.unit}${i?'+':' (MOQ)'}</td><td class="r num"><b>${money(t.p)}</b></td><td class="r good">${i?'−'+Math.round((1-t.p/s.tiers[0].p)*100)+'%':'<span class="dim">Base</span>'}</td></tr>`).join('')}</tbody></table></div>
    <div class="mt-3">${refLine(p)}</div>
    <div class="row between mt-3"><span class="mute fs-13">30-day price</span>${spark(s.hist,150,34,'var(--brass)')}<span class="${s.chg7>=0?'warn':'good'} mono fs-12">${s.chg7>=0?'+':''}${s.chg7.toFixed(1)}% 7d</span></div>
    <div class="row mt-3"><span class="chip">${s.incoterm} ${esc(co.port)}</span><span class="chip">Lead ${s.lead} days</span><span class="chip">${fmt(s.cap)} ${p.unit}/month</span><span class="chip">HS ${p.hs}</span></div></div>
   <div><h3 class="fs-15 mb-2">Quality certifications</h3>
    <div class="stack gap-2">${s.certs.map(c=>`<div class="row between" style="padding:8px 10px;border:1px solid var(--line);border-radius:6px"><div>${certChip(c)}<div class="dim mono fs-12 mt-1">${esc(c.no)}</div></div><div class="tr fs-12"><div class="${c.status==='soon'?'warn':'good'}">${c.status==='soon'?'Renewal due':'Valid'}</div><div class="dim">to ${dateS(c.exp)}</div></div></div>`).join('')}</div>
    ${s.certs.length?'':'<p class="mute fs-13">No verified certificates yet.</p>'}<p class="dim fs-12 mt-2">Only certificates checked by the exchange appear here. Seeded certificate numbers are fictional.</p></div>
  </div>
  <div class="grid g4 mt-5">
   <div class="kpi"><b>${s.isNew?'New':s.onTime+'%'}</b><span>On-time delivery</span></div><div class="kpi"><b>${s.isNew?'New':s.dispute+'%'}</b><span>Disputes</span></div><div class="kpi"><b>${fmt(s.deals)}</b><span>Deals closed</span></div><div class="kpi"><b>${s.isNew?'New':s.resp+'h'}</b><span>Median reply</span></div></div>
  <hr class="hr">${isMine(s.companyId)?`<div class="row"><span class="chip brass">Your listing</span><a class="btn" href="#workspace" data-close>Manage in workspace</a><button class="btn" id="rqLog">Estimate landed cost</button></div>`:`<div class="row items-end"><label class="f" style="width:150px">Quantity (${p.unit})<input id="rq" type="number" min="1" value="${s.moq*2}"></label>
   <label class="f grow" style="min-width:200px">Note to supplier<input id="rqMsg" maxlength="1000" placeholder="Spec, destination port, timing"></label></div>
   <div class="row mt-3"><button class="btn primary" id="rqGo">Request quote</button><button class="btn" id="rqBid">Ask suppliers to bid</button><button class="btn" id="rqLog">Estimate landed cost</button></div>`}`);
  const rqGo=$('#rqGo');if(rqGo)rqGo.onclick=()=>{if(!ME.user){closeModal();return needSignIn('Sign in as a buyer to request quotes.');}
    if(!isBuyer())return toast('Only buyer companies can request supplier quotes.');
    const qty=Math.max(1,parseInt($('#rq').value)||s.moq);
    act(rqGo,async()=>{await post('/inquiries',{listingId:s.id,quantity:qty,message:$('#rqMsg').value.trim()||`Quote request for ${fmt(qty)} ${p.unit} of ${p.sku}.`});toast(`Quote request for ${fmt(qty)} ${p.unit} sent to ${s.name}.`);closeModal();});};
  const rqBid=$('#rqBid');if(rqBid)rqBid.onclick=()=>{state.newAuction=isBuyer()?{pid:s.pid,qty:Math.max(1,parseInt($('#rq').value)||s.moq),ref:s.price*1.03}:null;state.tab.bid='rfq';closeModal();location.hash='bidding';};
  $('#rqLog').onclick=()=>{state.lg.from=s.c;state.lg.pid=s.pid;state.lg.qty=Math.max(($('#rq')&&+$('#rq').value)||s.moq,1);closeModal();location.hash='logistics';};
}
function openBuyer(id){
  const b=BUYERS.find(x=>x.id===id),p=PM[b.pid],co=CO[b.c],bank=BKM[b.bank];
  openModal(`<div class="cap">${co.n} · ${esc(b.city)} · ${b.id}</div><h2 class="fs-28 mt-1 mb-1">${esc(b.name)}</h2><div class="row">${b.isNew?'<span class="chip sea">New on the exchange</span>':trustChip(b.trust,b.companyId)}<span class="mute">${b.deals} deals · member since ${b.since}</span>${b.verified?'<span class="chip good">Identity and bank verified</span>':'<span class="chip warn">Verification pending</span>'}</div>
  <div class="grid g3 mt-5 mb-5"><div class="kpi"><b>${fmt(b.monthly)}</b><span>${p.unit} / month wanted</span></div><div class="kpi"><b>${money(b.target)}</b><span>Target price / ${p.unit}</span></div><div class="kpi"><b>${esc(b.pay)}</b><span>Preferred payment</span></div></div>
  <p class="mute">Looking for <b class="c-text">${esc(p.sku)}</b> (HS ${p.hs}). Settles through <b class="c-text">${bank?esc(bank.name):'a partner bank'}</b>${bank?`, a bank with trust score ${trustChip(bank.trust,'bank:'+bank.id)}`:''}.</p>
  <hr class="hr">${isMine(b.companyId)?`<div class="row"><span class="chip brass">Your demand</span><a class="btn" href="#workspace" data-close>Manage in workspace</a></div>`:`<div class="row items-end"><label class="f grow" style="min-width:220px">Your offer<input id="byMsg" maxlength="1000" placeholder="Price, quantity per month, Incoterm, earliest shipment"></label></div>
  <div class="row mt-3"><button class="btn primary" id="byGo">Send an offer</button><button class="btn" id="byBid">Bid on this demand</button></div>`}`);
  const byGo=$('#byGo');if(byGo)byGo.onclick=()=>{if(!ME.user){closeModal();return needSignIn('Sign in as a supplier to send offers.');}
    if(!isSupplier())return toast('Only supplier companies can send offers to buyers.');
    const msg=$('#byMsg').value.trim();if(msg.length<1)return toast('Describe your offer first.');
    act(byGo,async()=>{await post('/inquiries',{demandId:b.id,message:msg});toast(`Offer sent to ${b.name}.`);closeModal();});};
  const byBid=$('#byBid');if(byBid)byBid.onclick=()=>{state.tab.bid='rfq';closeModal();location.hash='bidding';};
}

/* ============ OVERVIEW ============ */
function activityHtml(it){const d=it.data||{},a=`<b>${esc(it.actor)}</b>`,P=d.pid&&PM[d.pid];
  switch(it.kind){
    case 'cert_verified':return `${a} ${esc(d.cert)} certificate verified against issuer registry`;
    case 'price_move':return `${P?P.name:'Product'} price band moved ${d.pct>=0?'+':'−'}${Math.abs(d.pct).toFixed(1)}% in ${CO[d.c]?CO[d.c].n:''}`;
    case 'listing':return `${a} listed ${P?P.name:''} at ${money(d.price)}/${P?P.unit:'unit'}`;
    case 'auction':return `${a} posted ${esc(d.auctionId)}: ${fmt(d.qty)} ${P?P.unit+' '+P.name:''}`;
    case 'award':return `${a} awarded ${esc(d.auctionId)} to <b>${esc(d.winner)}</b>`;
    case 'customs':return `Shipment ${esc(d.dealId)} cleared customs at ${esc(d.port)}`;
    case 'released':return `Escrow released for deal ${esc(d.dealId)} after buyer acceptance`;
    case 'review':return `New ${esc(d.quarter)} ${esc(d.role)} feedback${PM[d.pid]?' on '+esc(PM[d.pid].name.toLowerCase()):''} counted for ${a}`;
    default:return a;}}
/* Home: the lane is the unit. Pick a product and two countries, see live prices, auctions and landed cost. */
function lanePreview(pid,from,to){
  const p=PM[pid];
  const local=SUPPLIERS.filter(s=>s.pid===pid&&s.c===from).sort((a,b)=>a.price-b.price);
  const any=SUPPLIERS.filter(s=>s.pid===pid&&s.c!==to).sort((a,b)=>a.price-b.price);
  const best=local[0]||any[0]||null;
  const auctions=[...RFQS,...LOTS].filter(a=>a.pid===pid&&isOpen(a));
  const qty=p.dq,q=quote(from,to,pid,qty,'FOB',0),top=rankModes(q,{cost:50,speed:30,co2:20})[0]||null;
  return {p,best,fromLocal:!!local[0],nLocal:local.length,auctions,qty,q,top,landedUnit:top?(q.value+top.total)/qty:null};
}
VIEWS.overview=function(root){
  const H=state.home||(state.home={pid:'grain',from:'IN',to:'BJ'});
  const rfq=RFQS.filter(isOpen).sort((a,b)=>a.end-b.end)[0]||RFQS[0];
  root.innerHTML=`<div class="page home"><canvas class="globe-bg" aria-hidden="true"></canvas><div class="wrap">
  <section class="hero">
   <div><div class="eyebrow">Global Trade Exchange · India, Africa and Sri Lanka</div>
    <h1 class="mt-4">Every trade lane, <em>priced, papered</em> and protected.</h1>
    <p class="lead">Compare open supplier prices, run auctions, plan the route and the paperwork, and settle each step through an escrow ledger. One lane at a time.</p>
    <div class="row"><a class="btn primary" href="#marketplace">Find suppliers</a><a class="btn" href="#logistics">Plan a shipment</a></div>
    <p class="dim fs-13 mt-5">The exchange records each milestone as the responsible side confirms it. Payments move through your bank; the exchange never holds funds.</p></div>
   <form class="picker" id="pk" aria-label="Price a trade lane">
    <div class="row between"><h3 class="fs-18">Price a lane</h3><span class="src" id="pkAsOf"></span></div>
    <div class="fields">
     <label class="f">Product<select id="pkP">${pOpts(H.pid)}</select></label>
     <label class="f">From<select id="pkF">${cOpts(H.from)}</select></label>
     <label class="f">To<select id="pkT">${cOpts(H.to)}</select></label></div>
    <div id="pkLane"></div>
    <div class="out" id="pkOut"></div>
   </form>
  </section>
  <div class="stats" id="stats" aria-live="polite">${['Open auctions','Supplier listings','Deals in escrow','Verified certificates'].map(l=>`<div><b class="skel" style="width:60px;height:34px"></b><span>${l}</span></div>`).join('')}</div>

  <section class="band"><header><div><h2>Conclave markets</h2><p>Five markets for Gujarat exporters and importers, in the order the market-entry assessment ranks them. Each shows what it imports from India and what it imports in total, and has a trade desk with official trade values, ports and the transit route.</p></div></header>
   <div class="grid g3" id="mkts">${FOCUS_CODES.filter(c=>c!=='IN').sort((a,b)=>FOCUS[a].rank-FOCUS[b].rank).map(c=>{const F=FOCUS[c],co=CO[c];return `<a class="card mkt" href="#countries" data-c="${c}"><div class="row between"><span class="cap">#${F.rank} · ${esc(F.geo)}</span><span class="chip ${F.opp==='Very high'||F.opp==='High'?'good':'warn'}">${F.opp}</span></div><h3 class="fs-20 mt-2">${co.n}</h3><div class="cap mt-2">Imports from India</div><div class="num fs-24 font-d brass">${money(F.trade.exp*1e6,{compact:true})}${F.trade.split==='approx'?' <small>approx.</small>':''}</div><div class="dim fs-12">${F.trade.fy} · about ${Math.round(F.trade.exp/F.allImp.usd*100)}% of its imports</div><div class="cap mt-3">Total imports, all countries</div><div class="num fs-20 font-d">${money(F.allImp.usd*1e6,{compact:true})}</div><div class="dim fs-12">${F.allImp.yr} · ${esc(F.allImp.src)}</div><div class="mute fs-13 mt-2">${co.landlocked?`Landlocked. Via ${esc(co.gw.port)}, ${co.gw.country==='BJ'?'Benin':'Cameroon'}.`:`Port ${esc(co.port)} · ${co.loc}`}</div></a>`;}).join('')}<a class="card mkt" href="#countries" data-c="IN"><div class="row between"><span class="cap">Home market · ${esc(FOCUS.IN.geo)}</span><span class="chip brass">Gujarat first</span></div><h3 class="fs-20 mt-2">India</h3><div class="num fs-22 font-d brass">Mundra · Hazira · Kandla</div><div class="dim fs-12">Gujarat ports, then JNPA as the benchmark</div><div class="mute fs-13 mt-2">Open the port desk</div></a></div><p class="dim fs-12 mt-3">Imports from India are India's reported exports to each market (Ministry of External Affairs briefs). Total imports come from UNCTAD, CEPII or the Central Bank of Sri Lanka, so periods and sources differ and the share is approximate.</p></section>

  <section class="band" id="gapBand"><header><div><h2>Biggest open gaps for India</h2><p>Products each conclave market buys from the world that India supplies little of. Real UN Comtrade data, 2023. Open the Opportunities tab for any other pair of countries.</p></div><a class="btn" href="#opportunities">Explore any country pair</a></header><div id="gapRows" class="card"><p class="mute">Loading trade data</p></div></section>

  <section class="band"><header><div><h2>Where goods move</h2><p>India's trade routes with Sri Lanka, Benin, Cameroon, Chad and Niger, sized by official bilateral trade. Select a country to open its trade desk.</p></div></header>
   <div class="mapbox" id="mapbox"><div class="maptip" id="tip"></div><div class="maplegend">${Object.values(CATS).map(c=>`<span><i style="background:${c.c}"></i>${c.n}</span>`).join('')}</div></div>
   <p class="dim fs-13 mt-3">Arcs follow India's bilateral trade with each market (Ministry of External Affairs briefs). The Benin to Niger and Cameroon to Chad arcs show the transit corridors for the two landlocked markets.</p></section>

  <section class="band"><header><div><h2>One lane, start to settlement</h2><p>The same deal, shown at each step it takes on the exchange.</p></div></header>
   <div class="moments">
    <a class="moment wide" href="#bidding" id="mAuction"></a>
    <a class="moment narrow" href="#logistics" id="mCost"></a>
    <a class="moment narrow" href="#paperwork" id="mDocs"></a>
    <a class="moment wide" href="#finance" id="mEscrow"></a>
   </div>
   <div class="row mt-5 fs-14"><span class="dim">Also on the exchange:</span><a href="#countries">Country intelligence</a><a href="#finance">Bank trust</a><a href="#certs">Certification library</a></div></section>

  <section class="band grid g31">
   <div class="card"><div class="row between"><div><h3>Live exchange feed</h3><div class="sub">Bids, listings, verifications and deal milestones as they happen.</div></div><span class="chip good"><span class="dot live"></span>Live</span></div><div class="feed" id="feed"></div></div>
   <div class="stack">
    ${SITE.sampleData?'<div class="callout"><b>Sample listings.</b> This environment includes sample companies so every feature can be explored. Anything you post, bid or confirm is stored.</div>':''}
    <div class="card"><h3>Sign in to trade</h3><div class="sub">Post requests, bid on lots, award deals and step them through escrow.</div><div class="row"><a class="btn" href="#${ME.user?'workspace':'login'}">${ME.user?'Open your workspace':'Sign in'}</a>${ME.user?'':'<a class="btn ghost" href="#signup">Create an account</a>'}</div></div>
   </div>
  </section>
  </div></div>`;

  /* lane picker + the moments that follow the selected lane */
  function draw(){
    const L=lanePreview(H.pid,H.from,H.to),p=L.p,A=CO[H.from],B=CO[H.to];
    $('#pkLane').innerHTML=laneStrip(H.from,H.to,{mid:L.top?`${MODES[L.top.k].n.split(' ')[0].toLowerCase()} · ${lgDays(L.top.days)} d · ${fmt(L.top.dist)} km`:'no practical route',note:`${p.name} · FOB`});
    $('#pkOut').innerHTML=`
      <a href="#marketplace" data-go="mp"><b>${L.best?money(L.best.price):'None yet'}</b><span>${L.best?(L.fromLocal?`best of ${L.nLocal} in ${A.n}`:'cheapest elsewhere')+` per ${p.unit}`:'no supplier lists this'}</span></a>
      <a href="#bidding" data-go="bid"><b>${L.auctions.length}</b><span>open auction${L.auctions.length===1?'':'s'} for ${p.name.toLowerCase()}</span></a>
      <a href="#logistics" data-go="lg"><b>${L.landedUnit?money(L.landedUnit):'Not routable'}</b><span>landed per ${p.unit} in ${B.n}${L.top?', by '+MODES[L.top.k].n.toLowerCase():''}</span></a>`;
    $('#pkAsOf').innerHTML=`<span class="dot"></span>Live listings · ${new Date().toISOString().slice(11,16)} UTC`;
    $$('#pkOut [data-go]').forEach(a=>a.onclick=()=>{
      if(a.dataset.go==='mp'){state.mpProduct=H.pid;state.mpCountry=L.fromLocal?H.from:'all';state.mpCert='all';state.mpShown=24;state.tab.mp='sup';}
      if(a.dataset.go==='lg'){Object.assign(state.lg,{from:H.from,to:H.to,pid:H.pid,qty:null,mode:null});}
      if(a.dataset.go==='bid'){const f=L.auctions[0];if(f){state.tab.bid=f.kind;state.bidSel=state.bidSel||{};state.bidSel[f.kind]=f.id;}}});
    // landed-cost moment
    $('#mCost').innerHTML=L.top?`<span class="cap">Logistics</span><h3>${fmt(L.qty)} ${p.unit} landed in ${B.n}</h3>
      <table class="tbl fs-13"><tbody>
       <tr><td>Cargo value</td><td class="r num">${money(L.q.value,{auto:true})}</td></tr>
       <tr><td>Freight, handling, insurance</td><td class="r num">${money(L.top.linehaul+L.top.origin+L.top.dest+L.top.lastmile+L.top.ins,{auto:true})}</td></tr>
       <tr><td>Duty ${(L.top.dutyR*100).toFixed(1)}% and ${B.vat}% tax</td><td class="r num">${money(L.top.duty+L.top.vat,{auto:true})}</td></tr>
       <tr><td><b>Landed per ${p.unit}</b></td><td class="r num"><b>${money(L.landedUnit)}</b></td></tr></tbody></table>
      <span class="go">Compare sea, air, rail and road ${icon('arrow-right')}</span>`
      :`<span class="cap">Logistics</span><h3>No practical route</h3><p>${esc(Object.values(L.q.modes).map(m=>m.why).find(Boolean)||'Pick two different countries.')}</p><span class="go">Open the planner ${icon('arrow-right')}</span>`;
    // paperwork moment
    const docs=H.from!==H.to?docsFor(H.from,H.to,H.pid,L.top?L.top.k:'sea','FOB'):[];
    $('#mDocs').innerHTML=`<span class="cap">Paperwork</span><h3>${docs.length} documents for this lane</h3>
      <div class="paper"><span class="stamp">Sample</span><h3>Commercial invoice</h3><div class="pm">FOB ${esc(A.port)} (${A.loc}) · HS ${p.hs}</div>
       <table><tbody><tr><td>${esc(p.sku)}</td><td class="r">${fmt(L.qty)} ${p.unit}</td></tr></tbody></table></div>
      <span class="go">See the checklist and auto-filled documents ${icon('arrow-right')}</span>`;
  }
  function moments(){
    // live auction moment (real data)
    const a=rfq;
    if(a){const p=PM[a.pid];
      $('#mAuction').innerHTML=`<div class="row between"><span class="cap">Sealed tender · ${a.id}</span><span class="chip ${isOpen(a)?'warn':''} clk" data-end="${a.end}">${isOpen(a)?leftStr(a.end):'Closed'}</span></div>
        <h3>${fmt(a.qty)} ${p.unit} ${esc(p.name.toLowerCase())}, wanted in ${CO[a.dest]?CO[a.dest].n:esc(a.dest)}</h3>
        <div class="grid g3"><div><div class="cap">Ceiling</div><div class="fs-20 font-d num">${money(a.ref)}</div></div><div><div class="cap">Terms</div><div class="fs-20 font-d">${esc(a.terms)}</div></div><div><div class="cap">Bids</div><div class="fs-20 font-d">Sealed</div></div></div>
        <p>Suppliers submit a sealed price. Only the buyer sees the offers and awards on price, trust and lead time.</p>
        <span class="go">Open the tender board ${icon('arrow-right')}</span>`;
      $('#mAuction').onclick=()=>{state.tab.bid='rfq';state.bidSel=state.bidSel||{};state.bidSel.rfq=a.id;};}
    // escrow moment
    const st=3;
    $('#mEscrow').innerHTML=`<span class="cap">Escrow ledger</span><h3>Money moves only when the evidence does</h3>
      <div class="steps">${STAGES.slice(1).map((s,i)=>`<div class="step ${i+1<st?'done':i+1===st?'cur':''}"><div class="bubble">${i+1<st?icon('check'):i+1}</div><h5>${s[0]}</h5><p>${s[2]?Math.round(s[2]*100)+'% released':'held'}</p></div>`).join('')}</div>
      <p>Each step is confirmed by the side responsible for it and written to an append-only log. A dispute freezes what is left.</p>
      <span class="go">See how a deal settles ${icon('arrow-right')}</span>`;
    $('#mEscrow').onclick=()=>{state.tab.fin='escrow';};
  }
  const sel=(id,key)=>{$(id).onchange=e=>{H[key]=e.target.value;if(H.from===H.to){const alt=COUNTRIES.find(c=>c.c!==H[key]).c;if(key==='from')H.to=alt;else H.from=alt;$('#pkF').value=H.from;$('#pkT').value=H.to;}draw();};};
  sel('#pkP','pid');sel('#pkF','from');sel('#pkT','to');
  $('#pk').onsubmit=e=>e.preventDefault();
  draw();moments();

  /* live stats: counts from the database, with the time they were read */
  api('/stats').then(({stats:s})=>{const el=$('#stats');if(!el)return;
    const t=new Date(s.asOf).toISOString().slice(11,16);
    el.innerHTML=[[s.openAuctions,'Open auctions'],[s.listings,'Supplier listings'],[s.dealsInEscrow,'Deals in escrow'],[s.verifiedCerts,'Verified certificates']]
      .map(([v,l])=>`<div><b>${fmt(v)}</b><span>${l}</span></div>`).join('')+`<span class="src span-all"><span class="dot"></span>Counted from the exchange database at ${t} UTC</span>`;}).catch(()=>{});

  const globe=GlobeBg($('.globe-bg'),{arcs:FLOWS.map(f=>({from:f.from,to:f.to,cat:f.cat}))});onCleanup(()=>globe.stop());
  $$('#mkts [data-c]').forEach(a=>a.addEventListener('click',()=>{state.country=a.dataset.c;state.item=null;}));
  loadTrade().then(()=>{const el=$('#gapRows');if(!el)return;const rows=FOCUS_CODES.filter(c=>c!=='IN').flatMap(i=>oppPair(i,'IN').map(r=>({...r,imp:i}))).sort((a,b)=>b.pot-a.pot).slice(0,7),mx=Math.max(...rows.map(r=>r.D));
    el.innerHTML=`<div class="tw"><table class="tbl"><thead><tr><th>Market</th><th>Product</th><th>Demand and what India supplies</th><th class="r">India's share</th><th class="r">Open gap</th></tr></thead><tbody>${rows.map(r=>`<tr class="click" data-gp="${r.imp}"><td><b>${esc(CO[r.imp].n)}</b></td><td>${esc(PM[r.pid].name)}</td><td style="min-width:170px"><div class="num fs-13">${oppM(r.D)}</div><div class="gapbar"><i class="d" style="width:${Math.max(2,r.D/mx*100)}%"><i class="v" style="width:${r.V/r.D*100}%"></i></i></div></td><td class="r num">${(r.share*100).toFixed(1)}%</td><td class="r num"><b class="brass">${oppM(r.pot)}</b></td></tr>`).join('')}</tbody></table></div>`;
    $$('[data-gp]',el).forEach(tr=>tr.onclick=()=>{state.opp.imp=tr.dataset.gp;state.opp.sup='IN';location.hash='opportunities';});}).catch(()=>{const el=$('#gapRows');if(el)el.innerHTML='<p class="mute">Trade data is unavailable right now.</p>';});
  const map=WorldMap($('#mapbox'),{nodes:COUNTRIES.filter(c=>c.focus),arcs:FLOWS.map(f=>({from:f.from,to:f.to,cat:f.cat})),tip:$('#tip'),tipHtml:n=>`<b>${n.n}</b><span class="mute">Exports ${money(n.X*1e9,{compact:true})} · Imports ${money(n.M*1e9,{compact:true})}</span><br><span class="brass">${PM[n.exp[0][0]].name} leads exports</span>`,onClick:n=>{state.country=n.c;state.item=null;location.hash='countries';},labels:true});
  onCleanup(()=>map.stop());

  const feed=$('#feed');let last=0,first=true;
  async function poll(){try{const j=await api('/activity?after='+last);j.items.forEach(it=>{last=Math.max(last,it.id);const el=document.createElement('div');el.className=first?'it':'it new';el.innerHTML=`<time>${new Date(it.at).toTimeString().slice(0,8)}</time><div>${activityHtml(it)}</div>`;feed.prepend(el);});while(feed.children.length>8)feed.lastChild.remove();first=false;}catch(e){}}
  poll();
  const pv=setInterval(()=>{if(!document.hidden)poll();},5000);
  const ck=setInterval(()=>{$$('#mAuction .clk').forEach(el=>{el.textContent=leftStr(+el.dataset.end);});},1000);
  onCleanup(()=>{clearInterval(pv);clearInterval(ck);});
};

/* Conclave trade desk: official India bilateral figures, ports and transit for the focus markets. */
function deskHtml(co){
  const F=FOCUS[co.c];if(!F)return '';
  const portsTbl=`<div class="tw"><table class="tbl"><thead><tr><th>${co.landlocked?'Possible gateway':'Port'}</th><th>UN/LOCODE</th><th>Use</th></tr></thead><tbody>${F.ports.map(p=>`<tr><td><b>${esc(p[0])}</b></td><td class="mono">${p[1]}</td><td class="fs-13">${esc(p[2])}</td></tr>`).join('')}</tbody></table></div>`;
  if(co.c==='IN')return `<div class="card sec"><div class="row between"><div><div class="cap">Conclave desk · home market</div><h3>India: ports for Gujarat cargo</h3></div><span class="chip brass">Gujarat first</span></div>
    <div class="sub">Start with live quotes from Mundra and Hazira, then benchmark against JNPA. Kandla suits bulk and break-bulk. Choose the port by commodity, carrier rotation and total landed cost, not distance alone.</div>${portsTbl}</div>`;
  const T=F.trade,mx=Math.max(...F.top.map(x=>x[1]));
  return `<div class="card sec"><div class="row between"><div><div class="cap">Conclave desk · priority ${F.rank} of 5</div><h3>${co.n}: India trade and logistics</h3></div><div class="row"><span class="chip ${F.opp==='Very high'||F.opp==='High'?'good':'warn'}">Opportunity: ${F.opp}</span><span class="chip">${esc(F.geo)}</span></div></div>
   <p class="mute mt-2">${esc(F.summary)}</p>
   <div class="grid g4 mt-4"><div class="kpi"><b class="num">${money(F.allImp.usd*1e6,{compact:true})}</b><span>${co.n} total imports · ${F.allImp.yr}</span></div><div class="kpi"><b class="num brass">${money(T.exp*1e6,{compact:true})}${T.split==='approx'?' <small>approx.</small>':''}</b><span>Imported from India · ${T.fy}</span></div><div class="kpi"><b class="num">${Math.round(T.exp/F.allImp.usd*100)}%</b><span>India's share of its imports</span></div><div class="kpi"><b class="num">${money(T.imp*1e6,{compact:true})}${T.split==='approx'?' <small>approx.</small>':''}</b><span>India imports from ${co.n} · ${T.fy}</span></div></div>
   <p class="dim fs-12 mt-2">India figures: ${esc(T.src)}.${T.latest?' '+esc(T.latest):''} Total imports: ${esc(F.allImp.src)}, ${F.allImp.yr}. The two come from different sources and periods, so the share is approximate. Logistics: ${esc(F.logi)}</p>
   <div class="grid g2 mt-5">
    <div><h4 class="fs-15 mb-2">What Gujarat can sell</h4><div class="row">${F.outIn.map(x=>`<span class="chip brass">${esc(x)}</span>`).join('')}</div>
     <h4 class="fs-15 mb-2 mt-4">What India can buy</h4><div class="row">${F.inFrom.map(x=>`<span class="chip sea">${esc(x)}</span>`).join('')}</div>
     <p class="mute fs-13 mt-4">${esc(F.angle)}</p></div>
    <div><h4 class="fs-15 mb-2">India's top exports there, calendar 2025 (USD m)</h4><div class="bars">${F.top.map(x=>`<div class="bar x"><span>${esc(x[0])}</span><span class="t"><i style="width:${x[1]/mx*100}%"></i></span><span class="v">${fmt(x[1],x[1]<100?1:0)}</span></div>`).join('')}</div>
     <p class="dim fs-12 mt-2">UN Comtrade via Trading Economics. Pharmaceuticals appear in the official data but are outside this exchange's product range.</p></div></div>
   <h4 class="fs-15 mb-2 mt-5">${co.landlocked?'Gateways and transit':'Ports'}</h4>${portsTbl}
   ${co.landlocked?`<div class="callout mt-4"><b>Transit corridor.</b> ${esc(co.gw.warn)} The Logistics page prices sea freight to ${esc(co.gw.port)} plus about ${fmt(co.gw.road)} km by road.</div>`:''}
   <div class="row mt-4 fs-13"><span class="chip">Air: ${esc(F.airports)}</span><span class="chip">${esc(F.vatNote)}</span><span class="chip">${esc(F.duty)}</span></div>
   <details class="mt-4"><summary class="linkish">How these figures were checked</summary><ul class="fs-13 mute mt-2" style="padding-left:18px">${T.checks.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></details>
   <div class="row mt-5"><a class="btn primary" href="#logistics" id="dkL">Plan a shipment from Gujarat</a><a class="btn" href="#marketplace" id="dkM">See suppliers and buyers</a></div></div>`;
}

/* ============ COUNTRIES ============ */
VIEWS.countries=function(root){
  const co=CO[state.country];
  const expP=partners(co.c,'exp').slice(0,5),impP=partners(co.c,'imp').slice(0,5);
  const tot=a=>a.reduce((s,x)=>s+x[1],0);
  const mx=Math.max(...co.exp.map(x=>x[1]),...co.imp.map(x=>x[1]));
  const barRow=(dir,x,total)=>{const p=PM[x[0]];const on=state.item&&state.item===x[0];return `<button class="bar ${dir==='exp'?'x':''} ${on?'on':''}" data-item="${x[0]}"><span>${p.name}</span><span class="t"><i style="width:${x[1]/mx*100}%"></i></span><span class="v">${money(total*1e9*x[1]/100,{compact:true})} · ${x[1]}%</span></button>`;};
  root.innerHTML=`<div class="page"><div class="wrap">
   <div class="ph"><h1>What every country buys and sells</h1><p>Pick a country, then pick a product to see who supplies it and who wants it, in both directions.</p></div>
   <div class="row mb-5"><label class="f" style="width:240px">Country<select id="cs">${cOpts(co.c)}</select></label>
    <div class="row mt-5" id="quick">${['IN','LK','BJ','CM','TD','NE'].map(c=>`<button class="chip ${c===co.c?'on':''}" data-c="${c}">${c}</button>`).join('')}</div></div>
   <div class="grid g4">
    <div class="kpi"><b class="num">${money(co.X*1e9,{compact:true})}</b><span>Goods exports (approx.)</span></div>
    <div class="kpi"><b class="num">${money(co.M*1e9,{compact:true})}</b><span>Goods imports (approx.)</span></div>
    <div class="kpi"><b class="num ${co.X>=co.M?'good':'warn'}">${co.X>=co.M?'+':'−'}${money(Math.abs(co.X-co.M)*1e9,{compact:true})}</b><span>Trade balance</span></div>
    <div class="kpi"><b>${esc(co.port)}</b><span>${co.landlocked?'Gateway port':'Main port'} · ${co.loc}</span></div></div>
   ${deskHtml(co)}
   <div id="intelSlot"></div>
   <div class="grid g2 sec">
    <div class="card"><h3>Exports by product</h3><div class="sub">Share of goods exports. Click a product.</div><div class="bars">${co.exp.map(x=>barRow('exp',x,co.X)).join('')}<div class="dim mono fs-12" style="padding:3px 6px">Other products ${100-tot(co.exp)}%</div></div>
     <hr class="hr"><div class="mute fs-13 mb-2">Top destinations (modelled)</div><div class="row">${expP.map(p=>`<span class="chip sea">${CO[p.c].n} ${p.share.toFixed(0)}%</span>`).join('')}</div></div>
    <div class="card"><h3>Imports by product</h3><div class="sub">Share of goods imports. Click a product.</div><div class="bars">${co.imp.map(x=>barRow('imp',x,co.M)).join('')}<div class="dim mono fs-12" style="padding:3px 6px">Other products ${100-tot(co.imp)}%</div></div>
     <hr class="hr"><div class="mute fs-13 mb-2">Top sources (modelled)</div><div class="row">${impP.map(p=>`<span class="chip brass">${CO[p.c].n} ${p.share.toFixed(0)}%</span>`).join('')}</div></div></div>
   <div id="itemPanel"></div>
   <div class="callout sec"><b>Approximate figures.</b> World trade totals are rounded from UNCTAD, CEPII and central-bank data and differ by source. Product shares are approximate and partners come from a distance-and-size model. The India trade values in the desk above are official bilateral figures with sources.</div>
  </div></div>`;
  mountIntel($('#intelSlot'),co.c);
  const dl=$('#dkL');if(dl)dl.onclick=()=>{state.lg.from='IN';state.lg.to=co.c;};
  const dm=$('#dkM');if(dm)dm.onclick=()=>{state.mpCountry=co.c;state.mpShown=24;};
  $('#cs').onchange=e=>{state.country=e.target.value;state.item=null;rerender();};
  $$('#quick .chip').forEach(b=>b.onclick=()=>{state.country=b.dataset.c;state.item=null;rerender();});
  $$('[data-item]').forEach(b=>b.onclick=()=>{state.item=b.dataset.item;rerender();setTimeout(()=>{const t=$('#itemPanel');if(t)t.scrollIntoView({behavior:reduceMotion?'auto':'smooth',block:'start'});},30);});
  if(state.item){
    const p=PM[state.item];
    const supHere=SUPPLIERS.filter(s=>s.c===co.c&&s.pid===p.id).sort((a,b)=>b.trust-a.trust);
    const buyAbroad=BUYERS.filter(b=>b.pid===p.id&&b.c!==co.c).sort((a,b)=>b.monthly*PM[p.id].usd-a.monthly*PM[p.id].usd).slice(0,6);
    const buyHere=BUYERS.filter(b=>b.c===co.c&&b.pid===p.id);
    const supAbroad=SUPPLIERS.filter(s=>s.pid===p.id&&s.c!==co.c).sort((a,b)=>a.price-b.price).slice(0,6);
    const tbl=(h,rows,empty,kind)=>rows.length?`<div class="tw"><table class="tbl"><thead><tr>${h.map((x,i)=>`<th class="${i===1?'r':''}">${x}</th>`).join('')}</tr></thead><tbody>${rows.join('')}</tbody></table></div>`:`<p class="mute" style="padding:12px 0">${empty}</p>`;
    $('#itemPanel').innerHTML=`<div class="sec"><div class="row between"><div><div class="cap">Item view · HS ${p.hs}</div><h2>${p.name} <span class="mute fw-400">in ${co.n}</span></h2></div><div class="row"><span class="chip">${esc(p.sku)}</span><span class="chip">${money(p.usd)}/${p.unit} reference</span></div></div>
     <div class="grid g2 mt-4">
      <div class="card"><div class="row between"><h3>Selling out of ${co.n}</h3><span class="chip brass">Export side</span></div><div class="sub">Local suppliers, then the foreign buyers asking for this item.</div>
        <div class="mute mono fs-12 ls-wide upper mt-2 mb-2">Suppliers (${supHere.length})</div>${tbl(['Supplier','Price','Trust','Certificates'],supHere.slice(0,5).map(s=>supRow(s)),'No supplier from '+co.n+' has listed this item yet.')}
        <div class="mute mono fs-12 ls-wide upper mt-4 mb-2">Buyers abroad (${buyAbroad.length})</div>${tbl(['Buyer','Demand','Target','Trust'],buyAbroad.map(buyRow),'No foreign buyer demand listed.')}</div>
      <div class="card"><div class="row between"><h3>Buying into ${co.n}</h3><span class="chip sea">Import side</span></div><div class="sub">Local buyers, then the cheapest and most trusted foreign suppliers.</div>
        <div class="mute mono fs-12 ls-wide upper mt-2 mb-2">Buyers (${buyHere.length})</div>${tbl(['Buyer','Demand','Target','Trust'],buyHere.slice(0,5).map(buyRow),'No buyer in '+co.n+' has posted demand for this item.')}
        <div class="mute mono fs-12 ls-wide upper mt-4 mb-2">Suppliers abroad, lowest price first</div>${tbl(['Supplier','Price','Trust','Certificates'],supAbroad.map(s=>supRow(s)),'No foreign supplier listed.')}</div></div></div>`;
    bindRows($('#itemPanel'));
  }
};

/* ============ MARKETPLACE ============ */
VIEWS.marketplace=function(root){
  const tab=state.tab.mp||'sup';
  let list=SUPPLIERS.filter(s=>(state.mpProduct==='all'||s.pid===state.mpProduct)&&(state.mpCountry==='all'||s.c===state.mpCountry)&&(state.mpCert==='all'||s.certs.some(c=>c.id===state.mpCert)));
  const sorts={trust:(a,b)=>b.trust-a.trust,price:(a,b)=>a.price/PM[a.pid].usd-b.price/PM[b.pid].usd,lead:(a,b)=>a.lead-b.lead};
  list.sort(sorts[state.mpSort]);
  const buyers=BUYERS.filter(b=>(state.mpProduct==='all'||b.pid===state.mpProduct)&&(state.mpCountry==='all'||b.c===state.mpCountry)).sort((a,b)=>b.trust-a.trust);
  root.innerHTML=`<div class="page"><div class="wrap">
   <div class="ph"><h1>Prices, descriptions and certificates in the open</h1><p>Every supplier publishes tiered pricing and a plain description. Every certificate shows its number and expiry. Nothing sits behind a sales call.</p></div>
   <div><div class="grid g4 items-end">
    <label class="f">Product<select id="fp"><option value="all">All products</option>${pOpts(state.mpProduct)}</select></label>
    <label class="f">Supplier country<select id="fc"><option value="all">All countries</option>${cOpts(state.mpCountry,true)}</select></label>
    <label class="f">Certification<select id="fq"><option value="all">Any</option>${opts(CERTS,state.mpCert,c=>[c.id,c.name])}</select></label>
    <label class="f">Sort by<select id="fs">${[['trust','Trust score'],['price','Lowest price vs reference'],['lead','Shortest lead time']].map(o=>`<option value="${o[0]}" ${o[0]===state.mpSort?'selected':''}>${o[1]}</option>`).join('')}</select></label></div></div>
   <div class="tabs mt-5"><button data-t="sup" class="${tab==='sup'?'on':''}">Suppliers (${list.length})</button><button data-t="buy" class="${tab==='buy'?'on':''}">Buyer demand (${buyers.length})</button></div>
   <div id="mpBody"></div></div></div>`;
  const body=$('#mpBody');
  if(tab==='sup'){
    body.innerHTML=(list.length?`<div class="grid g3">${list.slice(0,state.mpShown).map(s=>{const p=PM[s.pid],ref=s.price/p.usd;return `<div class="sup" data-sup="${s.id}" tabindex="0" role="button" aria-label="Open ${esc(s.name)}">
      <div class="row between items-start" style="flex-wrap:nowrap"><div class="min0"><h4>${esc(s.name)}</h4><div class="dim fs-12">${CO[s.c].n} · ${esc(s.city)} · ${p.name}</div></div>${trustChip(s.trust,s.companyId)}</div>
      <div class="price num">${money(s.price)} <small>per ${p.unit} at ${fmt(s.moq)}+ ${p.unit}</small></div>
      <div class="row between"><span class="mono fs-12 ${ref<=1?'good':'warn'}">${ref<=1?'−':'+'}${Math.abs((ref-1)*100).toFixed(0)}% vs reference</span>${spark(s.hist,90,24,'var(--brass)')}</div>
      <div class="row gap-3 fs-12 mute"><span>${s.lead}d lead</span><span>${s.incoterm}</span></div>
      <div class="badges">${s.certs.slice(0,3).map(certChip).join('')}${s.certs.length>3?`<span class="chip">+${s.certs.length-3}</span>`:''}</div></div>`;}).join('')}</div>
      ${list.length>state.mpShown?`<div class="row mt-5" style="justify-content:center"><button class="btn" id="more">Show more (${list.length-state.mpShown} left)</button></div>`:''}`:`<div class="card"><p class="mute">No suppliers match these filters. Try removing the certification filter.</p></div>`);
    $$('.sup',body).forEach(c=>{c.onclick=()=>openSupplier(c.dataset.sup);c.onkeydown=e=>{if(e.key==='Enter')openSupplier(c.dataset.sup);};});
    const mb=$('#more');if(mb)mb.onclick=()=>{state.mpShown+=24;rerender();};
  }else{
    body.innerHTML=`<div class="card"><div class="tw"><table class="tbl"><thead><tr><th>Buyer</th><th class="r">Demand</th><th class="r">Target price</th><th>Trust</th></tr></thead><tbody>${buyers.slice(0,40).map(buyRow).join('')}</tbody></table></div></div>`;bindRows(body);
  }
  $('#fp').onchange=e=>{state.mpProduct=e.target.value;state.mpShown=24;rerender();};$('#fc').onchange=e=>{state.mpCountry=e.target.value;state.mpShown=24;rerender();};
  $('#fq').onchange=e=>{state.mpCert=e.target.value;state.mpShown=24;rerender();};$('#fs').onchange=e=>{state.mpSort=e.target.value;rerender();};
  $$('.tabs button',root).forEach(b=>b.onclick=()=>{state.tab.mp=b.dataset.t;rerender();});
};

/* ---- src/opportunities.js ---- */
/* ============ TRADE GAP EXPLORER ============
   Any importing country against any supplier country, by product, from real UN Comtrade data (shared/trade-data.json, 2023).
   Demand   = what the importer buys from the whole world.
   Served   = what it already buys from the supplier.
   Gap      = demand minus served.
   Potential = the smaller of the gap and the supplier's total exports of that product (it cannot sell more than it exports).
   Values are USD million. */
let TRADE=null,TRADE_P=null;
function loadTrade(){return TRADE_P||(TRADE_P=fetch('/trade-data.json').then(r=>{if(!r.ok)throw new Error('Trade data unavailable');return r.json();}).then(j=>{TRADE=j;return j;}).catch(e=>{TRADE_P=null;throw e;}));}
state.opp={imp:'BJ',sup:'IN',slider:5,sort:'pot'};

/* A supplier only counts as a source if it is a meaningful exporter of the product: at least 1% of all exports of it among the 25 countries. */
function oppCore(sup,pid){const T=TRADE;T._tot=T._tot||{};if(T._tot[pid]==null)T._tot[pid]=T.countries.reduce((s,c)=>s+((T.exports[c]||{})[pid]||0),0);const x=(T.exports[sup]||{})[pid]||0;return T._tot[pid]>0&&x/T._tot[pid]>=.01;}
function oppPair(imp,sup){
  const T=TRADE,out=[];
  PRODUCTS.forEach(p=>{const D=T.imports[imp]&&T.imports[imp][p.id];if(!D)return;
    const V=((T.pair[imp]||{})[sup]||{})[p.id]||0,X=(T.exports[sup]||{})[p.id]||0,G=Math.max(0,D-V);
    const core=oppCore(sup,p.id);out.push({pid:p.id,D,V,X,G,core,pot:core?Math.min(G,X):0,share:V/D});});
  return out;
}
function oppMarket(imp){
  const T=TRADE,out=[];
  PRODUCTS.forEach(p=>{const D=T.imports[imp]&&T.imports[imp][p.id];if(!D)return;
    const by=Object.keys(T.pair[imp]||{}).map(c=>[c,T.pair[imp][c][p.id]||0]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]);
    const known=by.reduce((s,x)=>s+x[1],0);
    const exporters=T.countries.filter(c=>c!==imp).map(c=>[c,(T.exports[c]||{})[p.id]||0]).sort((a,b)=>b[1]-a[1]).slice(0,3);
    out.push({pid:p.id,D,by:by.slice(0,3),top1:by[0]?by[0][1]/D:0,other:Math.max(0,D-known),exporters});});
  return out;
}
function oppSupplier(sup){
  /* A supplier's capacity is shared: for each product, the gaps across all importers are scaled down so their sum never exceeds what the supplier exports in total. */
  const T=TRADE,imps=T.countries.filter(c=>c!==sup),pairs=Object.fromEntries(imps.map(i=>[i,oppPair(i,sup)]));
  const f={};PRODUCTS.forEach(p=>{const g=imps.reduce((s,i)=>s+((pairs[i].find(r=>r.pid===p.id)||{}).G||0),0),x=(T.exports[sup]||{})[p.id]||0;f[p.id]=g&&oppCore(sup,p.id)?Math.min(1,x/g):0;});
  return imps.map(imp=>{const rows=pairs[imp].map(r=>({...r,pot:r.G*f[r.pid]}));
    const pot=rows.reduce((s,r)=>s+r.pot,0),gap=rows.reduce((s,r)=>s+r.G,0),served=rows.reduce((s,r)=>s+r.V,0);
    return {imp,pot,gap,served,top:rows.slice().sort((a,b)=>b.pot-a.pot)[0]};});
}
function oppGlobal(){
  const T=TRADE,out=[];
  T.countries.forEach(sup=>T.countries.forEach(imp=>{if(sup===imp)return;oppPair(imp,sup).forEach(r=>{if(r.pot>0)out.push({sup,imp,...r});});}));
  return out.sort((a,b)=>b.pot-a.pot).slice(0,30);
}
const oppM=v=>money(v*1e6,{compact:true});
const oppCo=c=>CO[c]?CO[c].n:c;

function platformChips(pid,imp,sup){
  const ns=sup?SUPPLIERS.filter(s=>s.pid===pid&&s.c===sup).length:0,nb=imp?BUYERS.filter(b=>b.pid===pid&&b.c===imp).length:0;
  const gm=sup==='IN'?gujMakers(pid):null;
  return `<span class="chip ${ns?'good':''}">${ns} supplier${ns===1?'':'s'} on the exchange</span><span class="chip ${nb?'sea':''}">${nb} buyer demand${nb===1?'':'s'}</span>${gm?`<span class="chip brass" title="Manufacturers and exporters listed in Gujarat">${fmt(gm)} Gujarat makers</span>`:''}`;
}

VIEWS.opportunities=function(root){
  const O=state.opp;
  root.innerHTML=`<div class="page"><div class="wrap">
   <div class="ph"><h1>Where the gaps are</h1><p>Pick any importing country and any supplier. For every product, see what the importer buys, what it already buys from that supplier, and the gap that is still open. Real UN Comtrade data, 2023.</p></div>
   <div class="card"><div class="grid g3 items-end">
    <label class="f">Importing country<select id="oI"><option value="any" ${O.imp==='any'?'selected':''}>Any country</option>${cOpts(O.imp)}</select></label>
    <label class="f">Supplier country<select id="oS"><option value="any" ${O.sup==='any'?'selected':''}>Any country</option>${cOpts(O.sup)}</select></label>
    <label class="f">Sort by<select id="oO">${[['pot','Potential'],['gap','Gap'],['dem','Demand']].map(o=>`<option value="${o[0]}" ${O.sort===o[0]?'selected':''}>${o[1]}</option>`).join('')}</select></label></div>
    <div class="row mt-4 fs-13"><span class="dim">Presets:</span>${[['IN','BJ'],['IN','CM'],['IN','LK'],['IN','NE'],['IN','TD']].map(([s,i])=>`<button class="chip ${O.sup===s&&O.imp===i?'on':''}" data-pre="${s}-${i}">${oppCo(s)} to ${oppCo(i)}</button>`).join('')}<button class="chip" data-pre="any-any">Biggest gaps worldwide</button></div></div>
   <div id="oBody" class="mt-5">${skeleton?skeleton('Loading trade data'):'<p class="mute">Loading trade data</p>'}</div></div></div>`;
  const bind=()=>{
    $('#oI').onchange=e=>{O.imp=e.target.value;if(O.imp!=='any'&&O.imp===O.sup)O.sup='any';rerender();};
    $('#oS').onchange=e=>{O.sup=e.target.value;if(O.sup!=='any'&&O.imp===O.sup)O.imp='any';rerender();};
    $('#oO').onchange=e=>{O.sort=e.target.value;rerender();};
    $$('[data-pre]').forEach(b=>b.onclick=()=>{const [s,i]=b.dataset.pre.split('-');O.sup=s;O.imp=i;rerender();});
  };
  bind();
  Promise.all([loadTrade(),loadResearch().catch(()=>null)]).then(()=>{if(!$('#oBody'))return;draw();}).catch(e=>{const b=$('#oBody');if(b)b.innerHTML=`<div class="card"><p class="bad">${esc(e.message)}</p></div>`;});

  function bars(D,V,mx){return `<div class="gapbar" title="Demand ${oppM(D)}, from supplier ${oppM(V)}"><i class="d" style="width:${Math.max(2,D/mx*100)}%"><i class="v" style="width:${D?V/D*100:0}%"></i></i></div>`;}
  const sortKey={pot:'pot',gap:'G',dem:'D'};
  function note(){const T=TRADE,mirrored=[O.imp,O.sup].filter(c=>c!=='any'&&T.mirror&&T.mirror[c]);
    return `<div class="callout sec"><b>Reading these numbers.</b> UN Comtrade ${T.year}, importer-reported by country of origin, so goods shipped through a hub (for example Indian rice reaching Niger through Benin) can show against a different country than the shipping route.${mirrored.length?` <b>${mirrored.map(oppCo).join(', ')}</b> report no trade data, so figures for them are mirrored from partners and are lower bounds.`:''} Potential is capped at what the supplier exports in total, and only counted where the supplier is a meaningful exporter of the product (at least 1% of all exports of it among these 25 countries). It is an estimate of room, not a forecast.</div>`;}

  function draw(){
    const body=$('#oBody');if(!body)return;
    if(O.imp!=='any'&&O.sup!=='any')return pairView(body);
    if(O.imp!=='any')return marketView(body);
    if(O.sup!=='any')return supplierView(body);
    return globalView(body);
  }

  function pairView(body){
    const rows=oppPair(O.imp,O.sup).sort((a,b)=>b[sortKey[O.sort]]-a[sortKey[O.sort]]);
    const tD=rows.reduce((s,r)=>s+r.D,0),tV=rows.reduce((s,r)=>s+r.V,0),tG=tD-tV,tP=rows.reduce((s,r)=>s+r.pot,0),mx=Math.max(...rows.map(r=>r.D),1);
    const extra=()=>rows.reduce((s,r)=>s+Math.min(r.G,r.D*O.slider/100),0);
    body.innerHTML=`<div class="grid g4"><div class="kpi"><b class="num">${oppM(tD)}</b><span>${oppCo(O.imp)} imports, 30 product groups</span></div><div class="kpi"><b class="num">${oppM(tV)}</b><span>Already from ${oppCo(O.sup)} · ${(tV/tD*100).toFixed(1)}%</span></div><div class="kpi"><b class="num warn">${oppM(tG)}</b><span>Open gap</span></div><div class="kpi"><b class="num brass">${oppM(tP)}</b><span>Potential for ${oppCo(O.sup)}</span></div></div>
     <div class="card sec"><div class="row between"><div><h3>If ${oppCo(O.sup)} wins more of ${oppCo(O.imp)}'s imports</h3><div class="sub">Move the slider to raise its share of every product by this many percentage points, never beyond the gap.</div></div><div class="tr"><div class="num font-d fs-32 brass" id="oX">${oppM(extra())}</div><div class="dim fs-12">more exports a year</div></div></div>
      <label class="f"><span class="row between"><span>Share gain</span><span class="brass" id="oSv">+${O.slider} points</span></span><input id="oSl" type="range" min="1" max="30" value="${O.slider}"></label></div>
     <div class="card sec"><div class="row between"><div><h3>${oppCo(O.sup)} to ${oppCo(O.imp)}, by product</h3><div class="sub">Teal is what ${oppCo(O.imp)} buys. Brass is the part already from ${oppCo(O.sup)}. The empty part is the gap.</div></div></div>
      <div class="tw"><table class="tbl"><thead><tr><th>Product</th><th>Demand and gap</th><th class="r">From ${esc(oppCo(O.sup))}</th><th class="r">Gap</th><th class="r">${esc(oppCo(O.sup))} exports</th><th class="r">Potential</th><th></th></tr></thead><tbody>${rows.map(r=>`<tr><td><b>${esc(PM[r.pid].name)}</b><div class="row mt-1">${platformChips(r.pid,O.imp,O.sup)}</div></td>
       <td style="min-width:170px"><div class="num fs-13">${oppM(r.D)}</div>${bars(r.D,r.V,mx)}</td><td class="r num">${oppM(r.V)}<div class="dim fs-12">${(r.share*100).toFixed(1)}%</div></td><td class="r num">${oppM(r.G)}</td><td class="r num">${r.X?oppM(r.X):'<span class="dim">none</span>'}</td><td class="r num">${r.core?`<b class="${r.pot>0?'brass':'dim'}">${oppM(r.pot)}</b>`:`<span class="chip" title="${esc(oppCo(O.sup))} is under 1% of the exports of this product">Not a core export</span>`}</td>
       <td class="r"><button class="btn sm" data-lane="${r.pid}">Plan lane</button> <button class="btn sm ghost" data-mp="${r.pid}">Find suppliers</button></td></tr>`).join('')}</tbody></table></div></div>${note()}`;
    $('#oSl').oninput=e=>{O.slider=+e.target.value;$('#oSv').textContent='+'+O.slider+' points';$('#oX').textContent=oppM(extra());};
    actions(body);
  }

  function marketView(body){
    const rows=oppMarket(O.imp).sort((a,b)=>b.D-a.D),tD=rows.reduce((s,r)=>s+r.D,0),mx=Math.max(...rows.map(r=>r.D),1);
    body.innerHTML=`<div class="grid g3"><div class="kpi"><b class="num">${oppM(tD)}</b><span>${oppCo(O.imp)} imports, 30 product groups</span></div><div class="kpi"><b class="num">${rows.length}</b><span>Products it imports</span></div><div class="kpi"><b class="num">${rows.filter(r=>r.top1<.4).length}</b><span>With no dominant supplier (top share under 40%)</span></div></div>
     <div class="card sec"><h3>What ${oppCo(O.imp)} buys, and from whom</h3><div class="sub">Open markets have no dominant supplier. Pick a supplier above to see its gap in detail.</div>
      <div class="tw"><table class="tbl"><thead><tr><th>Product</th><th>Imports</th><th>Main suppliers</th><th>Strong exporters</th><th></th></tr></thead><tbody>${rows.map(r=>`<tr><td><b>${esc(PM[r.pid].name)}</b><div class="row mt-1">${platformChips(r.pid,O.imp,null)}</div></td><td style="min-width:150px"><div class="num fs-13">${oppM(r.D)}</div><div class="gapbar"><i class="d" style="width:${Math.max(2,r.D/mx*100)}%"></i></div></td>
       <td class="fs-13">${r.by.length?r.by.map(x=>`${esc(oppCo(x[0]))} ${Math.round(x[1]/r.D*100)}%`).join(', '):'<span class="dim">no data</span>'}${r.top1<.4?' <span class="chip good">Open market</span>':''}</td><td class="fs-13">${r.exporters.map(x=>esc(oppCo(x[0]))).join(', ')}</td>
       <td class="r"><button class="btn sm ghost" data-mp="${r.pid}">Find suppliers</button></td></tr>`).join('')}</tbody></table></div></div>${note()}`;
    actions(body);
  }

  function supplierView(body){
    const rows=oppSupplier(O.sup).sort((a,b)=>b.pot-a.pot),mx=Math.max(...rows.map(r=>r.pot),1),tP=rows.reduce((s,r)=>s+r.pot,0);
    body.innerHTML=`<div class="grid g3"><div class="kpi"><b class="num brass">${oppM(tP)}</b><span>Total potential across ${rows.length} markets</span></div><div class="kpi"><b>${esc(oppCo(rows[0].imp))}</b><span>Largest market for ${oppCo(O.sup)}</span></div><div class="kpi"><b class="num">${oppM(rows.reduce((s,r)=>s+r.served,0))}</b><span>${oppCo(O.sup)} already sells to these</span></div></div>
     <div class="card sec"><h3>Where ${oppCo(O.sup)} could sell more</h3><div class="sub">Each row adds up the potential across all product groups for that importer. The supplier's capacity is shared across markets, so the total never exceeds what it exports. Click a market for the product detail.</div>
      <div class="tw"><table class="tbl"><thead><tr><th>Importer</th><th>Potential</th><th class="r">Already served</th><th>Biggest product</th><th></th></tr></thead><tbody>${rows.map(r=>`<tr class="click" data-open="${r.imp}"><td><b>${esc(oppCo(r.imp))}</b>${CO[r.imp]&&CO[r.imp].focus?' <span class="chip brass">Conclave</span>':''}</td><td style="min-width:160px"><div class="num fs-13 brass">${oppM(r.pot)}</div><div class="gapbar"><i class="d" style="width:${Math.max(2,r.pot/mx*100)}%"></i></div></td><td class="r num">${oppM(r.served)}</td><td class="fs-13">${r.top&&r.top.pot>0?`${esc(PM[r.top.pid].name)} · ${oppM(r.top.pot)}`:'<span class="dim">none</span>'}</td><td class="r"><button class="btn sm" data-open="${r.imp}">Open</button></td></tr>`).join('')}</tbody></table></div></div>${note()}`;
    $$('[data-open]',body).forEach(b=>b.onclick=e=>{e.stopPropagation();O.imp=b.dataset.open;rerender();});
  }

  function globalView(body){
    const rows=oppGlobal();
    body.innerHTML=`<div class="card"><h3>The 30 biggest open gaps between these 25 countries</h3><div class="sub">Gap in the importer's demand that the supplier could fill, ranked by potential. Click a row to open that pair.</div>
      <div class="tw"><table class="tbl"><thead><tr><th>Supplier</th><th>Importer</th><th>Product</th><th class="r">Gap</th><th class="r">Already supplied</th><th class="r">Potential</th></tr></thead><tbody>${rows.map(r=>`<tr class="click" data-pair="${r.sup}-${r.imp}"><td><b>${esc(oppCo(r.sup))}</b></td><td>${esc(oppCo(r.imp))}</td><td>${esc(PM[r.pid].name)}</td><td class="r num">${oppM(r.G)}</td><td class="r num">${(r.share*100).toFixed(1)}%</td><td class="r num"><b class="brass">${oppM(r.pot)}</b></td></tr>`).join('')}</tbody></table></div></div>${note()}`;
    $$('[data-pair]',body).forEach(b=>b.onclick=()=>{const [s,i]=b.dataset.pair.split('-');O.sup=s;O.imp=i;rerender();});
  }

  function actions(body){
    $$('[data-lane]',body).forEach(b=>b.onclick=()=>{state.lane.from=O.sup;state.lane.to=O.imp;state.lane.pid=b.dataset.lane;state.lane.qty=null;state.route={};location.hash='logistics';});
    $$('[data-mp]',body).forEach(b=>b.onclick=()=>{state.mpProduct=b.dataset.mp;state.mpCountry=O.sup!=='any'&&CO[O.sup]&&CO[O.sup].focus?O.sup:'all';state.mpShown=24;state.tab.mp='sup';location.hash='marketplace';});
  }
};

/* ---- src/bidding.js ---- */
/* ============ BIDDING ============
   RFQS and LOTS are filled from /api/auctions (see data.js). Bids are validated and stored server-side. */
function bidScore(it,b){const p=PM[it.pid];const ps=Math.max(0,Math.min(1,(it.ref-b.price)/(it.ref*.15)));const ls=Math.max(0,Math.min(1,1-b.lead/(p.lead*2)));return Math.round(100*(.6*ps+.25*(b.trust||0)/100+.15*ls));}
function leftStr(end){let s=Math.max(0,Math.floor((end-Date.now())/1000));const h=Math.floor(s/3600),m=Math.floor(s%3600/60),sec=s%60;return s<=0?'Closed':(h>=24?Math.floor(h/24)+'d ':'')+String(h%24).padStart(2,'0')+':'+String(m).padStart(2,'0')+':'+String(sec).padStart(2,'0');}
const isOpen=it=>it.status==='OPEN'&&it.end>Date.now();

function openNewAuction(kind){
  const pre=state.newAuction||{};state.newAuction=null;
  const pid=pre.pid||(kind==='rfq'?'grain':'elec'),p=PM[pid];
  openModal(`<div class="cap">${kind==='rfq'?'Buyer request · reverse auction':'Supplier lot · forward auction'}</div><h2 class="fs-28 mt-1 mb-2">${kind==='rfq'?'Post a request for quotation':'List a lot for sale'}</h2>
   <p class="mute mb-4">${kind==='rfq'?'Suppliers bid down from your ceiling price. You choose the winner on price, trust and lead time.':'Buyers bid up from your reserve price. You choose which bid to accept.'}</p>
   <div class="grid g2 gap-4"><label class="f">Product<select id="naP">${pOpts(pid)}</select></label>
    <label class="f">Quantity (<span id="naU">${p.unit}</span>)<input id="naQ" type="number" min="1" value="${pre.qty||p.moq}"></label>
    <label class="f">${kind==='rfq'?'Ceiling':'Reserve'} price / unit (${state.cur})<input id="naR" type="number" step="any" min="0" value="${((pre.ref||p.usd*(kind==='rfq'?1.03:.96))*CUR[state.cur].r).toFixed(p.usd<10?3:2)}"></label>
    <label class="f">Closes in<select id="naH">${[[24,'1 day'],[72,'3 days'],[168,'7 days'],[336,'14 days']].map(o=>`<option value="${o[0]}" ${o[0]===72?'selected':''}>${o[1]}</option>`).join('')}</select></label>
    <label class="f span-all">${kind==='rfq'?'Payment terms':'Delivery terms'}<input id="naT" maxlength="80" value="${kind==='rfq'?'Escrow on delivery':'FOB '+esc(CO[ME.company.country].port)}"></label></div>
   <div class="row mt-5"><button class="btn primary" id="naGo">Publish ${kind==='rfq'?'request':'lot'}</button><span class="mute fs-13">${kind==='rfq'?'Deliver to '+esc(CO[ME.company.country].port):'Ships from '+esc(CO[ME.company.country].port)}</span></div>`);
  $('#naP').onchange=e=>{const q=PM[e.target.value];$('#naU').textContent=q.unit;$('#naQ').value=q.moq;$('#naR').value=(q.usd*(kind==='rfq'?1.03:.96)*CUR[state.cur].r).toFixed(q.usd<10?3:2);};
  $('#naGo').onclick=e=>act(e.target,async()=>{
    const ref=parseFloat($('#naR').value)/CUR[state.cur].r,qty=parseInt($('#naQ').value);
    if(!(ref>0)||!(qty>0))return toast('Enter a quantity and a price.');
    const j=await post('/auctions',{productId:$('#naP').value,quantity:qty,refPriceUsd:+ref.toFixed(4),terms:$('#naT').value.trim(),closesInHours:+$('#naH').value});
    await loadAuctions();state.tab.bid=kind;state.bidSel=state.bidSel||{};state.bidSel[kind]=j.id;closeModal();toast(`${j.id} is live.`);rerender();});
}

VIEWS.bidding=function(root){
  const kind=state.tab.bid||'rfq';
  const list=kind==='rfq'?RFQS:LOTS;
  state.bidSel=state.bidSel||{};
  let sel=list.find(x=>x.id===state.bidSel[kind])||list[0];
  const canPost=ME.company&&canManage()&&(kind==='rfq'?isBuyer():isSupplier());
  root.innerHTML=`<div class="page"><div class="wrap">
   <div class="ph"><h1>Sealed tenders, awarded on value</h1><p>Everyone can see a listing. Nobody can see anyone else's bid or name. Only the company that posted the listing sees every offer, ranked on price, trust and lead time, and chooses the winner.</p></div>
   <div class="row between" style="align-items:flex-end"><div class="tabs"><button data-k="rfq" class="${kind==='rfq'?'on':''}">Buyers asking for quotes</button><button data-k="lot" class="${kind==='lot'?'on':''}">Suppliers selling lots</button></div>
    ${canPost?`<button class="btn primary mb-4" id="newA">${kind==='rfq'?'Post a request':'List a lot'}</button>`:''}</div>
   <p class="sub mt-1 mb-4">${kind==='rfq'?`Buyers post what they need and suppliers submit a sealed price below the ceiling (${term('reverse','reverse auction')}). Also called a ${term('rfq','request for quotation')}.`:`Suppliers list a lot and buyers submit a sealed price above the reserve (${term('forward','forward auction')}).`}</p>
   <div class="grid g13"><div class="stack" id="bl"></div><div id="bd"></div></div>
   <div class="callout sec"><b>Closed-door by design.</b> Competing bids, bid counts and bidder names are hidden from everyone except the listing owner. You can see and revise your own bid until the clock runs out. Each bid is tied to a registered company, and the winner's deal moves into the escrow ledger before shipping.${SITE.sampleData?' Sample bids in this environment come from sample companies.':''}</div></div></div>`;
  $$('.tabs button',root).forEach(b=>b.onclick=()=>{state.tab.bid=b.dataset.k;rerender();});
  const na=$('#newA');if(na)na.onclick=()=>openNewAuction(kind);
  if(state.newAuction&&canPost&&kind==='rfq')setTimeout(()=>openNewAuction('rfq'),0);
  function renderList(){
    if(!list.length){$('#bl').innerHTML=`<div class="card"><p class="mute">No open ${kind==='rfq'?'requests':'lots'} right now.</p></div>`;return;}
    $('#bl').innerHTML=list.map(it=>{const p=PM[it.pid];return `<div class="mc ${it.id===sel.id?'on':''}" data-id="${it.id}"><div class="row between"><span class="mono dim fs-12">${it.id}${isMine(it.who.companyId)?' · yours':''}</span><span class="chip ${it.status==='AWARDED'?'good':((it.end-Date.now())<6*3600e3)?'warn':''} clk" data-end="${it.end}" data-st="${it.status}">${it.status==='AWARDED'?'Awarded':leftStr(it.end)}</span></div>
      <h4 class="fs-15">${fmt(it.qty)} ${p.unit} · ${p.name}</h4><div class="mute fs-12">${kind==='rfq'?`Wanted by ${esc(it.who.name)}, ${CO[it.who.c].n}`:`Offered by ${esc(it.who.name)}, ${CO[it.who.c].n}`}</div>
      <div class="row between"><span class="mono dim fs-12">${kind==='rfq'?'Ceiling':'Reserve'}</span><b class="num">${money(it.ref)}<span class="dim fw-400"> /${p.unit}</span></b></div>
      <div class="dim fs-12">${isMine(it.who.companyId)?`${it.bids.length} sealed ${it.bids.length===1?'bid':'bids'} received`:it.myOutcome==='won'?'Your bid won':it.myOutcome==='lost'?'Your bid was not selected':it.bids.length?'You have submitted a sealed bid':'Bids are sealed'}</div></div>`;}).join('');
    $$('#bl .mc').forEach(c=>c.onclick=()=>{sel=list.find(x=>x.id===c.dataset.id);state.bidSel[kind]=sel.id;renderList();renderDetail();});
  }
  function bidPanel(it,p,lowest,prevPrice,prevLead){
    const open=isOpen(it);
    if(isMine(it.who.companyId)){
      if(it.status==='AWARDED')return `<hr class="hr"><div class="row between"><span>You awarded this ${kind==='rfq'?'request':'lot'}. The deal is in your escrow ledger.</span><a class="btn primary" href="#finance" id="toDeal">Open deal ${esc(it.dealId||'')}</a></div>`;
      return `<hr class="hr"><h3 class="fs-16 mb-2">Your ${kind==='rfq'?'request':'lot'}</h3><p class="mute fs-13 mb-3">${it.bids.length?'Award a bid from the table above to create the deal. You can award before or after the clock runs out.':'No sealed bids yet. Only you will see them.'}</p><button class="btn" id="cancelA">Cancel ${kind==='rfq'?'request':'lot'}</button>`;}
    if(!open)return `<hr class="hr"><p class="mute">${it.status==='AWARDED'?(it.myOutcome==='won'?'Your bid won. The deal is in your Banks & trust escrow ledger.':it.myOutcome==='lost'?'This '+(kind==='rfq'?'request':'lot')+' was awarded to another bidder.':'This '+(kind==='rfq'?'request':'lot')+' has been awarded.'):'Bidding has closed. The owner can still award a bid.'}</p>`;
    if(!ME.user)return `<hr class="hr"><div class="row between"><span class="mute">Sign in with a ${lowest?'supplier':'buyer'} account to place a bid.</span><button class="btn primary" id="bSign">Sign in to bid</button></div>`;
    if(lowest?!isSupplier():!isBuyer())return `<hr class="hr"><p class="mute">Only ${lowest?'supplier':'buyer'} companies can bid on ${lowest?'buyer requests':'supplier lots'}. You are signed in as ${esc(ME.company?ME.company.name:ME.user.name)}.</p>`;
    const mine=it.bids[0];const defaultPrice=lowest?it.ref*.97:it.ref*1.02;
    return `<hr class="hr"><h3 class="fs-16 mb-1">${mine?'Your sealed bid':'Place a sealed bid'} as ${esc(ME.company.name)}</h3>${mine?`<p class="mute fs-13 mb-3">Submitted at ${money(mine.price)} per ${p.unit}. Only the ${lowest?'buyer':'seller'} can see it. Bid again to revise it before the clock runs out.</p>`:`<p class="mute fs-13 mb-3">No one else can see your price or your name.</p>`}
     <div class="row items-end"><label class="f" style="width:170px">Your price / ${p.unit} (${state.cur})<input id="bp" type="number" step="any" value="${prevPrice||(defaultPrice*CUR[state.cur].r).toFixed(p.usd<10?3:2)}"></label>
      ${lowest?`<label class="f" style="width:130px">Lead time (days)<input id="bl2" type="number" min="1" value="${prevLead||p.lead}"></label>`:''}
      <button class="btn primary" id="bgo">${mine?'Revise sealed bid':'Submit sealed bid'}</button><span class="mute fs-13" id="bhint">${lowest?'Must be at or below the ceiling '+money(it.ref):'Must be at or above the reserve '+money(it.ref)}</span></div>`;
  }
  // Bids already seen in this view; newer ones flash once when they arrive.
  const seen=new Set([...RFQS,...LOTS].flatMap(a=>a.bids.map(x=>x.id)));
  function renderDetail(keep){
    const it=sel;if(!it){$('#bd').innerHTML='';return;}
    const p=PM[it.pid];const ranked=it.bids.map(b=>({...b,mine:isMine(b.companyId),score:kind==='rfq'?bidScore(it,b):null})).sort((a,b)=>kind==='rfq'?b.score-a.score:b.price-a.price);
    const lowest=kind==='rfq';const owner0=isMine(it.who.companyId);const owner=owner0&&it.status==='OPEN'&&canManage();
    const prevPrice=keep&&$('#bp')?$('#bp').value:(!isMine(it.who.companyId)&&it.bids[0]?(it.bids[0].price*CUR[state.cur].r).toFixed(p.usd<10?3:2):null),prevLead=keep&&$('#bl2')?$('#bl2').value:(!isMine(it.who.companyId)&&it.bids[0]&&it.bids[0].lead?it.bids[0].lead:null);
    $('#bd').innerHTML=`<div class="card"><div class="row between"><div><div class="cap">${it.id} · ${kind==='rfq'?'Request for quotation':'Lot for sale'}</div><h2 class="fs-24 mt-1 mb-1">${fmt(it.qty)} ${p.unit} of ${esc(p.sku)}</h2><div class="row fs-13 mute">Posted by ${esc(it.who.name)} ${trustChip(it.who.trust,it.who.companyId)}</div></div><div class="tr"><div class="mono dim fs-12">${it.status==='AWARDED'?'STATUS':'CLOSES IN'}</div><div class="clk brass fs-22" data-end="${it.end}" data-st="${it.status}">${it.status==='AWARDED'?'Awarded':leftStr(it.end)}</div></div></div>
     <div class="row mt-2 mb-4"><span class="chip">${kind==='rfq'?'Deliver to':'Location'} ${esc(kind==='rfq'?CO[it.dest].port+', '+CO[it.dest].n:it.dest)}</span><span class="chip">${esc(it.terms)}</span><span class="chip">HS ${p.hs}</span><span class="chip">${kind==='rfq'?'Ceiling':'Reserve'} ${money(it.ref)}/${p.unit}</span><span class="chip good">Funds via escrow</span></div>
     ${!owner0?`<div class="callout" style="margin:0 0 4px"><b>Sealed tender.</b> Bids, bid counts and bidder names are visible only to ${esc(it.who.name)}${it.isOwner?'':'. This listing shows no competing offers.'}</div>`:ranked.length?`<div class="tw"><table class="tbl"><thead><tr><th>#</th><th>${kind==='rfq'?'Supplier':'Buyer'}</th><th class="r">Price / ${p.unit}</th>${lowest?'<th class="r">Trust</th><th class="r">Lead</th><th>Bid score</th>':''}${owner?'<th></th>':''}</tr></thead><tbody>${ranked.map((b,i)=>`<tr class="${b.mine?'mine':''} ${seen.has(b.id)?'':'flash'}"><td class="mono">${i+1}</td><td><b>${esc(b.name)}</b>${b.mine?' <span class="chip brass">You</span>':''}${it.awardedBidId===b.id?' <span class="chip good">Winner</span>':''}<div class="dim fs-12">${CO[b.c]?CO[b.c].n:''}</div></td><td class="r num"><b>${money(b.price)}</b></td>${lowest?`<td class="r">${trustChip(b.trust,b.companyId)}</td><td class="r num">${b.lead}d</td><td style="min-width:120px"><div class="row gap-2" style="flex-wrap:nowrap"><div class="meter grow"><i style="width:${b.score}%;background:${i===0?'var(--brass)':'var(--sea)'}"></i></div><span class="mono fs-12">${b.score}</span></div></td>`:''}${owner?`<td class="r"><button class="btn sm" data-award="${b.id}">Award</button></td>`:''}</tr>`).join('')}</tbody></table></div>`:`<p class="mute" style="padding:8px 0">No sealed bids yet. Only you can see bids when they arrive.</p>`}
     ${lowest&&owner0?`<p class="dim fs-12 mt-2">Score = 60% price vs ceiling, 25% trust score, 15% lead time.</p>`:''}
     ${bidPanel(it,p,lowest,prevPrice,prevLead)}</div>`;
    it.bids.forEach(x=>seen.add(x.id));
    const bs=$('#bSign');if(bs)bs.onclick=()=>needSignIn();
    const cA=$('#cancelA');if(cA)cA.onclick=async()=>{if(!await confirmSheet({title:`Cancel ${it.id}?`,body:'Bidders will no longer see it. Bids placed so far stay in your records.',confirm:`Cancel ${kind==='rfq'?'request':'lot'}`,cancel:'Keep it open',danger:true}))return;act(cA,async()=>{await post(`/auctions/${it.id}/cancel`);await loadAuctions();toast(`${it.id} cancelled.`);rerender();});};
    $$('[data-award]').forEach(btn=>btn.onclick=async()=>{const b=it.bids.find(x=>x.id===btn.dataset.award);
      if(!await confirmSheet({title:`Award ${it.id} to ${b.name}?`,body:`This creates a binding deal at ${money(b.price)} per ${p.unit} and closes bidding. The other bidders see that they were not selected.`,confirm:'Award and create deal',cancel:'Keep bidding open'}))return;
      act(btn,async()=>{const j=await post(`/auctions/${it.id}/award`,{bidId:b.id});await loadAuctions();state.dealSel=j.dealId;state.tab.fin='escrow';toast(`Deal ${j.dealId} created.`);location.hash='finance';});});
    const go=$('#bgo');if(!go)return;
    go.onclick=()=>{
      const usd=parseFloat($('#bp').value)/CUR[state.cur].r;const lead=lowest?Math.max(1,parseInt($('#bl2').value)||p.lead):undefined;
      if(!isFinite(usd)||usd<=0){toast('Enter a price.');return;}
      if(lowest&&usd>it.ref){toast(`A bid on a request cannot be above the ceiling of ${money(it.ref)}.`);return;}
      if(!lowest&&usd<it.ref){toast(`A bid on a lot cannot be under the reserve of ${money(it.ref)}.`);return;}
      if(usd<it.ref*.5||usd>it.ref*2.5){toast('That price is outside the sane range for this item.');return;}
      act(go,async()=>{const j=await post(`/auctions/${it.id}/bids`,{priceUsd:+usd.toFixed(4),leadDays:lead});
        hydrateAuction(j.auction);const i=list.findIndex(x=>x.id===it.id);list[i]=j.auction;sel=j.auction;
        toast(j.revised?'Sealed bid revised.':'Sealed bid received. Only the owner can see it.');renderList();renderDetail();});};
  }
  renderList();renderDetail();
  const tick=setInterval(()=>{$$('.clk').forEach(el=>{if(el.dataset.st!=='AWARDED')el.textContent=leftStr(+el.dataset.end);});},1000);
  // Live updates: statuses and your own bids refresh by polling. Other companies' bids are never sent to you.
  const poll=setInterval(async()=>{if(document.hidden)return;try{
      const before=JSON.stringify(list.map(a=>[a.id,a.bids.length,a.status]));await loadAuctions();
      const now=JSON.stringify(list.map(a=>[a.id,a.bids.length,a.status]));if(before===now)return;
      sel=list.find(x=>x.id===(sel&&sel.id))||list[0];const typing=document.activeElement&&['bp','bl2'].includes(document.activeElement.id);
      renderList();if(!typing)renderDetail(true);}catch(e){}},5000);
  onCleanup(()=>{clearInterval(tick);clearInterval(poll);});
};

/* ---- src/logistics.js ---- */
/* ============ LOGISTICS MODEL ============ */
const MODES={
 sea:{n:'Sea freight',rate:.0039,speed:650,hand:7,fixT:18,fixB:380,co2:16,rel:84,ins:.003,col:tok('cat-tech')},
 air:{n:'Air freight',rate:.52,speed:9500,hand:3,fixT:70,fixB:220,co2:602,rel:95,ins:.005,col:tok('cat-mat')},
 rail:{n:'Rail',rate:.042,speed:700,hand:4,fixT:34,fixB:260,co2:28,rel:90,ins:.0035,col:tok('cat-agri')},
 truck:{n:'Road (truck)',rate:.088,speed:600,hand:1.5,fixT:14,fixB:140,co2:96,rel:91,ins:.0035,col:tok('cat-cons')}};
const CUST_DAYS={BJ:4,CM:5,NE:7,TD:8,LK:2,SG:.5,AE:1,NL:1,DE:1.2,FR:1.2,GB:1.5,US:2,JP:1,KR:1,CN:2.5,VN:3,MX:3,BR:5,IN:3.5,NG:6,ZA:3.5,SA:2,TR:2,AU:1.5,CA:1.5};
const RISK={BJ:.03,CM:.035,NE:.07,TD:.07,LK:.02,NG:.06,BR:.03,IN:.02,ZA:.03,VN:.015,MX:.02,TR:.02,SA:.01,CN:.01,AE:.005,SG:.003,US:.007,DE:.005,NL:.004,FR:.006,GB:.006,JP:.004,KR:.005,AU:.005,CA:.005};
const REG={TG:'AF',GH:'AF',CI:'AF',BJ:'AF',CM:'AF',NE:'AF',TD:'AF',LK:'ASIA',IN:'ASIA',CN:'ASIA',JP:'ASIA',KR:'ASIA',VN:'ASIA',SG:'ASIA',AE:'ASIA',SA:'ASIA',DE:'EU',NL:'EU',FR:'EU',GB:'EU',TR:'EU',US:'AM',CA:'AM',MX:'AM',BR:'AM',ZA:'AF',NG:'AF',AU:'OC'};
function seaFactor(a,b){const x=REG[a],y=REG[b],s=[x,y].sort().join('-');if(a===b)return 1.2;
  const WA=['BJ','CM','NG','NE','TD','TG','GH','CI'],SA=['IN','LK'];if((SA.includes(a)&&WA.includes(b))||(SA.includes(b)&&WA.includes(a)))return 2.1; // via the Cape of Good Hope
  if(s==='ASIA-EU')return(a==='TR'||b==='TR')?1.35:1.5;if(s==='AM-ASIA')return 1.4;if(s==='EU-OC'||s==='ASIA-AF'&&false)return 1.6;if(s==='AM-EU')return 1.15;if(s==='AF-EU')return 1.2;if(s==='AF-ASIA')return 1.3;if(s==='ASIA-OC')return 1.3;if(s==='AF-AM')return 1.3;if(s==='AM-OC')return 1.3;if(s==='AF-OC')return 1.25;return 1.2;}
function bump(ms,centerISO,wd,amp){const c=new Date(centerISO).getTime();return amp*Math.exp(-Math.pow((ms-c)/(wd*864e5),2));}
function seasonMult(mode,date){const ms=date.getTime();const base=bump(ms,'2026-11-26',20,mode==='air'?.2:.14)+bump(ms,'2027-01-22',13,mode==='truck'?.04:.22)-bump(ms,'2027-02-22',12,.07)+bump(ms,'2027-01-02',9,mode==='air'?.1:0);
  const f=mode==='sea'?1:mode==='air'?1:mode==='rail'?.6:.3;const noise=(rng('w'+mode+Math.round(ms/864e5/7))()-.5)*.05;return 1+base*f+noise;}
function weekDate(i){return new Date(Date.UTC(2026,10,16)+i*7*864e5);}
/* ---- route selection: origin city, port/airport at each end. Anything unset (or no longer valid) falls back to a sensible default. ---- */
state.route=state.route||{};
function pickRoute(from,to,rt){
  const R=Object.assign({},state.route,rt||{});
  const fcs=netCities(from),tcs=netCities(to);
  const fc=fcs.find(x=>x.n===R.fc)||fcs[0],tc=tcs.find(x=>x.n===R.tc)||tcs[0];
  const byKey=(list,key,v)=>list.find(x=>x[key]===v);
  const sPs=netPorts(from),sPd=netPorts(to),aPs=netAirports(from),aPd=netAirports(to);
  const dgw=CO[to]&&CO[to].gw&&byKey(sPd,'loc',CO[to].gw.loc);
  const sp=byKey(sPs,'loc',R.sp)||netDefault(sPs,fc);
  const sd=byKey(sPd,'loc',R.sd)||dgw||netDefault(sPd,tc);
  const ap=byKey(aPs,'iata',R.ap)||netDefault(aPs,fc),ad=byKey(aPd,'iata',R.ad)||netDefault(aPd,tc);
  return {fc,tc,sp,sd,ap,ad};
}
function roadLeg(a,b,loc,tonnes,cbm,cc,fixed){
  const kmv=netRoadKm(a,b,loc),chg=Math.max(tonnes,cbm/3);
  const cost=Math.max(180,chg*kmv*MODES.truck.rate*(NET_ROADF[cc]||1))+fixed;
  return {km:kmv,cost,days:kmv/450+.5};
}
function quote(from,to,pid,qty,inco,wk,rt){
  const A=CO[from],B=CO[to],p=PM[pid];
  const R=pickRoute(from,to,rt);
  const gc=km(R.fc,R.tc);
  const tonnes=qty*p.kg/1000,cbm=tonnes*p.cbm;
  const valueUnit=p.usd*A.cf;const value=qty*valueUnit;
  const lm=landModes(from,to,gc*1.2);
  const dateD=weekDate(wk||0);
  const res={tonnes,cbm,value,gc,route:R,modes:{}};
  Object.keys(MODES).forEach(k=>{
    const m=MODES[k];let ok=true,why='';
    const air=k==='air',sea=k==='sea',land=k==='rail'||k==='truck';
    const O=sea?R.sp:air?R.ap:null,D=sea?R.sd:air?R.ad:null;
    if(sea&&p.id==='gems'){ok=false;why='High-value bullion does not move by sea';}
    if(air&&p.flags.includes('bulk')){ok=false;why='Bulk cargo is not practical by air';}
    if(k==='rail'&&!lm.rail){ok=false;why='No practical rail link on this lane';}
    if(k==='truck'&&!lm.truck){ok=false;why='No practical road link on this lane';}
    if(from===to){ok=false;why='Choose two different countries';}
    if((sea||air)&&(!O||!D)){ok=false;why=sea?'No seaport available at one end':'No airport available at one end';}
    if(sea&&O&&D&&O.loc===D.loc){ok=false;why='Both ends use the same port. Move this one by road';}
    const chg=sea?(p.flags.includes('bulk')?tonnes:Math.max(tonnes,cbm)):k==='rail'?Math.max(tonnes,cbm/2):k==='truck'?Math.max(tonnes,cbm/3):Math.max(tonnes,cbm/6);
    // main leg
    let dist,pre={km:0,cost:0,days:0},post={km:0,cost:0,days:0},tr=null,transitCost=0;
    if(sea||air){
      const circ=sea?seaFactor(O.c,D.c):1.05;dist=km(O,D)*circ;
      pre=roadLeg(R.fc,O,null,tonnes,cbm,from,sea?100:60);
      post=roadLeg(D,R.tc,D.loc,tonnes,cbm,D.c===to?to:D.c,sea?100:60);
      tr=D.c!==to?NET.transit[to]:null;
      if(tr){transitCost=tonnes*tr.fee+tr.fixed;post.cost+=transitCost;post.days+=tr.days;}
    }else dist=k==='truck'?Math.max(gc*1.2,netRoadKm(R.fc,R.tc,R.fc.n)):gc*1.25;
    let rate=m.rate;if(sea&&p.flags.includes('bulk'))rate*=.5;
    let mult=1;if(p.flags.includes('reefer'))mult*=sea?1.7:air?1.15:k==='rail'?1.6:1.5;if(p.flags.includes('hazmat'))mult*=air?1.4:k==='truck'?1.2:1.15;
    const season=seasonMult(k,dateD);
    const linehaul=Math.max(chg*dist*rate*mult*season,sea?600:air?900:350);
    const origin=(m.fixB*.5+chg*m.fixT*.5)*mult*.9+60, dest=(m.fixB*.5+chg*m.fixT*.5)*mult*.9+80;
    const lastmile=180+tonnes*6;
    const insRate=p.flags.includes('highvalue')?.008:m.ins;const ins=value*1.1*insRate;
    const cif=value+linehaul+pre.cost+origin+ins;const dutyR=p.duty*B.dm/100;
    const dutyBase=value+linehaul+ins+(post.km?post.cost:0);
    const duty=dutyBase*dutyR;const vat=(dutyBase+duty)*B.vat/100;
    const custD=CUST_DAYS[to];
    const oProc=sea?3:air?1:0,dProc=sea?2+custD:air?.5+custD:k==='rail'?2.5+custD*.5:1+custD*.3;
    const mainDays=dist/m.speed;
    const days=pre.days+oProc+mainDays+dProc+post.days+(sea||air?.5:0);
    const dmin=days*.9,dmax=days*(sea?1.3:air?1.2:1.18);
    const co2=tonnes*dist*m.co2/1000+tonnes*(pre.km+post.km)*MODES.truck.co2/1000;
    const rel=Math.max(60,m.rel-100*(RISK[from]+RISK[to])*(sea?.6:1)-(tr?4:0));
    if(ok&&p.shelf&&dmax>p.shelf*.6){ok=false;why=`Transit would use over 60% of the ${p.shelf}-day shelf life`;}
    const legs=(sea||air)?[
      {t:'road',label:`Road: ${R.fc.n} to ${O.n}`,km:pre.km,days:pre.days,cost:pre.cost,note:'Truck pre-carriage'},
      {t:'proc',label:`Export clearance and ${sea?'port':'airport'} handling at ${O.n}`,days:oProc,cost:origin,note:CUSTOMS[from][0]},
      {t:k,label:`${sea?'Sea':'Air'}: ${O.n} to ${D.n}`,km:dist,days:mainDays,cost:linehaul,note:sea?`${O.loc} to ${D.loc}`:`${O.iata} to ${D.iata}`},
      {t:'proc',label:`Arrival and import clearance at ${D.n}`,days:dProc,cost:dest,note:D.c===to?CUSTOMS[to][1]:'Cargo clears in '+B.n+' under customs transit'},
      {t:'road',label:`Road: ${D.n} to ${R.tc.n}${tr?' (crosses a border)':''}`,km:post.km,days:post.days,cost:post.cost,note:tr?`Includes about ${money(transitCost,{d:0})} in transit fees and bond; ${tr.days} days allowed at the border`:'Truck on-carriage'},
      {t:'last',label:`Delivery to the buyer's door in ${R.tc.n}`,days:.5,cost:lastmile,note:'Local delivery'}]
      :[{t:k,label:`${m.n}: ${R.fc.n} to ${R.tc.n}`,km:dist,days:mainDays,cost:linehaul+origin+dest,note:'Direct'},{t:'proc',label:`Import clearance in ${B.n}`,days:dProc,cost:0,note:CUSTOMS[to][1]},{t:'last',label:"Delivery to the buyer's door",days:.5,cost:lastmile,note:'Local delivery'}];
    res.modes[k]={k,ok,why,dist,linehaul,pre,post,transit:tr,transitCost,O,D,legs,origin,dest,lastmile,ins,duty,vat,cif,dutyR,days,dmin,dmax,co2,rel,custD,chg,season,
      total:linehaul+pre.cost+post.cost+origin+dest+lastmile+ins+duty+vat};
  });
  res.inco=INCOTERMS.find(x=>x[0]===inco)||INCOTERMS[3];
  return res;
}
function rankModes(q,w){
  const f=Object.values(q.modes).filter(m=>m.ok);if(!f.length)return [];
  const fr=m=>m.linehaul+m.pre.cost+m.post.cost+m.origin+m.dest+m.lastmile+m.ins;
  const mm=(fn)=>{const v=f.map(fn);return [Math.min(...v),Math.max(...v)];};
  const [c0,c1]=mm(fr),[t0,t1]=mm(m=>m.days),[e0,e1]=mm(m=>m.co2);const sum=(w.cost+w.speed+w.co2)||1;
  f.forEach(m=>{const nc=(fr(m)-c0)/((c1-c0)||1),nt=(m.days-t0)/((t1-t0)||1),ne=(m.co2-e0)/((e1-e0)||1);m.freightCost=fr(m);m.score=Math.round(100*(1-(w.cost*nc+w.speed*nt+w.co2*ne)/sum)*(m.rel/100)*(0.7+0.3)) ;});
  return f.sort((a,b)=>b.score-a.score);
}
const lgDays=d=>d<10?d.toFixed(1):Math.round(d);

/* ============ route builder: pick the origin city, the port or airport at each end, and compare the options ============ */
const frtOf=m=>m.total-m.duty-m.vat;
function routeCard(L,q,kind){
  const sea=kind==='sea',R=q.route,key=sea?'loc':'iata',B=CO[L.to];
  const oList=sea?netPorts(L.from):netAirports(L.from),dList=sea?netPorts(L.to):netAirports(L.to);
  const cur=sea?{o:R.sp,d:R.sd}:{o:R.ap,d:R.ad};
  const rk=sea?{o:'sp',d:'sd'}:{o:'ap',d:'ad'};
  const explicit=side=>!!state.route[rk[side]]&&[...(side==='o'?oList:dList)].some(x=>x[key]===state.route[rk[side]]);
  const optRows=(list,side)=>{
    const rows=list.map(n=>{const q2=quote(L.from,L.to,L.pid,L.qty,L.inco,L.week,{[rk[side]]:n[key]}),m2=q2.modes[kind];return {n,m2,ok:m2&&m2.ok};});
    const best=rows.filter(r=>r.ok).sort((a,b)=>frtOf(a.m2)-frtOf(b.m2))[0];
    return rows.map(r=>{const on=r.n[key]===cur[side][key];
      return `<tr class="click ${on?'mine':''}" data-set="${rk[side]}" data-v="${r.n[key]}"><td><b>${esc(r.n.n)}</b> <span class="mono dim fs-12">${r.n[key]}</span>${on?(explicit(side)?' <span class="chip brass">Selected</span>':' <span class="chip">Auto</span>'):''}${best&&best.n===r.n?' <span class="chip good">Lowest cost</span>':''}<div class="dim fs-12">${esc(r.n.note)}</div></td>
        <td class="r num">${r.ok?fmt(side==='o'?r.m2.pre.km:r.m2.post.km)+' km':'<span class="dim">n/a</span>'}</td><td class="r num">${r.ok?money(frtOf(r.m2),{auto:true}):''}</td><td class="r num">${r.ok?lgDays(r.m2.days)+' d':''}</td></tr>`;}).join('');};
  const th=(a,b)=>`<thead><tr><th>${a}</th><th class="r">${b}</th><th class="r">Freight to door</th><th class="r">Days</th></tr></thead>`;
  const selOpts=(list,v)=>list.map(n=>`<option value="${n[key]}" ${n[key]===v?'selected':''}>${esc(n.n)} (${n[key]})</option>`).join('');
  const gw=!sea?'':(B.landlocked?`<p class="mute fs-13 mt-2">${B.n} has no seaport. These are gateway ports in neighbouring countries; cargo continues by road under customs transit.</p>`:'');
  return `<div class="card"><div class="row between"><h3>${sea?'Seaports':'Airports'}</h3><span class="chip ${sea?'sea':'brass'}">${sea?'Sea freight':'Air freight'}</span></div>
   <div class="sub">${sea?'Choose where cargo is loaded and unloaded. Road legs and freight to the door update for each choice.':'Choose the departure and arrival airports. Road legs to and from the airport are priced too.'}</div>
   <div class="grid g2 gap-3"><label class="f">${sea?'Load at':'Fly from'}<select data-sel="${rk.o}">${selOpts(oList,cur.o[key])}</select></label>
    <label class="f">${sea?'Unload at':'Fly to'}<select data-sel="${rk.d}">${selOpts(dList,cur.d[key])}</select></label></div>
   <div class="mute mono fs-12 ls-wide upper mt-4 mb-2">Origin options from ${esc(R.fc.n)}</div><div class="tw"><table class="tbl">${th(sea?'Port':'Airport','Road to it')}<tbody>${optRows(oList,'o')}</tbody></table></div>
   <div class="mute mono fs-12 ls-wide upper mt-4 mb-2">Destination options for ${esc(R.tc.n)}</div><div class="tw"><table class="tbl">${th(sea?'Port':'Airport','Road to city')}<tbody>${optRows(dList,'d')}</tbody></table></div>${gw}</div>`;
}
function legTable(sel){
  const tot=sel.legs.reduce((s,l)=>s+l.days,0);
  const icon2={road:'Road',sea:'Sea',air:'Air',rail:'Rail',truck:'Road',proc:'Port and customs',last:'Delivery'};
  return `<div class="tw"><table class="tbl"><thead><tr><th>#</th><th>Leg</th><th>Mode</th><th class="r">Distance</th><th class="r">Days</th><th class="r">Cost</th></tr></thead><tbody>${sel.legs.map((l,i)=>`<tr><td class="mono">${i+1}</td><td><b>${esc(l.label)}</b><div class="dim fs-12">${esc(l.note||'')}</div></td><td><span class="chip ${l.t==='road'||l.t==='truck'?'':l.t==='proc'||l.t==='last'?'':'sea'}">${icon2[l.t]||l.t}</span></td><td class="r num">${l.km?fmt(l.km)+' km':''}</td><td class="r num">${lgDays(l.days)}</td><td class="r num">${l.cost?money(l.cost,{d:0}):'in lines below'}</td></tr>`).join('')}</tbody></table></div><p class="dim fs-12 mt-2">About ${lgDays(tot)} days in total, before the allowance for delays (${lgDays(sel.dmin)} to ${lgDays(sel.dmax)} days).</p>`;
}
function routeView(q,sel){
  const R=q.route,pts=sel.O?[R.fc,sel.O,sel.D,R.tc]:[R.fc,R.tc];
  const nodes=pts.map((p,i)=>({c:'n'+i,n:p.n,lab:p.n,lat:p.lat,lon:p.lon}));
  const arcs=[];for(let i=0;i<nodes.length-1;i++){const mid=sel.O&&i===1;arcs.push({from:nodes[i].c,to:nodes[i+1].c,hot:mid,road:!mid&&!!sel.O||(!sel.O&&(sel.k==='truck'||sel.k==='rail')),col:mid?MODES[sel.k].col:tok('cat-cons')});}
  const lons=pts.map(p=>p.lon),lats=pts.map(p=>p.lat),cx=(Math.min(...lons)+Math.max(...lons))/2,cy=(Math.min(...lats)+Math.max(...lats))/2;
  const span=Math.max((Math.max(...lons)-Math.min(...lons))*1.5,(Math.max(...lats)-Math.min(...lats))*1.5/.367,14),h=span*.367;
  return {nodes,arcs,view:{lon0:cx-span/2,lon1:cx+span/2,lat0:cy-h/2,lat1:cy+h/2}};
}

/* ============ LOGISTICS VIEW ============ */
VIEWS.logistics=function(root){
  const L=state.lg;const p0=PM[L.pid];if(L.qty==null)L.qty=p0.dq;
  const q=quote(L.from,L.to,L.pid,L.qty,L.inco,L.week);const ranked=rankModes(q,L.w);const p=PM[L.pid];
  if(!L.mode||!q.modes[L.mode]||!q.modes[L.mode].ok)L.mode=ranked.length?ranked[0].k:null;
  const sel=L.mode?q.modes[L.mode]:null;
  const B=CO[L.to],A=CO[L.from],R=q.route;
  const strip=sel&&sel.O?{a:{code:sel.O.loc||sel.O.iata,name:`${sel.O.n}, ${netName(sel.O.c)}`},b:{code:sel.D.loc||sel.D.iata,name:`${sel.D.n}, ${netName(sel.D.c)}`}}:{};
  root.innerHTML=`<div class="page"><div class="wrap">
   <div class="ph"><h1>The cheapest, fastest or greenest way to move it</h1><p>Compare sea, air, rail and road for any lane, weigh cost against time and carbon, and see the full landed cost with duties and taxes. The optimizer also finds the best week to book.</p></div>
   <div class="grid g12">
    <div class="card"><h3>Shipment</h3><div class="sub">Change anything and the plan recalculates. Your lane is shared with Overview and Paperwork.</div>
     <div class="grid g2 gap-3">
      <label class="f">From country<select id="lf">${cOpts(L.from)}</select></label><label class="f">To country<select id="lt">${cOpts(L.to)}</select></label>
      <label class="f">Pick up in<select id="lfc">${netCities(L.from).map(c=>`<option ${c.n===R.fc.n?'selected':''}>${esc(c.n)}</option>`).join('')}</select></label><label class="f">Deliver to<select id="ltc">${netCities(L.to).map(c=>`<option ${c.n===R.tc.n?'selected':''}>${esc(c.n)}</option>`).join('')}</select></label>
      <label class="f span-all">Product<select id="lp">${pOpts(L.pid)}</select></label>
      <label class="f">Quantity (${p.unit})<input id="lq" type="number" min="1" value="${L.qty}"></label>
      <label class="f"><span>${term('incoterm','Incoterm')}</span><select id="li">${INCOTERMS.map(x=>`<option value="${x[0]}" ${x[0]===L.inco?'selected':''}>${x[0]} · ${x[1]}</option>`).join('')}</select></label></div>
     <div class="row mt-4 fs-13"><span class="chip">${fmt(q.tonnes,q.tonnes<10?1:0)} t</span><span class="chip">${fmt(q.cbm,0)} m³</span><span class="chip">Cargo ${money(q.value,{auto:true})}</span><span class="chip">${fmt(q.gc)} km direct</span></div>
    </div>
    <div class="stack">${laneStrip(L.from,L.to,{...strip,mid:sel?`${MODES[sel.k].n.toLowerCase()} · ${lgDays(sel.days)} d · ${fmt(sel.dist)} km`:'no practical route',note:`${p.name} · ${L.inco}`})}<div class="mapbox" id="lmap"><div class="maplegend"><span><i style="background:${sel?MODES[sel.k].col:tok('text')}"></i>${sel&&sel.O?esc(sel.O.n)+' → '+esc(sel.D.n):esc(R.fc.n)+' → '+esc(R.tc.n)}</span></div></div>
     <div class="card"><h3>What matters most?</h3><div class="sub">Drag to re-rank the options below.</div>
     ${[['cost','Lower cost'],['speed','Faster delivery'],['co2','Lower carbon']].map(([k,l])=>`<label class="f mt-3"><span class="row between"><span>${l}</span><span class="brass">${L.w[k]}</span></span><input type="range" min="0" max="100" value="${L.w[k]}" data-w="${k}"></label>`).join('')}</div></div></div>
   <div class="sec" style="margin-top:26px"><h2>Ports and airports</h2><p class="sub">Cargo travels from ${esc(R.fc.n)} by road to a port or airport, moves by sea or air, then continues by road to ${esc(R.tc.n)}. Choose each end, or leave them on Auto.</p></div>
   <div class="stack mt-4">${routeCard(L,q,'sea')}${routeCard(L,q,'air')}</div>
   <div class="sec" style="margin-top:26px"><div class="row between"><div><h2>Route options</h2><p class="sub" style="margin:0">Ranked for your priorities. Week of ${dateS(weekDate(L.week))}. Sea rates are calibrated to the Drewry World Container Index: $3,504 per 40ft Shanghai to Rotterdam, 12 Nov 2026.</p></div><span class="row"><span class="chip">Planning estimate</span>${sel?`<a class="btn primary sm" href="#paperwork" id="toPw">Next: documents for this lane</a>`:''}</span></div></div>
   <div class="grid g4 mt-4" id="mc">${Object.values(q.modes).map(m=>{const r=ranked.findIndex(x=>x.k===m.k);const M=MODES[m.k];
      return m.ok?`<div class="mc ${L.mode===m.k?'on':''} ${r===0?'best':''}" data-m="${m.k}" tabindex="0" role="button"><span class="rk">${r===0?'<span class="chip on">Best fit</span>':`<span class="chip">#${r+1}</span>`}</span><h4 style="color:${M.col}">${M.n}</h4>
        <div class="big">${money(m.freightCost,{auto:true})}</div><div class="mute fs-12">freight, handling and insurance</div>
        <div class="row between mono fs-12"><span>${lgDays(m.dmin)}–${lgDays(m.dmax)} days</span><span>${fmt(m.co2)} kg CO₂</span></div>
        <div class="row between mono fs-12"><span>${m.rel.toFixed(0)}% on time</span><span>score ${m.score}</span></div><div class="meter"><i style="width:${m.score}%;background:${M.col}"></i></div></div>`
      :`<div class="mc off"><h4 class="dim">${M.n}</h4><p class="mute fs-13">${esc(m.why||'Not available')}</p></div>`;}).join('')}</div>
   ${sel?`<div class="card sec"><div class="row between"><div><h3>Door to door · ${MODES[sel.k].n}</h3><div class="sub">${esc(R.fc.n)} to ${esc(R.tc.n)}, leg by leg. ${CUST_DAYS[L.to]} day${CUST_DAYS[L.to]===1?'':'s'} assumed for import clearance in ${B.n}.</div></div><div class="row">${sel.O?`<span class="chip">Congestion at ${esc(sel.O.n)}: ${['Low','Moderate','Low','High'][hashStr(sel.O.loc||sel.O.iata)%4]}</span><span class="chip">Congestion at ${esc(sel.D.n)}: ${['Low','Moderate','Moderate','High'][hashStr(sel.D.loc||sel.D.iata)%4]}</span>`:''}</div></div><div id="tl"></div><div class="mapbox mt-4" id="rmap"></div><p class="dim fs-12 mt-2">Solid line: main sea or air leg. Dashed lines: road legs. Distances are approximate.</p></div>
   <div class="card sec"><h3>Cost against time</h3><div class="sub">Bubble size is carbon. Lower left is better.</div><div id="scat"></div></div>
   <div class="grid g2 sec">
    <div class="card"><div class="row between"><h3>Landed cost, line by line</h3><span class="chip brass">${L.inco}</span></div><div class="sub">Who pays what under ${L.inco}. Duty and tax are estimates.</div><div id="cb"></div></div>
    <div class="stack"><div class="card"><h3>Best time to book</h3><div class="sub">Price multiplier by departure week for ${MODES[sel.k].n.toLowerCase()}. Click a week.</div><div class="heat" id="heat"></div><p class="mute fs-13 mt-3" id="heatTip"></p></div>
     <div class="card"><h3>Lane notes for ${esc(p.name)}</h3><div class="stack gap-2 fs-13" id="notes"></div></div></div></div>`:`<div class="card sec"><p class="mute">No viable mode for this selection. Try a different lane, product or quantity.</p></div>`}
  </div></div>`;
  // events
  const redo=()=>rerender();
  const toPw=$('#toPw');if(toPw)toPw.onclick=()=>{state.pw.mode=({sea:'sea',air:'air',rail:'rail',truck:'truck'})[L.mode]||state.pw.mode;};
  $('#lf').onchange=e=>{L.from=e.target.value;if(L.from===L.to)L.to=COUNTRIES.find(c=>c.c!==L.from).c;state.route={};L.mode=null;redo();};
  $('#lt').onchange=e=>{L.to=e.target.value;if(L.from===L.to)L.from=COUNTRIES.find(c=>c.c!==L.to).c;state.route={};L.mode=null;redo();};
  $('#lfc').onchange=e=>{state.route.fc=e.target.value;state.route.sp=state.route.ap=null;redo();};
  $('#ltc').onchange=e=>{state.route.tc=e.target.value;state.route.sd=state.route.ad=null;redo();};
  $$('[data-sel]').forEach(s=>s.onchange=()=>{state.route[s.dataset.sel]=s.value;redo();});
  $$('tr[data-set]').forEach(r=>r.onclick=()=>{state.route[r.dataset.set]=r.dataset.v;redo();});
  $('#lp').onchange=e=>{L.pid=e.target.value;L.qty=null;L.mode=null;redo();};
  $('#lq').onchange=e=>{L.qty=Math.max(1,+e.target.value||1);redo();};$('#li').onchange=e=>{L.inco=e.target.value;redo();};
  $$('[data-w]').forEach(r=>{r.oninput=()=>{L.w[r.dataset.w]=+r.value;r.previousElementSibling.lastElementChild.textContent=r.value;};r.onchange=()=>{L.mode=null;redo();};});
  $$('#mc .mc[data-m]').forEach(c=>{c.onclick=()=>{L.mode=c.dataset.m;redo();};c.onkeydown=e=>{if(e.key==='Enter'){L.mode=c.dataset.m;redo();}};});
  const map=WorldMap($('#lmap'),{arcs:sel?[{from:L.from,to:L.to,hot:true,col:MODES[sel.k].col}]:[],active:()=>L.from});onCleanup(()=>map.stop());
  if(!sel)return;
  const rv=routeView(q,sel);const rm=WorldMap($('#rmap'),{nodes:rv.nodes,arcs:rv.arcs,view:rv.view,labels:true,tipHtml:n=>`<b>${esc(n.n)}</b>`});onCleanup(()=>rm.stop());
  $('#tl').innerHTML=legTable(sel);
  // scatter
  const f=ranked;const W=520,H=300,pad={l:56,r:34,t:14,b:42};
  const cx=Math.max(...f.map(m=>m.freightCost))*1.15,cy=Math.max(...f.map(m=>m.dmax))*1.15,ce=Math.max(...f.map(m=>m.co2))||1;
  const X=v=>pad.l+v/cx*(W-pad.l-pad.r),Y=v=>H-pad.b-v/cy*(H-pad.t-pad.b);
  let svg=`<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Cost against transit time by mode">`;
  for(let i=0;i<=4;i++){const xv=cx*i/4,yv=cy*i/4;svg+=`<line x1="${pad.l}" x2="${W-pad.r}" y1="${Y(yv)}" y2="${Y(yv)}" stroke="currentColor" class="dim" stroke-opacity=".3"/><text x="${pad.l-8}" y="${Y(yv)+4}" text-anchor="end" font-size="12" fill="currentColor" class="mute">${Math.round(yv)}d</text><text x="${X(xv)}" y="${H-pad.b+16}" text-anchor="middle" font-size="12" fill="currentColor" class="mute">${money(xv,{compact:true})}</text>`;}
  svg+=`<text x="${(W+pad.l)/2}" y="${H-6}" text-anchor="middle" font-size="12" fill="currentColor" class="dim">freight, handling and insurance</text>`;
  f.forEach(m=>{const r=7+Math.sqrt(m.co2/ce)*16;svg+=`<circle cx="${X(m.freightCost)}" cy="${Y(m.days)}" r="${r}" fill="${MODES[m.k].col}" fill-opacity=".28" stroke="${MODES[m.k].col}" stroke-width="${m.k===L.mode?3:1.5}"/><text x="${X(m.freightCost)}" y="${Y(m.days)-r-5}" text-anchor="middle" font-size="11" fill="currentColor" class="c-text">${MODES[m.k].n.split(' ')[0]}</text>`;});
  $('#scat').innerHTML=svg+'</svg>';
  // cost breakdown
  const inc=q.inco[2];const road=(l,leg)=>`Road: ${l[0]} to ${l[1]} (${fmt(leg.km)} km${leg===sel.post&&sel.transit?', incl. transit fees':''})`;
  const lines=[...(sel.O?[[road([R.fc.n,sel.O.n],sel.pre),sel.pre.cost,[0,1]]]:[]),[sel.O?`Export clearance and ${sel.O.n} handling`:'Pre-carriage and export handling',sel.origin,[0,1]],['Main freight',sel.linehaul,[2]],['Cargo insurance',sel.ins,[3]],[sel.O?`Import clearance and ${sel.D.n} handling`:'Import clearance and terminal',sel.dest,[4]],...(sel.O?[[road([sel.D.n,R.tc.n],sel.post),sel.post.cost,[6]]]:[]),[`Duties (${(sel.dutyR*100).toFixed(1)}%) and ${B.vat}% tax`,sel.duty+sel.vat,[5]],['Delivery to the buyer\'s door',sel.lastmile,[6]]];
  let bsum=0,ssum=0;const rowsH=lines.map(l=>{const who=l[2].every(i=>inc[i]==='S')?'S':l[2].every(i=>inc[i]==='B')?'B':(inc[l[2][0]]);if(who==='S')ssum+=l[1];else bsum+=l[1];return `<tr><td>${l[0]}</td><td class="r num">${money(l[1],{d:0})}</td><td><span class="chip ${who==='S'?'brass':'sea'}">${who==='S'?'Seller':'Buyer'}</span></td></tr>`;}).join('');
  const landed=q.value+bsum;
  $('#cb').innerHTML=`<div class="tw"><table class="tbl"><thead><tr><th>Line</th><th class="r">Amount</th><th>Pays</th></tr></thead><tbody>${rowsH}</tbody></table></div>
   <hr class="hr"><div class="grid g2 gap-3"><div class="kpi"><b class="num">${money(landed,{auto:true})}</b><span>Buyer's landed cost</span></div><div class="kpi" style="border-color:var(--sea)"><b class="num">${money(landed/L.qty)}</b><span>Landed per ${p.unit}</span></div></div>
   <p class="dim fs-12 mt-3">Cargo value ${money(q.value,{auto:true})} plus buyer-paid lines ${money(bsum,{auto:true})}. Seller-paid lines ${money(ssum,{auto:true})} are normally built into the quoted price.</p>`;
  // heat strip
  const mults=Array.from({length:10},(_,i)=>seasonMult(sel.k,weekDate(i)));const mn=Math.min(...mults),mxm=Math.max(...mults);
  $('#heat').innerHTML=mults.map((m,i)=>{const t=(m-mn)/((mxm-mn)||1);const col=`hsl(${Math.round(150-150*t)} 55% ${32+t*4}%)`;return `<div class="${i===L.week?'on':''}" style="background:${col}" data-wk="${i}" title="${dateS(weekDate(i))}"><b>${(m).toFixed(2)}×</b><br><span style="opacity:.85">${weekDate(i).toLocaleDateString('en-GB',{day:'2-digit',month:'short'})}</span></div>`;}).join('');
  $$('#heat div').forEach(d=>d.onclick=()=>{L.week=+d.dataset.wk;redo();});
  const bi=mults.indexOf(mn);$('#heatTip').innerHTML=bi===L.week?`<b class="c-text">This is the cheapest week in the next ten.</b> Rates rise into the Lunar New Year rush in late January.`:`Booking the week of <b class="c-text">${dateS(weekDate(bi))}</b> costs about <b class="good">${((1-mn/mults[L.week])*100).toFixed(1)}% less</b> on main freight than your selected week.`;
  // notes
  const n=[];const F=p.flags;
  n.push(`<div><b>HS ${p.hs}</b> · ${esc(p.sku)}. Verify classification with a licensed customs broker.</div>`);
  n.push(`<div>Import duty about <b>${(sel.dutyR*100).toFixed(1)}%</b> and tax <b>${B.vat}%</b> in ${B.n}. Export filing: ${esc(CUSTOMS[L.from][0])}.</div>`);
  if(B.gw&&sel.D&&sel.D.c!==L.to)n.push(`<div class="warn"><b>Landlocked market.</b> ${esc(B.gw.warn)} Other gateways: ${esc(B.gw.alt)}.</div>`);
  if(F.includes('hazmat'))n.push(`<div class="warn">Dangerous goods. Needs UN-rated packaging and a DG declaration (IMDG by sea, IATA by air, ADR by road).</div>`);
  if(F.includes('reefer'))n.push(`<div class="warn">Temperature-controlled. Reefer equipment, cold-chain logging and a ${p.shelf}-day shelf life limit the routes.</div>`);
  if(F.includes('regulated'))n.push(`<div class="warn">Regulated goods. Expect an import licence or product registration in ${B.n}.</div>`);
  if(F.includes('highvalue'))n.push(`<div class="warn">High value. Bonded or secured handling, extra insurance and AML checks apply.</div>`);
  if(F.includes('food'))n.push(`<div>Food safety paperwork (health or phytosanitary certificate) is checked at the border.</div>`);
  if(sel.k==='sea')n.push(`<div>Sea estimate assumes ${Math.max(1,Math.ceil(Math.max(q.tonnes,0)/26))} container(s) at most, based on weight and volume. See Paperwork for packing.</div>`);
  $('#notes').innerHTML=n.join('');
};

/* ---- src/paperwork.js ---- */
/* ============ PAPERWORK ============ */
const FOODAPP={US:'FDA Prior Notice, filed before arrival',DE:'Common Health Entry Document (CHED) in TRACES',NL:'Common Health Entry Document (CHED) in TRACES',FR:'Common Health Entry Document (CHED) in TRACES',GB:'IPAFFS pre-notification',IN:'FSSAI import clearance'};
const CONF={DE:'CE marking and EU Declaration of Conformity',NL:'CE marking and EU Declaration of Conformity',FR:'CE marking and EU Declaration of Conformity',GB:'UKCA or CE marking and Declaration of Conformity',US:'FCC authorisation and safety listing (for example UL)',IN:'BIS registration (CRS) and test report',AE:'Conformity certificate (ECAS / ESMA scheme)',SA:'SASO conformity certificate (SABER)'};
function docsFor(from,to,pid,mode,inco){
  const p=PM[pid],F=p.flags,A=CO[from],B=CO[to],inc=INCOTERMS.find(x=>x[0]===inco);const d=[];
  const add=(phase,name,by,when,req,note)=>d.push({phase,name,by,when,req,note});
  add('Contract and payment','Sales contract or purchase order','Seller and buyer','Before shipment','Required','States price, quantity, Incoterm, payment terms and inspection rights.');
  add('Contract and payment','Commercial invoice','Seller','At shipment','Required','Declares value, HS code and origin. Customs on both sides assess duty from it.');
  add('Contract and payment','Packing list','Seller','At shipment','Required','Pieces, weights and dimensions per package. Customs and the carrier match cargo to it.');
  add('Contract and payment','Payment instrument or escrow instruction','Bank','Before shipment','Required','Letter of credit, or escrow release conditions tied to the documents below.');
  add('Export side','Export declaration','Exporter or customs broker','Before departure','Required',CUSTOMS[from][0]+'.');
  add('Export side','Certificate of origin','Chamber of commerce or customs','Before shipment','Usually','Needed to claim a preferential tariff and often by the buyer\'s bank.');
  add('Export side','Wood packaging treatment mark (ISPM 15)','Pallet supplier','Before packing','Required','Heat-treated and stamped pallets and crates avoid rejection at the border.');
  add('Export side','Pre-shipment inspection certificate','Independent inspector','Before shipment','If applicable','Quality and quantity check. Often required under a letter of credit.');
  const td={sea:['Bill of lading (B/L)','Carrier or forwarder','Receipt for cargo, contract of carriage and title document. Banks release payment against it.'],air:['Air waybill (AWB)','Airline or forwarder','Non-negotiable receipt and contract of carriage. Consignee is named.'],rail:['Rail consignment note (CIM / SMGS)','Rail operator','Contract of carriage by rail. Covers cross-border through-traffic.'],truck:['CMR consignment note','Road carrier','Contract of international carriage by road, signed at loading.']}[mode];
  add('Transport',td[0],td[1],'At shipment','Required',td[2]);
  add('Transport','Cargo insurance certificate',inc[2][3]==='S'?'Seller\'s insurer':'Buyer\'s insurer','Before departure',inc[2][3]==='S'?'Required':'Buyer arranges','Under '+inco+', the '+(inc[2][3]==='S'?'seller':'buyer')+' arranges cover.');
  if(A.landlocked||B.landlocked){const g=B.gw||A.gw;add('Transport','Transit declaration and bond for the inland corridor','Freight forwarder or transit agent','Before the cargo leaves '+g.port,'Required','Cargo for '+(B.gw?B.n:A.n)+' moves under customs transit from '+g.port+'. Get the route and the guarantee confirmed in writing, and check border status before dispatch.');}
  add('Import side','Import declaration','Importer or customs broker','On arrival','Required',CUSTOMS[to][1]+'.');
  add('Import side','Duty and tax payment proof','Importer','On arrival','Required',`Duty about ${(p.duty*B.dm).toFixed(1)}% and ${B.vat}% tax in ${B.n}. Estimates only.`);
  if(F.includes('food')){
    add('Product-specific',p.id==='meat'?'Veterinary health certificate':'Phytosanitary or health certificate','Exporting country authority','Before shipment','Required','Confirms the goods meet the importing country\'s plant or animal health rules.');
    add('Product-specific','Certificate of analysis','Accredited laboratory','Before shipment','Usually','Specification results per batch: moisture, residues, contaminants.');
    add('Product-specific','Destination food import approval','Importer','Before arrival','Required',FOODAPP[to]||'National food-safety import approval in '+B.n+'.');
    if(['grain','soy','coffee','cashew','sesame'].includes(pid))add('Product-specific','Fumigation certificate','Approved fumigator','Before loading','Usually','Pest treatment record, checked on arrival in many markets.');
    if(F.includes('perishable'))add('Product-specific','Cold-chain temperature log','Carrier and shipper','During transit','Required','Continuous recorder proves the cargo stayed in range. Needed for claims.');
    if(pid==='meat')add('Product-specific','Establishment approval listing','Exporting country authority','Before shipment','Required','The processing plant must be on the importing country\'s approved list.');
  }
  if(F.includes('hazmat')){add('Product-specific','Safety Data Sheet (SDS)','Manufacturer','Before shipment','Required','Hazards, handling and emergency response, in the language of the route.');add('Product-specific','Dangerous goods declaration',{sea:'Shipper (IMDG)',air:'Shipper (IATA)',rail:'Shipper (RID)',truck:'Shipper (ADR)'}[mode],'At shipment','Required','Classifies the cargo by UN number and confirms correct packaging and labels.');
    if(pid==='batt')add('Product-specific','UN 38.3 test summary','Battery manufacturer','Before shipment','Required','Proof the cells passed transport safety tests.');}
  if(F.includes('electronics'))add('Product-specific','Conformity documents',`Manufacturer`,'Before shipment','Required',(CONF[to]||'Conformity declaration and test report')+'. Add RoHS declaration if sold in the EU.');
  if(pid==='med')add('Product-specific','Device registration and ISO 13485 certificate','Manufacturer','Before shipment','Required','Registration in the importing market (for example CE under MDR, FDA, CDSCO).');
  if(pid==='aircraft')add('Product-specific','Airworthiness release and export-control check','Manufacturer','Before shipment','Required','EASA Form 1 or FAA 8130-3 release, plus a licence check for controlled technology.');
  if(pid==='mach')add('Product-specific','Declaration of conformity and manual','Manufacturer','At shipment','Required','Safety conformity and operating instructions. Run an export-control screening.');
  if(pid==='steel')add('Product-specific','Mill test certificate (EN 10204 3.1)','Steel mill','At shipment','Required','Chemistry and mechanical test results per heat. Check anti-dumping measures at the destination.');
  if(['ores','oil','chem'].includes(pid))add('Product-specific','Quality and quantity certificate','Independent inspector','At loading','Usually','Assay or specification and weight, sampled at loading. Used for final invoicing.');
  if(pid==='gems')add('Product-specific','Assay certificate and KYC / AML declaration','Refiner and bank','Before shipment','Required','Purity proof and source-of-funds checks. Secured, insured carriage only.');
  if(['textile','cotton'].includes(pid))add('Product-specific','Fibre composition declaration',"Manufacturer",'At shipment','Required','Labelling and content rules apply. Add GOTS or OEKO-TEX transaction certificates if you claim them.');
  if(pid==='cotton')add('Product-specific','Phytosanitary certificate','Exporting plant authority','Before shipment','Usually','Raw cotton fibre is a plant product in many markets.');
  if(['furn','paper','timber'].includes(pid))add('Product-specific','Timber legality declaration','Manufacturer','At shipment','Usually','EU Timber Regulation or US Lacey Act declaration, with FSC chain-of-custody where claimed.');
  return d;
}
function packPlan(from,pid,qty,mode){
  const p=PM[pid],t=qty*p.kg/1000,cbm=t*p.cbm;const out={t,cbm,lines:[]};
  if(p.flags.includes('bulk')){out.eq='Bulk shipment: vessel hold or tank, no pallets';out.n=0;out.pallets=0;return out;}
  if(p.id==='gems'){out.eq='Sealed security boxes in insured air consignment';out.n=0;out.pallets=0;return out;}
  const reefer=p.flags.includes('reefer');
  const cbmLoad=cbm/.85;
  if(mode==='air'){out.eq=`Air pallets or ULDs, about ${Math.ceil(Math.max(t*1000/1200,cbm/4.5))} position(s)`;}
  else if(mode==='truck'){out.eq=`${Math.max(1,Math.ceil(Math.max(t/24,cbmLoad/82)))} × 13.6 m trailer${reefer?' (reefer)':''}`;}
  else{let n40=Math.max(t/26,cbmLoad/67);
    if(!reefer&&t<=25&&cbmLoad<=30){out.eq="1 × 20' container";}
    else{const n=Math.max(1,Math.ceil(n40-.001));out.eq=`${n} × 40' ${reefer?'reefer':'high-cube'} container${n>1?'s':''} (${t/26>cbmLoad/67?'weight':'volume'}-bound)`;}
  }
  out.pallets=Math.max(Math.ceil(cbm/1.7),Math.ceil(t/1.0));out.n=1;return out;
}

VIEWS.paperwork=function(root){
  const W=state.pw;const p0=PM[W.pid];if(W.qty==null)W.qty=p0.dq;const p=PM[W.pid];
  if(W.from===W.to)W.to=COUNTRIES.find(c=>c.c!==W.from).c;
  const A=CO[W.from],B=CO[W.to];const docs=docsFor(W.from,W.to,W.pid,W.mode,W.inco);
  const key=[W.from,W.to,W.pid,W.mode].join('|');state.pwDone=state.pwDone||{};const done=state.pwDone[key]||(state.pwDone[key]={});
  const pk=packPlan(W.from,W.pid,W.qty,W.mode);
  const phases=['Contract and payment','Export side','Transport','Import side','Product-specific'].filter(ph=>docs.some(d=>d.phase===ph));
  const sup=SUPPLIERS.find(s=>s.c===W.from&&s.pid===W.pid)||SUPPLIERS.find(s=>s.c===W.from)||SUPPLIERS[0];const buy=BUYERS.find(b=>b.c===W.to&&b.pid===W.pid)||BUYERS.find(b=>b.c===W.to)||BUYERS[0];
  const inc=INCOTERMS.find(x=>x[0]===W.inco);
  root.innerHTML=`<div class="page"><div class="wrap">
   <div class="ph"><h1>Every document for the lane, before it becomes a delay</h1><p>Choose a lane and product. The exchange lists the documents each side needs, who issues them and when, then fills the invoice, packing list and transport document from the deal.</p></div>
   <div class="card"><div class="grid g4 items-end">
    <label class="f">From<select id="pf">${cOpts(W.from)}</select></label><label class="f">To<select id="pt">${cOpts(W.to)}</select></label>
    <label class="f">Product<select id="pp">${pOpts(W.pid)}</select></label><label class="f">Quantity (${p.unit})<input id="pq" type="number" min="1" value="${W.qty}"></label>
    <label class="f"><span>${term('incoterm','Incoterm')}</span><select id="pi">${INCOTERMS.map(x=>`<option value="${x[0]}" ${x[0]===W.inco?'selected':''}>${x[0]} · ${x[1]}</option>`).join('')}</select></label>
    <label class="f">Transport<select id="pm">${[['sea','Sea'],['air','Air'],['rail','Rail'],['truck','Road']].map(x=>`<option value="${x[0]}" ${x[0]===W.mode?'selected':''}>${x[1]}</option>`).join('')}</select></label></div></div>
   <div class="row between mt-4"><span class="mute fs-13">Your lane is shared with Overview and Logistics.</span><a class="btn sm" href="#logistics">Compare freight options</a></div>
   <div class="mt-3">${laneStrip(W.from,W.to,{mid:({sea:'sea',air:'air',rail:'rail',truck:'road'})[W.mode],note:`${p.name} · ${W.inco}`})}</div>
   <div class="grid g4 mt-4"><div class="kpi"><b class="mono fs-24">${p.hs}</b><span>${term('hs','Indicative HS code')}</span></div><div class="kpi"><b class="num">${(p.duty*B.dm).toFixed(1)}%</b><span>Import duty in ${B.n} (est.)</span></div><div class="kpi"><b class="num">${B.vat}%</b><span>VAT or GST</span></div><div class="kpi"><b class="num">${CUST_DAYS[W.to]} d</b><span>Typical import clearance</span></div></div>
   <div class="grid g31 sec">
    <div class="card"><div class="row between"><div><h3>Document checklist</h3><div class="sub">${docs.length} documents for ${A.n} to ${B.n} by ${W.mode === 'truck' ? 'road' : W.mode}. Tick off what is ready.</div></div><div style="min-width:150px"><div class="row between mono fs-12"><span class="mute">Ready</span><b id="dn"></b></div><div class="meter mt-2"><i id="dm"></i></div></div></div>
     ${phases.map(ph=>`<div class="mono dim fs-12 upper mt-4 mb-1" style="letter-spacing:.1em">${ph}</div><div class="tw"><table class="tbl"><tbody>${docs.filter(d=>d.phase===ph).map(d=>{const id=d.name;return `<tr><td style="width:30px"><input type="checkbox" data-doc="${esc(id)}" ${done[id]?'checked':''} aria-label="Mark ${esc(id)} ready"></td><td><b>${esc(d.name)}</b><div class="mute fs-12">${esc(d.note)}</div></td><td class="nowrap fs-12 mute">${esc(d.by)}<br><span class="dim">${esc(d.when)}</span></td><td><span class="chip ${d.req==='Required'?'brass':d.req==='Usually'?'warn':''}">${d.req}</span></td></tr>`;}).join('')}</tbody></table></div>`).join('')}</div>
    <div class="stack">
     <div class="card"><h3>Packing and loading</h3><div class="sub">${fmt(pk.t,pk.t<10?1:0)} t, ${fmt(pk.cbm,0)} m³ net</div><div class="kpi mb-3"><b class="fs-20">${pk.eq}</b><span>Suggested equipment</span></div>
      <ul class="mute fs-13 gap-2" style="margin:0;padding-left:18px;display:flex;flex-direction:column">
       ${pk.pallets?`<li>About <b class="c-text">${pk.pallets}</b> pallets (1.2 × 1.0 m, ISPM 15 stamped), strapped and corner-protected.</li>`:''}
       <li>Mark every package: shipping marks, gross and net weight, country of origin, destination port.</li>
       ${p.flags.includes('food')?'<li>Food-grade packaging, clean and odour-free container, desiccant against condensation.</li>':''}
       ${p.flags.includes('reefer')?`<li>Pre-cool the container to set-point before loading and log temperature to the door.</li>`:''}
       ${p.flags.includes('hazmat')?'<li>UN-rated packaging with class labels and orientation arrows. Segregate incompatible goods.</li>':''}
       ${p.flags.includes('electronics')?'<li>Anti-static bags, humidity cards, shock indicators on high-value cartons.</li>':''}
       ${['textile','cotton','paper','furn'].includes(p.id)?'<li>Moisture barrier wrap and desiccant. Corner boards on stacked cartons.</li>':''}
       ${W.mode==='sea'?'<li>Photograph the loaded and sealed container; record the seal number on every document.</li>':''}</ul></div>
     <div class="card"><h3>Who handles what</h3><div class="sub">Under ${inc[0]} · ${inc[1]}</div>${IXCOLS.map((c,i)=>`<div class="row between fs-13" style="padding:5px 0;border-bottom:1px solid var(--line)"><span>${c}</span><span class="chip ${inc[2][i]==='S'?'brass':'sea'}">${inc[2][i]==='S'?'Seller':'Buyer'}</span></div>`).join('')}</div></div></div>
   <div class="sec"><h2>Auto-filled documents</h2><p class="sub">Generated from the deal data, ready to review and send to the bank, carrier and customs broker. Sample parties.</p>
    <div class="tabs"><button data-d="invoice" class="${W.doc==='invoice'?'on':''}">Commercial invoice</button><button data-d="packing" class="${W.doc==='packing'?'on':''}">Packing list</button><button data-d="transport" class="${W.doc==='transport'?'on':''}">${docs.find(d=>d.phase==='Transport'&&!/insurance/i.test(d.name)).name.split(' (')[0]}</button></div>
    <div id="docv"></div></div>
   <div class="sec"><h2>Incoterms 2020 at a glance</h2><p class="sub">The Incoterm decides who arranges and pays each leg, and where risk passes. Your selection is highlighted.</p>
    <div class="card"><div class="tw"><table class="tbl ix"><thead><tr><th>Term</th>${IXCOLS.map(c=>`<th>${c}</th>`).join('')}</tr></thead><tbody>${INCOTERMS.map(x=>`<tr class="${x[0]===W.inco?'mine':''}"><td><b>${x[0]}</b> <span class="dim fs-12">${x[3]?'sea only':''}</span><div class="dim fs-12">${x[1]}</div></td>${x[2].split('').map(c=>`<td class="${c}">${c==='S'?'Seller':'Buyer'}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div></div>
   <div class="callout sec"><b>Check with a licensed customs broker.</b> Document lists, HS codes and rates here are guidance for planning. Rules change and vary by commodity, origin and trade agreement.</div>
  </div></div>`;
  const redo=()=>rerender();
  $('#pf').onchange=e=>{W.from=e.target.value;redo();};$('#pt').onchange=e=>{W.to=e.target.value;redo();};$('#pp').onchange=e=>{W.pid=e.target.value;W.qty=null;redo();};
  $('#pq').onchange=e=>{W.qty=Math.max(1,+e.target.value||1);redo();};$('#pi').onchange=e=>{W.inco=e.target.value;redo();};$('#pm').onchange=e=>{W.mode=e.target.value;redo();};
  const prog=()=>{const n=docs.filter(d=>done[d.name]).length;$('#dn').textContent=n+' of '+docs.length;$('#dm').style.width=(n/docs.length*100)+'%';};prog();
  $$('[data-doc]').forEach(c=>c.onchange=()=>{done[c.dataset.doc]=c.checked;prog();});
  $$('.tabs button',root).forEach(b=>b.onclick=()=>{W.doc=b.dataset.d;rerender();});
  // documents
  const RT=pickRoute(W.from,W.to),mm=W.mode;
  const oN=mm==='air'&&RT.ap?{n:RT.ap.n,code:RT.ap.iata}:mm==='sea'&&RT.sp?{n:RT.sp.n,code:RT.sp.loc}:{n:RT.fc.n,code:A.loc};
  const dN=mm==='air'&&RT.ad?{n:RT.ad.n,code:RT.ad.iata}:mm==='sea'&&RT.sd?{n:RT.sd.n,code:RT.sd.loc}:{n:RT.tc.n,code:B.loc};
  const val=W.qty*p.usd*A.cf,t=W.qty*p.kg/1000,seller=sup,buyer=buy,inv='INV-2611-'+(100+hashStr(key)%900);
  const unit=p.usd*A.cf;const gross=t*1.04+(pk.pallets||0)*25;
  const party=(h,who,co,city)=>`<div class="box"><div class="pm">${h}</div><b>${esc(who)}</b><br>${esc(city)}, ${co.n}</div>`;
  let h='';
  if(W.doc==='invoice'){
    h=`<div class="paper"><div class="stamp">Sample</div><h3>Commercial invoice</h3><div class="pm">No. ${inv} · Date ${dateS(NOW)} · Currency ${state.cur}</div>
     <div class="pg">${party('Seller / exporter',seller.name,A,seller.city)}${party('Buyer / consignee',buyer.name,B,buyer.city)}</div>
     <div class="pg"><div class="box"><div class="pm">Terms of delivery</div>${W.inco} ${inc[3]?esc(oN.n):'named place'}, ${esc(oN.n)} (${oN.code})</div><div class="box"><div class="pm">Payment</div>${esc(buyer.pay)}. Settlement via exchange escrow ref GTX-${inv.slice(-3)}</div>
     <div class="box"><div class="pm">Port of loading → discharge</div>${esc(oN.n)} → ${esc(dN.n)} (${dN.code})</div><div class="box"><div class="pm">Country of origin</div>${A.n}</div></div>
     <table><thead><tr><th>Description</th><th>HS code</th><th class="r">Quantity</th><th class="r">Unit price</th><th class="r">Amount</th></tr></thead><tbody><tr><td>${esc(p.sku)}</td><td class="mono">${p.hs}</td><td class="r">${fmt(W.qty)} ${p.unit}</td><td class="r">${money(unit)}</td><td class="r">${money(val,{d:2})}</td></tr>
      <tr><td colspan="4" class="r"><b>Total ${W.inco}</b></td><td class="r"><b>${money(val,{d:2})}</b></td></tr></tbody></table>
     <p class="mt-4 fs-12">We certify that this invoice shows the actual price of the goods described, that no other arrangement exists, and that the goods are of ${A.n} origin.</p>
     <div class="pg mt-6"><div class="box" style="height:54px"><div class="pm">Authorised signature</div></div><div class="box" style="height:54px"><div class="pm">Name, title, date</div></div></div></div>`;
  }else if(W.doc==='packing'){
    const pal=pk.pallets||1,per=Math.ceil(W.qty/pal);
    h=`<div class="paper"><div class="stamp">Sample</div><h3>Packing list</h3><div class="pm">Ref ${inv} · Date ${dateS(NOW)}</div>
     <div class="pg">${party('Shipper',seller.name,A,seller.city)}${party('Consignee',buyer.name,B,buyer.city)}</div>
     <table><thead><tr><th>Packages</th><th>Contents</th><th class="r">Qty per package</th><th class="r">Net kg</th><th class="r">Gross kg</th><th>Dimensions cm</th></tr></thead><tbody>
      <tr><td>1–${pal} ${pk.pallets?'pallets':'lot'}</td><td>${esc(p.sku)}</td><td class="r">${fmt(per)} ${p.unit}</td><td class="r">${fmt(t*1000)}</td><td class="r">${fmt(gross*1000>0?t*1040+(pk.pallets||0)*25:0)}</td><td class="mono">120 × 100 × 140</td></tr>
      <tr><td colspan="3" class="r"><b>Totals</b></td><td class="r"><b>${fmt(t*1000)}</b></td><td class="r"><b>${fmt(t*1040+(pk.pallets||0)*25)}</b></td><td>${fmt(pk.cbm,1)} m³</td></tr></tbody></table>
     <div class="pg mt-4"><div class="box"><div class="pm">Shipping marks</div><span class="mono">GTX / ${esc(buyer.name.split(' ')[0].toUpperCase())}<br>${esc(dN.n.toUpperCase())}<br>PLT 1–${pal}<br>MADE IN ${A.n.toUpperCase()}</span></div><div class="box"><div class="pm">Equipment</div>${esc(pk.eq)}<br><span class="pm">Seal no. to be recorded at loading</span></div></div></div>`;
  }else{
    const sea=W.mode==='sea',air=W.mode==='air';
    const title=air?'Air waybill':sea?'Bill of lading':W.mode==='rail'?'Rail consignment note':'CMR consignment note';
    h=`<div class="paper"><div class="stamp">Sample</div><h3>${title}</h3><div class="pm">No. ${air?'176-':'GTXU'}${String(hashStr(key)).slice(0,8)} · ${sea?'Number of originals: 3':'Non-negotiable copy'}</div>
     <div class="pg">${party('Shipper',seller.name,A,seller.city)}${party('Consignee',buyer.name,B,buyer.city)}${party('Notify party',buyer.name+' (import desk)',B,buyer.city)}
      <div class="box"><div class="pm">${air?'Airports':sea?'Vessel and voyage':'Route'}</div>${air?`${esc(oN.code)} → ${esc(dN.code)}`:sea?'To be advised at booking':`${esc(oN.n)} → ${esc(dN.n)}`}</div>
      <div class="box"><div class="pm">${air?'Airport of departure':'Port of loading'}</div>${esc(oN.n)} (${oN.code})</div><div class="box"><div class="pm">${air?'Airport of destination':'Port of discharge'}</div>${esc(dN.n)} (${dN.code})</div></div>
     <table><thead><tr><th>Marks and numbers</th><th>Description of goods</th><th class="r">Pieces</th><th class="r">Gross kg</th>${air?'<th class="r">Chargeable kg</th>':'<th class="r">Volume m³</th>'}</tr></thead><tbody><tr><td class="mono">GTX / ${esc(buyer.name.split(' ')[0].toUpperCase())}<br>PLT 1–${pk.pallets||1}</td><td>${esc(p.sku)}<br><span class="pm">HS ${p.hs} · ${esc(pk.eq)}</span></td><td class="r">${pk.pallets||1} pkg</td><td class="r">${fmt(t*1040+(pk.pallets||0)*25)}</td>${air?`<td class="r">${fmt(Math.max(t*1000,pk.cbm*167))}</td>`:`<td class="r">${fmt(pk.cbm,1)}</td>`}</tr></tbody></table>
     <div class="pg mt-4"><div class="box"><div class="pm">Freight</div>${inc[2][2]==='S'?'Freight prepaid':'Freight collect'} (under ${W.inco})</div><div class="box"><div class="pm">Declared value for carriage</div>${money(val,{d:0})}</div></div>
     <p class="fs-12 mt-3 pm">Shipped in apparent good order and condition unless noted. Sample document for demonstration only.</p></div>`;
  }
  $('#docv').innerHTML=h;
};

/* ---- src/finance.js ---- */
/* ============ BANKS, ESCROW AND TRUST ============ */
const STAGE_ACTOR=[null,'buyer','seller','seller','buyer','buyer','buyer'];
const STAGES=[['Contract signed','Order, price and terms locked by both sides.',0],['Funds in escrow','Buyer pays into a segregated account at the settlement bank.',0],['Inspection passed','Independent inspector confirms quality and quantity.',0],['Shipped','Bill of lading issued. 70% of funds released to the supplier.',.7],['Delivered and cleared','Cargo clears customs and reaches the buyer.',.7],['Buyer acceptance','Buyer confirms within 5 days, or raises a dispute.',.7],['Final release','Remaining 30% released. Deal closed and both sides asked for feedback.',1]];
function riskGrade(trust){return trust>=90?['A','good']:trust>=80?['B','good']:trust>=68?['C','warn']:['D','bad'];}
function advise(v,trust,rel,corr){
  let pts=0;pts+=v>250000?2:v>50000?1:0;pts+=trust<60?3:trust<75?1.5:0;pts+=rel==='new'?1.5:0;pts+=corr==='high'?2:corr==='normal'?.5:0;
  const R=pts<=1.5?{k:'Open account with credit insurance',inst:'Escrow',fee:[.2,.5],days:'0 days setup',buyer:55,seller:70,why:'Low value or a proven partner on a calm lane. Insurance covers non-payment.'}:
   pts<=3?{k:'Escrow with milestone release',inst:'Escrow',fee:[.6,1.0],days:'1–2 days setup',buyer:85,seller:85,why:'Both sides are protected: funds are locked before shipping and released against documents.'}:
   pts<=5?{k:'Confirmed documentary letter of credit',inst:'Letter of credit',fee:[.8,1.5],days:'3–7 days setup',buyer:80,seller:92,why:'A second bank guarantees payment on presentation of compliant documents.'}:
   {k:'Confirmed LC, pre-shipment inspection and credit insurance',inst:'Letter of credit',fee:[1.4,2.4],days:'5–10 days setup',buyer:92,seller:95,why:'High exposure. Layer every control and expect a manual compliance review.'};
  R.pts=pts;return R;}

VIEWS.finance=function(root){
  const tab=state.tab.fin||'banks';
  root.innerHTML=`<div class="page"><div class="wrap">
   <div class="ph"><h1>Money moves only when the evidence does</h1><p>Trusted global banks, escrow with milestone release, advice on the right payment instrument, and quarterly feedback from both sides of every relationship.</p></div>
   <div class="grid g4 mb-6">${[['Segregated escrow','Client funds sit in ring-fenced accounts at licensed banks, never on our balance sheet.'],['Dual-control release','Funds release only on matching documents plus a second approver.'],['Screening on every party','KYC, sanctions and AML checks before a bid, and again before payment.'],['72-hour bank-detail lock','A changed account number freezes payment until verified by call-back.']].map(x=>`<div class="kpi"><b class="fs-16 font-d">${x[0]}</b><span class="font-b fs-13">${x[1]}</span></div>`).join('')}</div>
   <div class="tabs">${[['banks','Bank trust'],['escrow','Escrow in action'],['advisor','Payment advisor'],['review','Quarterly reviews']].map(t=>`<button data-t="${t[0]}" class="${tab===t[0]?'on':''}">${t[1]}</button>`).join('')}</div>
   <div id="fb"></div></div></div>`;
  $$('.tabs button',root).forEach(b=>b.onclick=()=>{state.tab.fin=b.dataset.t;rerender();});
  const fb=$('#fb');
  if(tab==='banks'){
    const sel=BKM[state.bank.sel];
    fb.innerHTML=`<div class="grid g12"><div class="card"><h3>Settlement banks</h3><div class="sub">Banks are ranked by trust score only. Click a score to see where it comes from.</div><div class="tw"><table class="tbl"><thead><tr><th>Bank</th><th class="r">Trust</th></tr></thead><tbody>${BANKS.slice().sort((a,b)=>b.trust-a.trust).map(b=>`<tr class="click ${b.id===sel.id?'mine':''}" data-b="${b.id}"><td><b>${esc(b.name)}</b><div class="dim fs-12">${CO[b.c].n} · est. ${b.founded}</div></td><td class="r">${trustChip(b.trust,'bank:'+b.id)}</td></tr>`).join('')}</tbody></table></div></div>
     <div class="card"><div class="row between"><div><div class="cap">${CO[sel.c].n} · est. ${sel.founded}</div><h2 class="fs-28" style="margin:2px 0">${esc(sel.name)}</h2></div><div class="tr">${trustChip(sel.trust,'bank:'+sel.id)}</div></div>
      <div class="grid g3 mt-4 mb-4"><div class="kpi"><b>${sel.cet1}%</b><span>${term('cet1','CET1 capital')}</span></div><div class="kpi"><b>${sel.lcDays} d</b><span>Median ${term('lc','LC')} issue</span></div><div class="kpi"><b>${sel.fee}%</b><span>${term('lc','LC')} issuance fee</span></div></div>
      <h3 class="fs-15 mb-3">Why the trust score is ${sel.trust}</h3>${trustBreakdownHtml(sel.trustInfo)}
      <div class="row mt-4">${sel.inst.map(i=>`<span class="chip sea">${i}</span>`).join('')}</div><div class="row mt-2">${sel.corr.map(c=>`<span class="chip">${c}</span>`).join('')}</div></div></div>
     <div class="callout sec"><b>How bank trust is built.</b> Founding year, agency grade and CET1 capital ratio are published figures (see Data sources). Settlement, dispute, fee and speed measures start as estimates, are tagged "Estimate" in each breakdown, and are replaced by members' quarterly reviews as they come in.</div>`;
    $$('[data-b]',fb).forEach(r=>r.onclick=()=>{state.bank.sel=r.dataset.b;rerender();});
  }
  if(tab==='escrow'&&!ME.company){
    const D=state.deal,p=PM.grain,qty=40,val=qty*p.usd*CO.IN.cf,st=D.stage;
    const rel=D.dispute?STAGES[Math.min(st,6)][2]*(st>=3?1:0):STAGES[st][2];const relAmt=val*(D.dispute?Math.min(.7,STAGES[st][2]):STAGES[st][2]);
    const locked=st>=1?val-relAmt:0;
    const log=D.log||(D.log=[['09:02','Contract GTX-2611-0482 signed by Aarav Exports (IN) and Cotonou Grain Importers (BJ)'],['09:40','Buyer funds ' + 'locked into escrow at Emirates NBD']]);
    fb.innerHTML=`<div class="grid g31"><div class="card"><div class="row between"><div><div class="cap"><span class="chip">Worked example</span> Deal GTX-2611-0482</div><h2 class="fs-24" style="margin:2px 0">${qty} t basmati rice · India → Benin</h2><div class="mute fs-13">Supplier Aarav Exports · Buyer Cotonou Grain Importers · Settled via Emirates NBD</div></div><div class="tr"><div class="mono dim fs-12">DEAL VALUE</div><b class="num font-d fs-28">${money(val)}</b></div></div>
      <div class="steps mt-6 mb-3">${STAGES.map((s,i)=>`<div class="step ${D.dispute&&i===st?'bad':i<st?'done':i===st?'cur':''}"><div class="bubble">${i<st?icon('check'):i+1}</div><h5>${s[0]}</h5><p>${s[1]}</p></div>`).join('')}</div>
      <hr class="hr"><div class="row between"><b>Where the money is</b><span class="mono dim fs-12">${D.dispute?'Remaining funds frozen by dispute':st===0?'No funds committed yet':st===6?'Deal complete':'Held in escrow'}</span></div>
      <div class="money-bar"><div style="width:${val?relAmt/val*100:0}%;background:var(--good)" title="Released"></div><div style="width:${val?locked/val*100:0}%;background:var(--brass)" title="Locked"></div></div>
      <div class="legend"><span><i style="background:var(--good)"></i>Released to supplier ${money(relAmt)}</span><span><i style="background:var(--brass)"></i>Locked in escrow ${money(locked)}</span><span><i style="background:var(--line-strong)"></i>Not yet funded ${money(st===0?val:0)}</span></div>
      <div class="row mt-4"><button class="btn primary" id="adv" ${st>=6||D.dispute?'disabled':''}>${st>=6?'Deal complete':'Confirm: '+STAGES[Math.min(st+1,6)][0]}</button><button class="btn" id="dsp" ${st<3||st>=6?'disabled':''}>${D.dispute?'Resolve dispute':'Raise a dispute'}</button><button class="btn ghost" id="rst">Start over</button></div>
      <div class="callout mt-4"><b>Worked example.</b> Step through a deal to see how milestones work; nothing here is saved. Learn what each step means in the ${term('escrow','escrow')} entry. <a href="#login">Sign in</a> to run real deals: each step is confirmed by the right side and recorded in an append-only log.</div>
      ${D.dispute?`<div class="callout bad mt-4"><b>Dispute open.</b> Remaining funds are frozen. Both sides upload evidence, then mediation runs up to 10 working days, then independent arbitration if unresolved.</div>`:''}</div>
     <div class="card"><h3>Audit trail</h3><div class="sub">Append-only. Every action is signed by the person and role.</div><div class="feed" style="max-height:340px">${log.slice().reverse().map(l=>`<div class="it"><time>${l[0]}</time><div>${esc(l[1])}</div></div>`).join('')}</div></div></div>`;
    const tm=()=>{const d=new Date();return d.toTimeString().slice(0,5);};
    $('#adv').onclick=()=>{D.stage=Math.min(6,D.stage+1);log.push([tm(),['','Buyer funds locked into escrow at Emirates NBD','Inspector report matched the contract: pass','Bill of lading presented. 70% released to supplier','Customs cleared at Jebel Ali. Cargo delivered','Buyer accepted the goods','Remaining 30% released. Feedback requested from both sides'][D.stage]]);rerender();};
    $('#dsp').onclick=()=>{D.dispute=!D.dispute;log.push([tm(),D.dispute?'Buyer raised a dispute. Remaining funds frozen':'Dispute resolved by mediation. Funds unfrozen']);rerender();};
    $('#rst').onclick=()=>{state.deal={stage:2,dispute:false};rerender();};
  }
  if(tab==='escrow'&&ME.company){
    const C=state.cache;
    if(!C.deals){fb.innerHTML=`${skeleton('Loading your deals')}`;api('/deals').then(j=>{C.deals=j.deals;if(fb.isConnected)rerender();}).catch(e=>{fb.innerHTML=`<div class="card"><p class="bad">${esc(e.message)}</p></div>`;});return;}
    const deals=C.deals;
    if(!deals.length){fb.innerHTML=`<div class="card"><h3>No deals yet</h3><p class="mute">A deal is created when an auction is awarded. ${isBuyer()?'Post a request or bid on a supplier lot':'List a lot or bid on a buyer request'} in <a href="#bidding">Bidding</a>.</p></div>`;return;}
    const D=deals.find(d=>d.id===state.dealSel)||deals[0];state.dealSel=D.id;
    const p=PM[D.pid],st=D.stage,val=D.value;
    const relAmt=val*STAGES[st][2],locked=st>=1?val-relAmt:0;
    const next=Math.min(st+1,6),actor=STAGE_ACTOR[next],myTurn=actor===D.myRole&&st<6&&!D.dispute;
    const other=D.myRole==='buyer'?D.seller.name:D.buyer.name;
    const tmf=t=>{const d=new Date(t);return d.toDateString()===new Date().toDateString()?d.toTimeString().slice(0,5):d.toLocaleDateString('en-GB',{day:'2-digit',month:'short'});};
    fb.innerHTML=`${deals.length>1?`<div class="row mb-4">${deals.map(d=>`<button class="chip ${d.id===D.id?'on':''}" data-deal="${d.id}">${d.id}${d.dispute?' · dispute':d.stage>=6?' · closed':''}</button>`).join('')}</div>`:''}
     <div class="grid g31"><div class="card"><div class="row between"><div><div class="cap"><span class="chip">Milestone ledger</span> Deal ${esc(D.id)} · you are the ${D.myRole}</div><h2 class="fs-24" style="margin:2px 0">${fmt(D.qty)} ${p.unit} ${esc(p.name.toLowerCase())} · ${CO[D.from].n} → ${CO[D.to].n}</h2><div class="mute fs-13">Supplier ${esc(D.seller.name)} · Buyer ${esc(D.buyer.name)} · Settled via ${esc(D.bankName)}</div></div><div class="tr"><div class="mono dim fs-12">DEAL VALUE</div><b class="num font-d fs-28">${money(val)}</b></div></div>
      <div class="mt-4">${laneStrip(D.from,D.to,{cls:'sm',mid:`${fmt(D.qty)} ${p.unit}`,note:`${p.name} · ${D.id}`})}</div>
      <div class="steps mt-6 mb-3">${STAGES.map((s,i)=>`<div class="step ${D.dispute&&i===st?'bad':i<st||st>=6?'done':i===st?'cur':''}"><div class="bubble">${i<st||st>=6?icon('check'):i+1}</div><h5>${s[0]}</h5><p>${s[1]}</p></div>`).join('')}</div>
      <hr class="hr"><div class="row between"><b>Where the money is</b><span class="mono dim fs-12">${D.dispute?'Remaining funds frozen by dispute':st===0?'No funds committed yet':st===6?'Deal complete':'Held in escrow'}</span></div>
      <div class="money-bar"><div style="width:${val?relAmt/val*100:0}%;background:var(--good)" title="Released"></div><div style="width:${val?locked/val*100:0}%;background:var(--brass)" title="Locked"></div></div>
      <div class="legend"><span><i style="background:var(--good)"></i>Released to supplier ${money(relAmt)}</span><span><i style="background:var(--brass)"></i>Locked in escrow ${money(locked)}</span><span><i style="background:var(--line-strong)"></i>Not yet funded ${money(st===0?val:0)}</span></div>
      <div class="row mt-4"><button class="btn primary" id="adv" ${myTurn?'':'disabled'}>${st>=6?'Deal complete':'Confirm: '+STAGES[next][0]}</button><button class="btn" id="dsp" ${st<3||st>=6||(D.dispute&&!D.disputeByMe)?'disabled':''}>${D.dispute?(D.disputeByMe?'Withdraw dispute':'Dispute open'):'Raise a dispute'}</button>
       <span class="mute fs-13">${st>=6?'Both sides can now leave quarterly feedback.':D.dispute?'Steps are paused until the dispute is resolved.':myTurn?'Your confirmation is needed.':`Waiting for ${esc(other)} to confirm.`}</span></div>
      ${D.dispute?`<div class="callout bad mt-4"><b>Dispute open.</b> Remaining funds are frozen. Both sides upload evidence, then mediation runs up to 10 working days, then independent arbitration if unresolved.</div>`:''}
      <p class="dim fs-12 mt-4">Simulated escrow ledger: confirmations are recorded, but no money moves and no bank is contacted.</p></div>
     <div class="card"><h3>Audit trail</h3><div class="sub">Append-only. Every action is signed by the person and company.</div><div class="feed" style="max-height:340px">${D.log.slice().reverse().map(l=>`<div class="it"><time>${tmf(l.at)}</time><div>${esc(l.text)}</div></div>`).join('')}</div></div></div>`;
    $$('[data-deal]',fb).forEach(b=>b.onclick=()=>{state.dealSel=b.dataset.deal;rerender();});
    const upd=d=>{const i=C.deals.findIndex(x=>x.id===d.id);C.deals[i]=d;rerender();};
    $('#adv').onclick=e=>act(e.target,async()=>{const j=await post(`/deals/${D.id}/advance`,{fromStage:st});toast(STAGES[j.deal.stage][0]+' confirmed.');upd(j.deal);});
    $('#dsp').onclick=e=>act(e.target,async()=>{if(!D.dispute&&!await confirmSheet({title:'Raise a dispute?',body:'Remaining escrow funds freeze until you withdraw the dispute or mediation resolves it. Both sides then upload evidence.',confirm:'Raise dispute',cancel:'Not now',danger:true}))return;const j=await post(`/deals/${D.id}/dispute`,{open:!D.dispute});upd(j.deal);});
    const pv=setInterval(async()=>{if(document.hidden)return;try{const j=await api('/deals');if(JSON.stringify(j.deals.map(d=>[d.id,d.stage,d.dispute,d.log.length]))!==JSON.stringify(C.deals.map(d=>[d.id,d.stage,d.dispute,d.log.length]))){C.deals=j.deals;rerender();}}catch(e){}},8000);
    onCleanup(()=>clearInterval(pv));
  }
  if(tab==='advisor'){
    const R=state.rec,A=advise(R.value,R.trust,R.rel,R.corr);const gr=riskGrade(R.trust);
    const banks=BANKS.filter(b=>b.inst.includes(A.inst)).sort((a,b)=>b.trust-a.trust).slice(0,3);
    fb.innerHTML=`<div class="grid g2"><div class="card"><div class="row between"><h3>Describe the deal</h3></div><div class="sub">The advisor weighs exposure, counterparty trust, relationship history and lane risk.</div>
      <div class="stack"><label class="f">Deal value (USD)<input id="av" type="number" min="1000" step="1000" value="${R.value}"></label>
       <label class="f"><span class="row between"><span>Counterparty trust score</span><span class="brass">${R.trust} · grade ${gr[0]}</span></span><input id="at" type="range" min="30" max="99" value="${R.trust}"></label>
       <div class="grid g2 gap-3"><label class="f">Relationship<select id="ar"><option value="new" ${R.rel==='new'?'selected':''}>First deal</option><option value="repeat" ${R.rel==='repeat'?'selected':''}>Repeat partner</option></select></label>
       <label class="f">Lane risk<select id="ac"><option value="low" ${R.corr==='low'?'selected':''}>Low</option><option value="normal" ${R.corr==='normal'?'selected':''}>Normal</option><option value="high" ${R.corr==='high'?'selected':''}>High</option></select></label></div>
       ${(()=>{const L=state.lane,g=laneGrade(L.from,L.to);return g?`<div class="callout">Your lane, ${esc(CO[L.from].n)} to ${esc(CO[L.to].n)}, is set by ${gradeChip(laneRiskCountry(L.from,L.to),{name:true})}: lane risk <b>${gradeBand(g)}</b>. ${R.corr===gradeBand(g)?'':'<button class="btn sm" id="acG">Use this</button>'}</div>`:'';})()}</div></div>
     <div class="card" style="border-color:var(--brass)"><div class="cap">Recommended</div><h2 class="fs-24 mt-1 mb-2">${A.k}</h2><p class="mute">${A.why}</p>
      <div class="grid g3 mt-4 mb-4 gap-3"><div class="kpi"><b class="num fs-22">${money(R.value*A.fee[0]/100,{auto:true,d:0})}–${money(R.value*A.fee[1]/100,{auto:true,d:0})}</b><span>Est. fees (${A.fee[0]}–${A.fee[1]}%)</span></div><div class="kpi"><b class="fs-22">${A.days.split(' ')[0]}${A.days.includes('–')?'':''}</b><span>${A.days.replace(/^[\d–]+ /,'')}</span></div><div class="kpi"><b class="num fs-22">${A.pts.toFixed(1)}</b><span>Risk points</span></div></div>
      <div class="stack gap-2"><div><div class="row between fs-13"><span>Buyer protection</span><b>${A.buyer}%</b></div><div class="meter"><i style="width:${A.buyer}%;background:var(--sea)"></i></div></div><div><div class="row between fs-13"><span>Supplier protection</span><b>${A.seller}%</b></div><div class="meter"><i style="width:${A.seller}%;background:var(--brass)"></i></div></div></div>
      <hr class="hr"><div class="mute fs-13 mb-2">Top banks offering this</div>${banks.map(b=>`<div class="row between" style="padding:6px 0;border-bottom:1px solid var(--line)"><span>${esc(b.name)} <span class="dim">· ${CO[b.c].n}</span></span><span class="num">${trustChip(b.trust,'bank:'+b.id)}</span></div>`).join('')}</div></div>`;
    $('#av').onchange=e=>{R.value=Math.max(1000,+e.target.value||1000);rerender();};$('#at').onchange=e=>{R.trust=+e.target.value;rerender();};$('#ar').onchange=e=>{R.rel=e.target.value;rerender();};$('#ac').onchange=e=>{R.corr=e.target.value;rerender();};const ag=$('#acG');if(ag)ag.onclick=()=>{R.corr=gradeBand(laneGrade(state.lane.from,state.lane.to));rerender();};
    $('#at').oninput=e=>{e.target.previousElementSibling.lastElementChild.textContent=e.target.value;};
  }
  if(tab==='review'){
    const dims={buyer:['Payment promptness','Clarity of specification','Communication','Dispute conduct'],supplier:['Quality vs specification','On-time delivery','Documentation accuracy','Communication','Dispute conduct'],bank:['Settlement speed','Fee transparency','Dispute handling','Support']};
    const C=state.cache;
    if(!C.rev){fb.innerHTML=`${skeleton('Loading scorecards')}`;Promise.all([api('/scorecards'),ME.company?api('/reviews/eligible'):Promise.resolve(null)]).then(([sc,el])=>{C.rev={sc:sc.scorecards,el};if(fb.isConnected)rerender();}).catch(e=>{fb.innerHTML=`<div class="card"><p class="bad">${esc(e.message)}</p></div>`;});return;}
    const SC=C.rev.sc,EL=C.rev.el;const Q=state.q;
    const now=new Date(),qi=Math.floor(now.getMonth()/3),qEnd=new Date(now.getFullYear(),qi*3+3,1),days=Math.ceil((qEnd-now)/864e5);
    const agg=role=>SC[role].dims;
    const roles=isBuyer()?['supplier','bank']:isSupplier()?['buyer','bank']:['supplier','buyer','bank'];if(!roles.includes(Q.role))Q.role=roles[0];
    const allT=EL?EL.targets.filter(t=>t.role===Q.role&&!t.done):[];const pids=[...new Set(allT.map(t=>t.pid))];if(!pids.includes(Q.pid))Q.pid=pids[0];const targets=allT.filter(t=>t.pid===Q.pid);const mineN=EL?EL.targets.filter(t=>t.done).length:0;
    fb.innerHTML=`<div class="grid g2"><div class="card"><h3>Review cycle · ${now.getFullYear()}</h3><div class="sub">Both sides give feedback on each other every quarter, one product at a time. It feeds the trust score, credit limits and fees.</div>
      <div class="steps">${['Q1','Q2','Q3','Q4'].map((q,i)=>`<div class="step ${i<qi?'done':i===qi?'cur':''}"><div class="bubble">${q}</div><h5>${i<qi?'Closed':i===qi?'Open now':'Upcoming'}</h5><p>${i<qi?['Jan–Mar','Apr–Jun','Jul–Sep','Oct–Dec'][i]+' scores published':i===qi?days+' days left to submit':['Jan–Mar','Apr–Jun','Jul–Sep','Oct–Dec'][i]}</p></div>`).join('')}</div>
      <hr class="hr"><div class="grid g3 gap-3"><div class="kpi"><b class="num">${fmt(SC.buyer.n+SC.supplier.n+SC.bank.n)}</b><span>Reviews this year</span></div><div class="kpi"><b class="num">91%</b><span>Of deals reviewed</span></div><div class="kpi"><b class="num">${mineN}</b><span>Yours this quarter</span></div></div>
      <p class="mute fs-13 mt-4">Only parties to a settled deal can leave feedback, so trust cannot be bought. Weak feedback triggers a follow-up call and can lower credit limits.</p></div>
     <div class="card"><h3>Submit Q${qi+1} feedback, by product</h3><div class="sub">Feedback is given per product, because the same company can be excellent on one product and weak on another. Score each point from 1 (poor) to 5 (excellent). It is folded into trust and never shown as stars.</div>
      ${!ME.company?`<p class="mute">Only parties to a completed deal can review. <a href="#login">Sign in</a> to give feedback on your counterparties and settlement bank.</p>`:`<div class="stack"><div class="grid g2 gap-3"><label class="f">You are rating<select id="qr">${roles.map(r=>`<option value="${r}" ${Q.role===r?'selected':''}>${{supplier:'A supplier (I am a buyer)',buyer:'A buyer (I am a supplier)',bank:'My settlement bank'}[r]}</option>`).join('')}</select></label>
       <label class="f">Product<select id="qp" ${pids.length?'':'disabled'}>${pids.length?pids.map(x=>`<option value="${x}" ${Q.pid===x?'selected':''}>${esc(PM[x].name)}</option>`).join(''):'<option>No completed deals</option>'}</select></label>
       <label class="f">Counterparty<select id="qt" ${targets.length?'':'disabled'}>${targets.length?targets.map((t,i)=>`<option value="${i}">${esc(t.name)} (${t.c})</option>`).join(''):'<option>No completed deals left to review</option>'}</select></label></div>
       ${dims[Q.role].map((d,i)=>`<label class="f"><span class="row between"><span>${d}</span><span class="brass" id="qv${i}">4</span></span><input type="range" min="1" max="5" step="1" value="4" data-q="${i}"></label>`).join('')}
       <button class="btn primary" id="qs" style="align-self:flex-start" ${targets.length?'':'disabled'}>Submit feedback</button></div>`}</div></div>
     <div class="sec"><h2>Financial review of counterparties</h2><p class="sub">Updated each quarter from payment behaviour, insurance cover and feedback.</p>
      <div class="card"><div class="tw"><table class="tbl"><thead><tr><th>Counterparty</th><th>Grade</th><th class="r">Paid on time</th><th class="r">Avg days to pay</th><th class="r">Exposure limit</th><th>Credit insurance</th></tr></thead><tbody>${SUPPLIERS.slice(0,4).concat(SUPPLIERS.slice(60,62)).map(s=>{const g=riskGrade(s.trust),r=rng('fr'+s.id);return `<tr><td><b>${esc(s.name)}</b><div class="dim fs-12">${CO[s.c].n}</div></td><td><span class="chip ${g[1]}">Grade ${g[0]}</span></td><td class="r num">${Math.round(s.onTime-2+r()*3)}%</td><td class="r num">${Math.round(18+(100-s.trust)*.6+r()*6)}</td><td class="r num">${money(s.trust*5200+r()*20000,{compact:true})}</td><td>${s.trust>=80?'<span class="chip good">Covered</span>':'<span class="chip warn">Partial</span>'}</td></tr>`;}).join('')}</tbody></table></div></div></div>`;
    const qr=$('#qr');if(qr)qr.onchange=e=>{Q.role=e.target.value;Q.pid=null;rerender();};
    const qp=$('#qp');if(qp)qp.onchange=e=>{Q.pid=e.target.value;rerender();};
    $$('[data-q]').forEach(r=>r.oninput=()=>{$('#qv'+r.dataset.q).textContent=r.value;});
    const qs=$('#qs');if(qs)qs.onclick=()=>act(qs,async()=>{const t=targets[+$('#qt').value];
      const j=await post('/reviews',{role:Q.role,productId:t.pid,...(Q.role==='bank'?{targetBankId:t.bankId}:{targetCompanyId:t.companyId}),scores:$$('[data-q]').map(r=>+r.value)});
      C.rev=null;if(Q.role==='bank')loadBanks().catch(()=>{});toast(`Thank you. Your ${j.quarter} feedback on ${PM[t.pid].name.toLowerCase()} is counted in the trust score.`);rerender();});
  }
};

/* ---- src/research.js ---- */
/* ============ MARKET RESEARCH ============
   Public research behind the country desks, payment advice and Gujarat supply:
   - ECGC country risk grades (ECGC_GRADE, built into app.js so payment advice never waits)
   - World Bank indicators, SVUM partner profiles and Gujarat maker counts (research.json, loaded on demand)
   Sources and dates are listed in docs/DATA_RESEARCH.md and in the data sources panel. */
let RESEARCH=null,RESEARCH_P=null;
function loadResearch(){return RESEARCH_P||(RESEARCH_P=fetch('/research.json').then(r=>{if(!r.ok)throw new Error('Research data unavailable');return r.json();}).then(j=>{RESEARCH=j;return j;}).catch(e=>{RESEARCH_P=null;throw e;}));}

const GRADE_ORDER=['A1','A2','B1','B2','C1','C2','D'];
const gradeOf=c=>ECGC_GRADE[c]||null;
const gradeRank=g=>g?GRADE_ORDER.indexOf(g):-1;
const gradeTone=g=>!g?'':g[0]==='A'?'good':g[0]==='B'?'sea':g[0]==='C'?'warn':'bad';
/** Lane risk for payment advice: the riskier of the two countries' ECGC grades. */
function laneGrade(a,b){const ga=gradeOf(a),gb=gradeOf(b);return gradeRank(ga)>=gradeRank(gb)?ga:gb;}
/** The country whose grade sets the lane risk. */
const laneRiskCountry=(a,b)=>gradeRank(gradeOf(a))>=gradeRank(gradeOf(b))?a:b;
const gradeBand=g=>!g?'normal':gradeRank(g)<=1?'low':gradeRank(g)<=3?'normal':'high';
/** A country risk grade that opens its explanation, like the trust chips. */
function gradeChip(c,o={}){const g=gradeOf(c);if(!g)return '';const name=CO[c]?CO[c].n:c;
  return `<button type="button" class="chip riskbtn ${gradeTone(g)}" data-risk="${esc(c)}" aria-label="${esc(name)} country risk ${g}, ${esc(ECGC_SCALE[g]||'')}. Show why.">${o.long?'Country risk ':o.name?esc(name)+' · ':'ECGC '}${g}${o.long?' · '+esc((ECGC_SCALE[g]||'').toLowerCase()):''}<span class="why">why?</span></button>`;}

/* ---------- why panel for a country risk grade ---------- */
const GRADE_ADVICE={
  low:['Low payment risk','Open account terms with credit insurance are usually enough. Escrow is still the safest choice for a first deal.'],
  normal:['Moderate payment risk','Use escrow with milestone release or documentary collection, so goods and money change hands against documents.'],
  high:['Elevated payment risk','Use escrow or a confirmed letter of credit, consider export credit insurance, and expect longer payment checks.']};
function riskContextRows(c){const W=RESEARCH&&RESEARCH.wb&&RESEARCH.wb[c];if(!W)return '';
  const rows=[
    W.gdpPc&&['Income per person',rsUsd(W.gdpPc[0]),W.gdpPc[1],W.gdpPc[0]<1500?'Low income: buyers often have thinner cash buffers':W.gdpPc[0]<6000?'Lower-middle income':'Middle or high income'],
    W.infl&&['Inflation',(+W.infl[0]).toFixed(1)+'%',W.infl[1],Math.abs(W.infl[0])>10?'High: prices and the currency can move quickly':'Contained'],
    W.imp&&W.exp&&['Goods trade balance',rsUsd(W.exp[0]-W.imp[0]),W.imp[1],W.exp[0]>=W.imp[0]?'Exports cover imports, which helps foreign-currency supply':'Imports exceed exports, so hard currency can be scarcer'],
    W.lpi&&['Logistics score',(+W.lpi[0]).toFixed(2)+' of 5',W.lpi[1],W.lpi[0]<2.6?'Weak: expect delays at ports and borders':W.lpi[0]<3.2?'Average':'Strong'],
    W.tariff&&['Average applied tariff',(+W.tariff[0]).toFixed(1)+'%',W.tariff[1],W.tariff[0]>12?'High duties raise the buyer\'s landed cost':'Moderate duties'],
  ].filter(Boolean);
  return `<h3 class="fs-16 mt-5 mb-2">Context from public data</h3><p class="dim fs-12 mb-2">World Bank figures that help explain the picture. They are not ECGC's own inputs.</p>
   <div class="tw"><table class="tbl"><tbody>${rows.map(r=>`<tr><td><b>${r[0]}</b><div class="dim fs-12">${r[2]}</div></td><td class="r num" style="white-space:nowrap">${r[1]}</td><td class="fs-13 mute">${esc(r[3])}</td></tr>`).join('')}</tbody></table></div>`;}
function openRisk(c){
  const g=gradeOf(c);if(!g)return;const name=CO[c]?CO[c].n:(RESEARCH&&RESEARCH.svum&&RESEARCH.svum.countries[c]||{}).n||c;
  const band=gradeBand(g),[advT,advD]=GRADE_ADVICE[band],ri=gradeRank(g);
  const peers=Object.entries(ECGC_GRADE).filter(([k,v])=>v===g&&k!==c&&CO[k]).map(([k])=>CO[k].n).slice(0,8);
  const draw=()=>openModal(`<div class="cap">Country risk · ECGC grade</div><div class="row between" style="margin-right:60px;align-items:flex-end"><h2 class="fs-28 mt-1">${esc(name)}</h2><div class="tr"><div class="num font-d" style="font-size:40px;line-height:1;font-weight:800" data-tone><span class="${gradeTone(g)==='good'?'good':gradeTone(g)==='bad'?'bad':gradeTone(g)==='warn'?'warn':'sea'}">${g}</span></div><span class="chip ${gradeTone(g)}">${esc(ECGC_SCALE[g]||'')}</span></div></div>
   <p class="mute mt-3" style="max-width:64ch">ECGC is India's government-owned export credit insurer. It grades every country by the risk that buyers there will not, or cannot, pay Indian exporters: the economy, politics, and whether money can leave the country. Grades run from A1, the safest, to D, the riskiest.</p>
   <div class="rladder mt-4" role="img" aria-label="${g} is step ${ri+1} of 7 on ECGC's scale">${GRADE_ORDER.map((x,i)=>`<div class="rstep ${i===ri?'on '+gradeTone(x):''}"><b>${x}</b><span>${esc((ECGC_SCALE[x]||'').replace(' risk',''))}</span></div>`).join('')}</div>
   <h3 class="fs-16 mt-5 mb-2">What it means for a deal</h3><div class="callout"><b>${advT}.</b> ${advD}</div>
   <p class="fs-13 mute mt-2">Payment advice on this exchange reads this grade. In a trade, the riskier of the two countries sets the lane risk: <b class="c-text">${band}</b> for ${esc(name)}.</p>
   <div id="riskCtx">${RESEARCH?riskContextRows(c):skeleton('Loading public data',2)}</div>
   ${peers.length?`<h3 class="fs-16 mt-5 mb-2">Also graded ${g}</h3><div class="row">${peers.map(n=>`<span class="chip">${esc(n)}</span>`).join('')}</div>`:''}
   <p class="dim fs-12 mt-5">${ECGC_SRC?esc(ECGC_SRC.source)+', retrieved '+esc(ECGC_SRC.retrieved)+'.':''} ECGC revises its list several times a year; check <a href="https://main.ecgc.in/" target="_blank" rel="noopener">ecgc.in</a> before relying on a grade.</p>
   <div class="row mt-5"><button class="btn" data-close>Close</button></div>`);
  draw();
  if(!RESEARCH)loadResearch().then(()=>{const el=$('#riskCtx');if(el)el.innerHTML=riskContextRows(c);}).catch(()=>{const el=$('#riskCtx');if(el)el.remove();});
}
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-risk]');if(!b)return;e.preventDefault();e.stopPropagation();openRisk(b.dataset.risk);},true);

/** Customs headings can run to a paragraph ("Electrical machinery and equipment and parts thereof; sound recorders..."). Keep the lead phrase. */
function shortSector(name){let t=String(name).split(';')[0].replace(/,?\s*(and\s+)?(parts|articles)(\s+and\s+accessories)?\s+thereof$/i,'').replace(/\s+/g,' ').trim();
  if(t.length>48)t=t.slice(0,46).replace(/[\s,]+\S*$/,'')+'…';return t;}
const rsUsd=v=>(v<0?'−':'')+(Math.abs(v)>=1e12?money(Math.abs(v)/1e12,{d:2})+'T':money(Math.abs(v),{compact:true}));
const rsNum=(v,kind)=>v==null?'':kind==='usd'?rsUsd(v):kind==='pct'?(+v).toFixed(1)+'%':kind==='idx'?(+v).toFixed(v<10?2:1):kind==='teu'?fmt(v/1e6,1)+'M TEU':fmt(v);
/** Gujarat makers listed for a product group (directory counts), or null before the data loads. */
function gujMakers(pid){const g=RESEARCH&&RESEARCH.gujarat&&RESEARCH.gujarat.groups.find(x=>x.pid===pid);return g?g.firms:RESEARCH?0:null;}

/* ---------- market intelligence card (country desks) ---------- */
function intelHtml(c){
  const R=RESEARCH,W=R&&R.wb&&R.wb[c],S=R&&R.svum&&R.svum.countries[c],g=gradeOf(c),co=CO[c];
  if(!g&&!W&&!S)return '';
  const k=(label,p,kind)=>p?`<div class="kpi"><b class="num">${rsNum(p[0],kind)}</b><span>${label} · ${p[1]}</span></div>`:'';
  const kp=W?[k('GDP',W.gdp,'usd'),k('Goods imports',W.imp,'usd'),k('Avg applied tariff',W.tariff,'pct'),k('Logistics score (of 5)',W.lpi,'idx'),k('Shipping connectivity',W.lsci,'idx'),k('Port traffic',W.teu,'teu')].filter(Boolean):[];
  const pids=S?[...new Set(S.sec.flatMap(s=>s[1]))]:[];
  const makers=pids.map(p=>[p,gujMakers(p)]).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]).slice(0,6);
  return `<div class="card sec" id="intel"><div class="row between"><div><div class="cap">Market intelligence</div><h3>${esc(co?co.n:S?S.n:c)}: risk, scale and demand</h3></div>${gradeChip(c,{long:true})}</div>
   ${g?`<p class="mute mt-2">${g[0]==='A'?'Payment risk is low. Open account terms with credit insurance are common.':g[0]==='B'?'Moderate payment risk. Escrow or documentary collection keeps both sides protected.':'Elevated payment risk. Use escrow or a confirmed letter of credit, and consider export credit insurance.'} Payment advice on this exchange uses this grade.</p>`:''}
   ${kp.length?`<div class="grid g3 mt-4">${kp.join('')}</div>`:''}
   ${S?`<h4 class="fs-15 mb-2 mt-5">${c==='IN'?'India\'s main export sectors':'What India sells into '+esc(co?co.n:S.n)}</h4><div class="row">${S.sec.slice(0,14).map((s,i)=>`<span class="chip long ${s[1].length?'sea':''}" title="${esc(s[0])}${s[1].length?' · Exchange product groups: '+esc(s[1].map(p=>PM[p]?PM[p].name:p).join(', ')):''}">${i+1}. ${esc(s[0].length>40&&s[2]?s[2]:shortSector(s[0]))}</span>`).join('')}</div>`:''}
   ${makers.length?`<h4 class="fs-15 mb-2 mt-4">Gujarat makers ready to supply</h4><div class="row">${makers.map(([p,n])=>`<a class="chip brass" href="#supply" data-supply="${p}">${esc(PM[p].name)} · ${fmt(n)}</a>`).join('')}</div>`:''}
   <p class="dim fs-12 mt-4">${[g?'Risk: ECGC country risk classification':'',W?'Indicators: World Bank WDI and LPI (year shown)':'',S?'Sectors: SVUM partner profile':'',makers.length?'Makers: Vibrant Gujarat Industrial Directory listings':''].filter(Boolean).join(' · ')}.</p></div>`;
}
/** Draws the card into a placeholder now if the data is loaded, otherwise after it loads. */
function mountIntel(el,c){if(!el)return;
  const draw=()=>{if(!el.isConnected)return;el.outerHTML=intelHtml(c)||'';$$('[data-supply]').forEach(a=>a.onclick=()=>{state.supply.sel=a.dataset.supply;});};
  RESEARCH?draw():(el.innerHTML=skeleton('Loading market intelligence',2),loadResearch().then(draw).catch(()=>{if(el.isConnected)el.remove();}));}

/* ---------- Gujarat supply view ---------- */
state.supply={sel:null};
VIEWS.supply=function(root){
  if(!RESEARCH){root.innerHTML=`<div class="page"><div class="wrap">${skeleton('Loading Gujarat supply')}</div></div>`;
    loadResearch().then(()=>{if(root.isConnected)rerender();}).catch(e=>{root.innerHTML=`<div class="page"><div class="wrap"><div class="callout bad">${esc(e.message)}</div></div></div>`;});return;}
  const G=RESEARCH.gujarat,V=RESEARCH.svum;
  if(!G){root.innerHTML=`<div class="page"><div class="wrap"><div class="callout">Supply data has not been loaded yet.</div></div></div>`;return;}
  const groups=G.groups,mx=groups[0].firms,sel=groups.find(g=>g.pid===state.supply.sel)||groups.find(g=>g.inGte)||groups[0];state.supply.sel=sel.pid;
  const name=g=>g.inGte?PM[g.pid].name:g.name.replace(/^\w/,x=>x.toUpperCase());
  const dem=V&&V.demand.find(d=>d.pid===sel.pid);
  const wants=dem?dem.list.map(c=>({c,n:(V.countries[c]||{}).n||c,g:gradeOf(c)})).sort((a,b)=>gradeRank(a.g)-gradeRank(b.g)||a.n.localeCompare(b.n)):[];
  const T=s=>s.toLowerCase().replace(/(^|[\s-])\w/g,x=>x.toUpperCase());
  root.innerHTML=`<div class="page"><div class="wrap">
   <div class="ph"><div class="cap">Explore · supply</div><h1>Gujarat's manufacturing base</h1><p>Where Gujarat's makers are, by product group and city, and which markets already buy those goods from India. Use it to size supply before you source, and to decide where to look first.</p></div>
   <div class="grid g4"><div class="kpi"><b class="num">${fmt(G.dir.uniqueMakersCounted)}</b><span>Manufacturers and exporters</span></div><div class="kpi"><b class="num">${groups.filter(g=>g.inGte).length}</b><span>Exchange product groups covered</span></div><div class="kpi"><b class="num">${V?Object.keys(V.countries).length:0}</b><span>Partner markets profiled</span></div><div class="kpi"><b class="num">${V&&V.org?esc(V.org.foreignBuyers||''):''}</b><span>Foreign buyers hosted by SVUM</span></div></div>
   <div class="grid g12 sec"><div class="card"><h3>Makers by product group</h3><div class="sub">Listed manufacturers and exporters. A firm in several categories of one group counts once. Outlined groups are clusters the exchange does not trade yet.</div>
     <div class="bars sb">${groups.map(g=>`<button class="bar ${g.pid===sel.pid?'on':''} ${g.inGte?'':'ext'}" data-sg="${g.pid}"><span>${esc(name(g))}</span><span class="t"><i style="width:${g.firms/mx*100}%"></i></span><span class="v">${fmt(g.firms)}</span></button>`).join('')}</div></div>
    <div class="stack"><div class="card"><div class="row between"><div><div class="cap">${sel.inGte?'Product group':'Cluster outside the exchange range'}</div><h2 class="fs-28" style="margin:2px 0">${esc(name(sel))}</h2></div><span class="chip brass">${fmt(sel.firms)} makers</span></div>
      <div class="mono dim fs-12 ls-wide upper mt-4 mb-2">Where they are</div>
      <div class="tw"><table class="tbl"><tbody>${sel.topCities.filter(c=>c.city!=='Unknown').map(c=>`<tr><td><b>${esc(c.city)}</b></td><td style="width:45%"><div class="meter"><i style="width:${c.share}%;background:var(--brass)"></i></div></td><td class="r num">${c.firms} <span class="dim">· ${c.share}%</span></td></tr>`).join('')}</tbody></table></div>
      <div class="mono dim fs-12 ls-wide upper mt-4 mb-2">Largest categories</div>
      <div class="row">${sel.categories.slice(0,6).map(c=>`<span class="chip">${esc(T(c.category))} · ${c.firms}</span>`).join('')}</div>
      ${sel.inGte?`<div class="row mt-5"><button class="btn primary" id="sOpp">Find markets for ${esc(PM[sel.pid].name.toLowerCase())}</button><button class="btn" id="sMk">See listed suppliers</button></div>`:''}
      <p class="dim fs-12 mt-3">Cities follow postal addresses, so Morbi firms often appear under Rajkot district.</p></div>
     ${wants.length?`<div class="card"><h3>Markets that buy this from India</h3><div class="sub">${wants.length} of ${Object.keys(V.countries).length} SVUM partner markets list it among India's key sectors. Sorted by country risk, lowest first.</div>
      <div class="row">${wants.map(w=>w.g&&CO[w.c]?gradeChip(w.c,{name:true}):w.g?`<button type="button" class="chip riskbtn ${gradeTone(w.g)}" data-risk="${w.c}">${esc(w.n)} · ${w.g}<span class="why">why?</span></button>`:`<span class="chip">${esc(w.n)}</span>`).join('')}</div></div>`:''}</div></div>
   ${V?`<div class="grid g2 sec"><div class="card"><h3>Saurashtra industrial clusters</h3><div class="sub">As identified by Saurashtra Vepar Udyog Mahamandal (SVUM).</div>
     <div class="tw"><table class="tbl"><tbody>${(V.org.clusters||[]).filter(c=>!/^(total|technology)$/i.test(c.place)).map(c=>`<tr><td><b>${esc(c.place)}</b></td><td>${esc(c.sector)}</td></tr>`).join('')}</tbody></table></div></div>
    <div class="card"><h3>Buyer requirements at SVUM</h3><div class="sub">Open requirements posted on the SVUM export inquiry desk.</div>
     <div class="tw"><table class="tbl"><tbody>${V.leads.map(l=>`<tr><td><b>${esc(l.product)}</b><div class="dim fs-12">${esc(l.note)}</div></td></tr>`).join('')}</tbody></table></div>
     <a class="fs-13 mt-3" style="display:inline-block" href="https://svumshow.com/ExportInquiry/" target="_blank" rel="noopener">Respond on svumshow.com</a></div></div>`:''}
   <p class="dim fs-12 sec">Sources: Vibrant Gujarat Industrial Directory category listings (counts only) and SVUM International Trade Show, retrieved ${esc(RESEARCH.retrieved.gujarat||'')}. See Data sources in the footer.</p>
  </div></div>`;
  $$('[data-sg]').forEach(b=>b.onclick=()=>{state.supply.sel=b.dataset.sg;rerender();});
  const o=$('#sOpp');if(o)o.onclick=()=>{state.opp={...state.opp,sup:'IN',imp:'any'};location.hash='opportunities';};
  const m=$('#sMk');if(m)m.onclick=()=>{state.mpProduct=sel.pid;state.mpCountry='IN';state.mpShown=24;state.tab.mp='sup';location.hash='marketplace';};
};

/* ---- src/trade.js ---- */
/* ============ TRADE PIPELINE ============
   One trade, planned step by step: what and how much, who with, logistics, finance, certifications and
   documents, then launch. Steps adapt to the side of the trade (a buyer imports, a supplier exports).
   The plan is saved on the server after every choice. Launching reuses the exchange's own actions:
   a quote request, a sealed tender or lot, or a sealed bid. */
state.trade={sel:null};

const TP_STEPS={
  BUY:[['need','Your need','Product, quantity and where it goes'],['party','Supplier','A listed supplier or a sealed tender'],['logistics','Logistics','Mode, ports and the route to your door'],['finance','Finance','How you pay and through which bank'],['compliance','Certificates & documents','What the supplier must prove, what you must file'],['launch','Review & launch','Check everything, then send it']],
  SELL:[['need','Your offer','Product, quantity and where it ships from'],['party','Buyer','A buyer, an open tender or a sealed lot'],['logistics','Logistics','Mode, ports and the route to the buyer'],['finance','Finance','How you get paid and through which bank'],['compliance','Certificates & documents','What you must prove and file'],['launch','Review & launch','Check everything, then send it']]};
const TP_INST={
  open:{n:'Open account with credit insurance',s:'Open account, insured',fee:[.2,.5],bank:'Export credit insurance',d:'Goods ship first and the buyer pays on terms. Insurance covers non-payment.'},
  escrow:{n:'Escrow with milestone release',s:'Escrow, milestone release',fee:[.6,1.0],bank:'Escrow',d:'Buyer funds are locked before shipping and released as each milestone is confirmed.'},
  lc:{n:'Confirmed letter of credit',s:'Confirmed LC at sight',fee:[.8,1.5],bank:'Letter of credit',d:'A second bank guarantees payment when compliant documents are presented.'},
  lcplus:{n:'Confirmed LC, inspection and insurance',s:'Confirmed LC, inspection, insured',fee:[1.4,2.4],bank:'Letter of credit',d:'Every control layered together for high exposure or a risky corridor.'}};
const tpInstOf=adv=>adv.k.startsWith('Open')?'open':adv.k.startsWith('Escrow')?'escrow':adv.k.startsWith('Confirmed documentary')?'lc':'lcplus';
const tpQty=(n,p)=>fmt(n)+' '+p.unit+(n===1?'':'s');

async function tpLoad(){state.trade.list=(await api('/trades')).trades;return state.trade.list;}
const tpFind=id=>(state.trade.list||[]).find(t=>t.id===id);
async function tpSave(T,body){const j=await patch('/trades/'+T.id,body);const L=state.trade.list;const i=L.findIndex(t=>t.id===T.id);if(i>=0)L[i]=j.trade;return j.trade;}

/** Everything a plan implies, computed from its saved choices and the live market data. */
function tpCtx(T){
  const p=PM[T.pid],buy=T.side==='BUY',ch=T.choices||{},src=ch.source||null;
  let cp=null,cpKind=null,unit=p.usd,lead=p.lead;
  if(src){
    if(src.type==='listing'){cp=SM[src.ref]||null;cpKind='supplier';if(cp){unit=cp.price;lead=cp.lead;}}
    else if(src.type==='demand'){cp=BUYERS.find(b=>b.id===src.ref)||null;cpKind='buyer';if(cp)unit=cp.target;}
    else if(src.type==='rfqbid'){cp=RFQS.find(a=>a.id===src.ref)||null;cpKind='tender';if(cp)unit=src.priceUsd||cp.ref;lead=src.leadDays||p.lead;}
    else unit=src.priceUsd||p.usd;
  }
  const from=T.origin,to=T.destination;
  const lg=ch.logistics||null;
  let q=null,m=null;
  if(from&&to&&from!==to){
    const inco=(lg&&lg.inco)||(cp&&cp.incoterm)||'FOB';
    const rt=lg?{fc:lg.fc,tc:lg.tc,sp:lg.sp,sd:lg.sd,ap:lg.ap,ad:lg.ad}:{};
    const saved=state.route;state.route={};
    try{q=quote(from,to,T.pid,T.qty,inco,0,rt);}finally{state.route=saved;}
    const ok=Object.values(q.modes).filter(x=>x.ok).sort((a,b)=>frtOf(a)-frtOf(b));
    m=(lg&&q.modes[lg.mode]&&q.modes[lg.mode].ok)?q.modes[lg.mode]:ok[0]||null;
    q.inco=inco;
  }
  const goods=unit*T.qty;
  const cpTrust=cp?(cp.trust||(cp.who&&cp.who.trust)||65):65;
  // Lane risk comes from ECGC's country grades: the riskier of the two ends decides.
  const grade=from&&to?laneGrade(from,to):null;
  const adv=advise(goods,cpTrust,'new',gradeBand(grade));
  const fin=ch.finance||null,inst=TP_INST[(fin&&fin.instrument)||tpInstOf(adv)];
  const finFee=goods*(inst.fee[0]+inst.fee[1])/200;
  const frt=m?frtOf(m):0,duty=m?m.duty+m.vat:0;
  return {p,buy,ch,src,cp,cpKind,unit,lead,from,to,lg,q,m,goods,cpTrust,grade,adv,fin,inst,finFee,frt,duty,landed:goods+frt+duty+finFee};
}

/** Which steps can be opened: each needs the ones before it to have what it depends on. */
function tpReady(T,X){
  const party=!!X.src&&(X.src.type==='tender'||X.src.type==='lot'||!!X.cp);
  return {need:true,party:true,logistics:party,finance:party&&!!X.m,compliance:party&&!!X.m,launch:party&&!!X.m&&!!X.fin};
}

/* ---------- hub: start a trade, list trades in progress ---------- */
function tpHub(root){
  const L=state.trade.list,buy=isBuyer(),co=ME.company;
  const steps=TP_STEPS[buy?'BUY':'SELL'];
  const card=T=>{const p=PM[T.pid],S=TP_STEPS[T.side],done=T.status==='LAUNCHED';const pct=done?100:Math.round(T.step/(S.length-1)*100);
    const lane=`${T.origin?CO[T.origin].n:'Any origin'} → ${T.destination?CO[T.destination].n:'Any market'}`;
    return `<div class="mc tp-card" data-open="${T.id}" role="button" tabindex="0">
      <div class="row between"><span class="mono dim fs-12">${T.id}</span><span class="chip ${done?'good':'brass'}">${done?'Launched':'Step '+(T.step+1)+' of '+S.length}</span></div>
      <h4>${tpQty(T.qty,p)} · ${esc(p.name)}</h4><div class="mute fs-13">${esc(lane)}</div>
      <div class="tp-bar"><i style="width:${pct}%"></i></div>
      <div class="dim fs-12">${done?tpLaunchedLine(T):'Next: '+S[T.step][1]} · updated ${dateS(new Date(T.updated))}</div></div>`;};
  const other=buy?'Buy from':'Sell to';
  root.innerHTML=`<div class="page"><div class="wrap">
   <div class="ph"><div class="cap">Trade pipeline · ${buy?'Buying':'Selling'} as ${esc(co.name)}</div><h1>${buy?'Plan a purchase, end to end':'Plan a sale, end to end'}</h1>
    <p>Say what you ${buy?'need':'are selling'} and how much. The pipeline then walks you through each decision in order, and saves as you go.</p></div>
   <div class="grid g31">
    <form class="card" id="tpNew" novalidate><h3>Start a trade</h3><div class="sub">You ${buy?'import into':'export from'} ${CO[co.country].n}. Pick the other side later if you are not sure yet.</div>
     <div class="grid g3 gap-3"><label class="f">Product<select id="tnP">${pOpts(buy?'grain':'textile')}</select></label>
      <label class="f">Quantity<input id="tnQ" type="number" min="1" inputmode="numeric"></label>
      <label class="f">${other}<select id="tnC"><option value="">${buy?'Any country (compare all)':'Any market (find a buyer)'}</option>${cOpts('',false).replace(`value="${co.country}" `,`value="${co.country}" disabled `)}</select></label></div>
     <div class="row between mt-4"><span class="dim fs-12" id="tnH"></span><button class="btn primary" type="submit">Start the pipeline</button></div>
     <div class="formerr" id="tnE" role="alert"></div></form>
    <div class="card flat"><div class="mono dim fs-12 ls-wide upper mb-3">The six steps</div><ol class="tp-mini">${steps.map(s=>`<li><b>${s[1]}</b><span>${s[2]}</span></li>`).join('')}</ol></div>
   </div>
   <div class="sec"><div class="row between"><h2>Your trades</h2><span class="dim fs-13">${L.length?L.length+' in total':''}</span></div>
    ${L.length?`<div class="grid g3 mt-4">${L.map(card).join('')}</div>`:`<div class="callout mt-4">No trades yet. Start one above: it takes about two minutes to plan.</div>`}</div>
  </div></div>`;
  const hint=()=>{const p=PM[$('#tnP').value];if(!$('#tnQ').value)$('#tnQ').value=p.moq*(buy?4:6);$('#tnH').textContent=`Typical minimum order ${tpQty(p.moq,p)} · reference ${money(p.usd)} per ${p.unit}`;};
  $('#tnP').onchange=()=>{$('#tnQ').value='';hint();};hint();
  $('#tpNew').onsubmit=e=>{e.preventDefault();const q=parseInt($('#tnQ').value),c=$('#tnC').value;$('#tnE').textContent='';
    if(!(q>0)){$('#tnE').textContent='Enter a quantity above zero.';return;}
    act(e.target.querySelector('[type=submit]'),async()=>{try{const j=await post('/trades',{productId:$('#tnP').value,quantity:q,...(c?(buy?{origin:c}:{destination:c}):{})});
      state.trade.list.unshift(j.trade);state.trade.sel=j.trade.id;state.trade.step=0;rerender();scrollTo(0,0);}catch(err){$('#tnE').textContent=err.message;}});};
  $$('[data-open]',root).forEach(c=>{const go=()=>{state.trade.sel=c.dataset.open;state.trade.step=null;rerender();scrollTo(0,0);};c.onclick=go;c.onkeydown=e=>{if(e.key==='Enter')go();};});
}
function tpLaunchedLine(T){const l=T.launched;if(!l)return '';
  if(l.deal)return `Deal ${l.deal.id} at stage ${l.deal.stage+1} of 7`;
  if(l.kind==='INQUIRY')return 'Request sent';
  return `${esc(l.ref)} · ${(l.auctionStatus||'').toLowerCase()}`;}

/* ---------- step bodies ---------- */
function tpNeed(T,X){
  const p=X.p,buy=X.buy,own=buy?T.destination:T.origin,otherKey=buy?'origin':'destination',other=T[otherKey];
  const cities=netCities(own),lg=X.lg||{},cityKey=buy?'tc':'fc',city=lg[cityKey]||cities[0].n;
  const below=T.qty<p.moq;
  return `<div class="card"><h3>${buy?'What do you need?':'What are you selling?'}</h3><div class="sub">Changing the product clears the supplier, buyer and certificate choices made for the old one.</div>
   <div class="grid g2 gap-3"><label class="f">Product<select id="tsP" ${T.status==='LAUNCHED'?'disabled':''}>${pOpts(T.pid)}</select></label>
    <label class="f">Quantity (${p.unit}s)<input id="tsQ" type="number" min="1" value="${T.qty}" ${T.status==='LAUNCHED'?'disabled':''}></label>
    <label class="f">${buy?'Deliver to':'Ship from'} (${CO[own].n})<select id="tsCity">${cities.map(c=>`<option ${c.n===city?'selected':''}>${esc(c.n)}</option>`).join('')}</select></label>
    <label class="f">${buy?'Buy from':'Sell to'}<select id="tsO" ${T.status==='LAUNCHED'?'disabled':''}><option value="">${buy?'Any country (compare all)':'Any market'}</option>${cOpts(other||'',false).replace(`value="${own}" `,`value="${own}" disabled `)}</select></label></div>
   ${below?`<div class="callout mt-4"><b>Below the usual minimum order.</b> Most ${esc(p.name.toLowerCase())} suppliers start at ${tpQty(p.moq,p)}. You can still go ahead; expect fewer offers.</div>`:''}
   <div class="grid g3 mt-4"><div class="kpi"><b class="num">${money(p.usd*T.qty,{auto:true})}</b><span>At the reference price</span></div><div class="kpi"><b class="num">${fmt(T.qty*p.kg/1000,1)} t</b><span>Gross weight</span></div><div class="kpi"><b class="num">${p.lead} d</b><span>Typical lead time</span></div></div>
   <div class="mt-3">${refLine(p)}</div></div>`;
}
function tpBindNeed(T,X){
  const own=X.buy?T.destination:T.origin,cityKey=X.buy?'tc':'fc';
  const onP=$('#tsP'),onQ=$('#tsQ'),onO=$('#tsO');
  if(onP)onP.onchange=()=>tpUpdate(T,{productId:onP.value});
  if(onQ)onQ.onchange=()=>{const v=parseInt(onQ.value);if(v>0)tpUpdate(T,{quantity:v});else toast('Enter a quantity above zero.');};
  if(onO)onO.onchange=()=>tpUpdate(T,{[X.buy?'origin':'destination']:onO.value||null,choices:{source:undefined}});
  $('#tsCity').onchange=e=>tpUpdate(T,{choices:{logistics:tpLg(X,{[cityKey]:e.target.value})}});
  void own;
}
/** The logistics choice with some fields changed. Keeps a valid mode and Incoterm. */
function tpLg(X,patchO){const base=X.lg||{mode:(X.m&&X.m.k)||'sea',inco:(X.q&&X.q.inco)||'FOB'};const o={...base,...patchO};Object.keys(o).forEach(k=>{if(o[k]==null||o[k]==='')delete o[k];});return o;}

function tpParty(T,X){
  const p=X.p,buy=X.buy,src=X.src||{};
  const fixed=buy?T.origin:T.destination,ownC=buy?T.destination:T.origin;
  const rowsOf=(list,fn)=>list.length?`<div class="tw"><table class="tbl"><thead>${fn.head}</thead><tbody>${list.map(fn.row).join('')}</tbody></table></div>`:`<div class="callout">${fn.empty}</div>`;
  if(buy){
    const sups=SUPPLIERS.filter(s=>s.pid===T.pid&&s.c!==ownC&&(!fixed||s.c===fixed)&&!isMine(s.companyId)).map(s=>{
      const saved=state.route;state.route={};let q;try{q=quote(s.c,ownC,T.pid,T.qty,s.incoterm||'FOB',0,{});}finally{state.route=saved;}
      const ok=Object.values(q.modes).filter(x=>x.ok).sort((a,b)=>frtOf(a)-frtOf(b))[0];
      const landed=ok?(s.price*T.qty+frtOf(ok)+ok.duty+ok.vat)/T.qty:null;return {s,landed,ok};})
      .sort((a,b)=>(a.landed??1e18)-(b.landed??1e18)).slice(0,10);
    const best=sups[0];
    const tSel=src.type==='tender',ceil=src.priceUsd||+(p.usd*1.05).toFixed(p.usd<10?3:2),hrs=src.hours||120;
    return `<div class="card"><h3>Choose how to source it</h3><div class="sub">Buy from a listed supplier at their published price, or let suppliers compete in a sealed tender.</div>
     <div class="grid g2 gap-3"><div class="mc ${src.type==='listing'?'on':''}" data-ptype="listing" role="button" tabindex="0"><h4>A listed supplier</h4><div class="mute fs-13">Ranked by landed cost per ${p.unit}: price, freight, duty and tax to ${CO[ownC].n}.</div></div>
      <div class="mc ${tSel?'on':''}" data-ptype="tender" role="button" tabindex="0"><h4>A sealed tender</h4><div class="mute fs-13">Suppliers bid without seeing each other. Only you see the offers, and you award one.</div></div></div></div>
     ${tSel?`<div class="card sec"><h3>Tender terms</h3><div class="sub">Bids above your ceiling are refused. Bidders never see the other bids or how many there are.</div>
       <div class="grid g3 gap-3"><label class="f">Ceiling price per ${p.unit} (USD)<input id="tpCeil" type="number" step="any" min="0" value="${ceil}"></label>
        <label class="f">Open for<select id="tpHrs">${[[48,'2 days'],[72,'3 days'],[120,'5 days'],[168,'7 days'],[336,'14 days']].map(([h,l])=>`<option value="${h}" ${h===hrs?'selected':''}>${l}</option>`).join('')}</select></label>
        <label class="f">Plan freight from<select id="tpFrom"><option value="">Choose a likely origin</option>${cOpts(T.origin||'',false).replace(`value="${ownC}" `,`value="${ownC}" disabled `)}</select></label></div>
       <p class="dim fs-12 mt-2">The origin is only for planning freight and duty. Any supplier on the exchange can bid.</p></div>`:''}
     ${src.type==='listing'||!src.type?`<div class="card sec"><div class="row between"><h3>Suppliers of ${esc(p.name.toLowerCase())}${fixed?' in '+CO[fixed].n:''}</h3>${best&&best.landed?`<span class="chip good">Lowest landed ${money(best.landed)} / ${p.unit}</span>`:''}</div>
       <div class="sub">Select one to plan the rest of the trade around it.</div>
       ${rowsOf(sups,{head:`<tr><th>Supplier</th><th>Trust</th><th class="r">Price</th><th class="r">Landed / ${p.unit}</th><th class="r">Min order</th><th class="r">Lead</th></tr>`,
        row:({s,landed})=>`<tr class="click ${src.ref===s.id?'mine':''}" data-pick="${s.id}"><td><b>${esc(s.name)}</b>${src.ref===s.id?' <span class="chip brass">Selected</span>':''}<div class="dim fs-12">${CO[s.c].n} · ${esc(s.city)} · ${s.certs.length} certificates</div></td><td>${trustChip(s.trust,s.companyId)}</td><td class="r num">${money(s.price)}</td><td class="r num"><b>${landed?money(landed):'n/a'}</b></td><td class="r num ${s.moq>T.qty?'warn':''}">${fmt(s.moq)}</td><td class="r num">${s.lead} d</td></tr>`,
        empty:`No listed suppliers for this product${fixed?' in '+CO[fixed].n:''}. Run a sealed tender instead, or widen the origin in step 1.`})}</div>`:''}`;
  }
  const buyers=BUYERS.filter(b=>b.pid===T.pid&&b.c!==ownC&&(!fixed||b.c===fixed)&&!isMine(b.companyId)).sort((a,b)=>b.trust-a.trust).slice(0,10);
  const rfqs=RFQS.filter(a=>a.pid===T.pid&&isOpen(a)&&!a.isOwner).slice(0,8);
  const lSel=src.type==='lot',res=src.priceUsd||+(p.usd*.97).toFixed(p.usd<10?3:2),hrs=src.hours||120;
  const bSel=src.type==='rfqbid'&&X.cp;
  return `<div class="card"><h3>Choose who to sell to</h3><div class="sub">Offer to a buyer with a posted demand, bid on an open sealed tender, or post your own sealed lot.</div>
   <div class="grid g3 gap-3"><div class="mc ${src.type==='demand'?'on':''}" data-ptype="demand" role="button" tabindex="0"><h4>A buyer's demand</h4><div class="mute fs-13">${buyers.length} buyers want ${esc(p.name.toLowerCase())} each month.</div></div>
    <div class="mc ${src.type==='rfqbid'?'on':''}" data-ptype="rfqbid" role="button" tabindex="0"><h4>An open tender</h4><div class="mute fs-13">${rfqs.length} sealed requests open now.</div></div>
    <div class="mc ${lSel?'on':''}" data-ptype="lot" role="button" tabindex="0"><h4>A sealed lot</h4><div class="mute fs-13">Buyers bid at or above your reserve. Only you see the bids.</div></div></div></div>
   ${src.type==='demand'||!src.type?`<div class="card sec"><h3>Buyers of ${esc(p.name.toLowerCase())}${fixed?' in '+CO[fixed].n:''}</h3><div class="sub">Select one. Your offer goes to their inbox with the plan attached.</div>
     ${rowsOf(buyers,{head:`<tr><th>Buyer</th><th>Trust</th><th class="r">Monthly</th><th class="r">Target price</th><th>Pays by</th></tr>`,
      row:b=>`<tr class="click ${src.ref===b.id?'mine':''}" data-pick="${b.id}"><td><b>${esc(b.name)}</b>${src.ref===b.id?' <span class="chip brass">Selected</span>':''}<div class="dim fs-12">${CO[b.c].n} · ${esc(b.city)}</div></td><td>${trustChip(b.trust,b.companyId)}</td><td class="r num">${fmt(b.monthly)}</td><td class="r num">${money(b.target)}</td><td class="fs-13">${esc(b.pay)}</td></tr>`,
      empty:`No posted demand for this product${fixed?' in '+CO[fixed].n:''}. Post a sealed lot instead.`})}</div>`:''}
   ${src.type==='rfqbid'?`<div class="card sec"><h3>Open tenders</h3><div class="sub">Bids are sealed: you see the ceiling price, never other bids.</div>
     ${rowsOf(rfqs,{head:`<tr><th>Tender</th><th>Buyer</th><th class="r">Quantity</th><th class="r">Ceiling</th><th class="r">Closes</th></tr>`,
      row:a=>`<tr class="click ${src.ref===a.id?'mine':''}" data-pick="${a.id}"><td class="mono">${a.id}${src.ref===a.id?' <span class="chip brass">Selected</span>':''}</td><td><b>${esc(a.who.name)}</b><div class="dim fs-12">${CO[a.who.c].n}</div></td><td class="r num">${fmt(a.qty)}</td><td class="r num">${money(a.ref)}</td><td class="r num">${leftStr(a.end)}</td></tr>`,
      empty:'No open tenders for this product right now.'})}
     ${bSel?`<div class="grid g2 gap-3 mt-4"><label class="f">Your sealed price per ${p.unit} (USD, at most ${money(X.cp.ref)})<input id="tpBidP" type="number" step="any" min="0" value="${src.priceUsd||+(X.cp.ref*.96).toFixed(X.cp.ref<10?3:2)}"></label>
       <label class="f">Lead time (days)<input id="tpBidL" type="number" min="1" max="365" value="${src.leadDays||p.lead}"></label></div>`:''}</div>`:''}
   ${lSel?`<div class="card sec"><h3>Lot terms</h3><div class="sub">Bids under your reserve are refused. Bidders never see each other.</div>
     <div class="grid g3 gap-3"><label class="f">Reserve price per ${p.unit} (USD)<input id="tpRes" type="number" step="any" min="0" value="${res}"></label>
      <label class="f">Open for<select id="tpHrs">${[[48,'2 days'],[72,'3 days'],[120,'5 days'],[168,'7 days'],[336,'14 days']].map(([h,l])=>`<option value="${h}" ${h===hrs?'selected':''}>${l}</option>`).join('')}</select></label>
      <label class="f">Plan freight to<select id="tpTo"><option value="">Choose a likely market</option>${cOpts(T.destination||'',false).replace(`value="${ownC}" `,`value="${ownC}" disabled `)}</select></label></div></div>`:''}`;
}
function tpBindParty(T,X){
  const buy=X.buy,src=X.src||{};
  $$('[data-ptype]').forEach(c=>{const go=()=>{const t=c.dataset.ptype;if(t===src.type)return;
    const s={type:t};if(t==='tender'||t==='lot'){s.priceUsd=+(X.p.usd*(t==='tender'?1.05:.97)).toFixed(X.p.usd<10?3:2);s.hours=120;}
    tpUpdate(T,{choices:{source:s}});};c.onclick=go;c.onkeydown=e=>{if(e.key==='Enter')go();};});
  $$('[data-pick]').forEach(r=>r.onclick=e=>{if(e.target.closest('.trustbtn'))return;const id=r.dataset.pick;
    if(buy){const s=SM[id];tpUpdate(T,{origin:s.c,choices:{source:{type:'listing',ref:id},logistics:undefined}});}
    else if(src.type==='rfqbid'){const a=RFQS.find(x=>x.id===id);tpUpdate(T,{destination:CO[a.dest]?a.dest:a.who.c,choices:{source:{type:'rfqbid',ref:id,priceUsd:+(a.ref*.96).toFixed(a.ref<10?3:2),leadDays:X.p.lead},logistics:undefined}});}
    else{const b=BUYERS.find(x=>x.id===id);tpUpdate(T,{destination:b.c,choices:{source:{type:'demand',ref:id},logistics:undefined}});}});
  const num=(sel,key)=>{const el=$(sel);if(el)el.onchange=()=>{const v=parseFloat(el.value);if(!(v>0)){toast('Enter a price above zero.');return;}tpUpdate(T,{choices:{source:{...src,[key]:key==='leadDays'?Math.round(v):v}}});};};
  num('#tpCeil','priceUsd');num('#tpRes','priceUsd');num('#tpBidP','priceUsd');num('#tpBidL','leadDays');
  const h=$('#tpHrs');if(h)h.onchange=()=>tpUpdate(T,{choices:{source:{...src,hours:+h.value}}});
  const f=$('#tpFrom');if(f)f.onchange=()=>tpUpdate(T,{origin:f.value||null,choices:{logistics:undefined}});
  const t=$('#tpTo');if(t)t.onchange=()=>tpUpdate(T,{destination:t.value||null,choices:{logistics:undefined}});
}

function tpLogistics(T,X){
  if(!X.q)return `<div class="callout">Choose ${X.buy?'where the goods come from':'where the goods go'} in step 2 to plan the route.</div>`;
  const q=X.q,m=X.m,R=q.route,sea=m&&m.k==='sea',air=m&&m.k==='air';
  const modes=Object.values(q.modes);
  const sel=(list,key,cur,attr)=>`<select data-lg="${attr}">${list.map(n=>`<option value="${n[key]}" ${n[key]===cur?'selected':''}>${esc(n.n)} (${n[key]})</option>`).join('')}</select>`;
  const inc=INCOTERMS.find(x=>x[0]===q.inco);
  return `<div class="card"><h3>How should it travel?</h3><div class="sub">Cost is freight to the door, before duty and tax. ${esc(R.fc.n)} to ${esc(R.tc.n)}.</div>
    <div class="grid g4 gap-3">${modes.map(x=>`<div class="mc ${x.ok?'':'off'} ${m&&x.k===m.k?'on':''}" ${x.ok?`data-mode="${x.k}" role="button" tabindex="0"`:''}>
      <div class="row between"><h4>${MODES[x.k].n}</h4>${m&&x.k===m.k?'<span class="chip brass">Selected</span>':''}</div>
      ${x.ok?`<div class="big">${money(frtOf(x),{auto:true})}</div><div class="mute fs-13 num">${lgDays(x.dmin)} to ${lgDays(x.dmax)} days · ${x.co2>=1000?fmt(x.co2/1000,1)+" t":fmt(x.co2)+" kg"} CO₂</div>`:`<div class="dim fs-13">${esc(x.why)}</div>`}</div>`).join('')}</div></div>
   ${m?`<div class="card sec"><h3>Route and terms</h3><div class="sub">Each choice re-prices the road legs and freight to the door.</div>
    <div class="grid g3 gap-3">
     <label class="f">Pick up in<select data-lg="fc">${netCities(X.from).map(c=>`<option ${c.n===R.fc.n?'selected':''}>${esc(c.n)}</option>`).join('')}</select></label>
     ${sea?`<label class="f">Load at${sel(netPorts(X.from),'loc',R.sp.loc,'sp')}</label><label class="f">Unload at${sel(netPorts(X.to),'loc',R.sd.loc,'sd')}</label>`:
       air?`<label class="f">Fly from${sel(netAirports(X.from),'iata',R.ap.iata,'ap')}</label><label class="f">Fly to${sel(netAirports(X.to),'iata',R.ad.iata,'ad')}</label>`:'<div></div><div></div>'}
     <label class="f">Deliver to<select data-lg="tc">${netCities(X.to).map(c=>`<option ${c.n===R.tc.n?'selected':''}>${esc(c.n)}</option>`).join('')}</select></label>
     <label class="f"><span>${term('incoterm','Incoterm')}</span><select data-lg="inco">${INCOTERM_CODES.map(c=>`<option ${c===q.inco?'selected':''}>${c}</option>`).join('')}</select></label></div>
    ${inc?`<p class="mute fs-13 mt-3"><b>${inc[0]}, ${esc(inc[1])}</b>: the seller pays ${inc[2].split('').filter(c=>c==='S').length} of the 7 cost stages, the buyer the rest. ${GLOSSARY[inc[0].toLowerCase()]?term(inc[0].toLowerCase(),'What this means'):''}</p>`:''}
    ${CO[X.to].landlocked||CO[X.from].landlocked?`<div class="callout mt-3"><b>Landlocked market.</b> Cargo clears through a gateway port in a neighbouring country and moves inland under customs transit with a bond. The road leg below includes the border days and fees.</div>`:''}
    <div class="mt-4">${legTable(m)}</div>
    <div class="row mt-3"><button class="btn sm" id="tpOpenLg">Open in full Logistics</button></div></div>`:''}`;
}
function tpBindLogistics(T,X){
  $$('[data-mode]').forEach(c=>{const go=()=>tpUpdate(T,{choices:{logistics:tpLg(X,{mode:c.dataset.mode})}});c.onclick=go;c.onkeydown=e=>{if(e.key==='Enter')go();};});
  $$('[data-lg]').forEach(s=>s.onchange=()=>tpUpdate(T,{choices:{logistics:tpLg(X,{mode:X.m.k,[s.dataset.lg]:s.value})}}));
  const o=$('#tpOpenLg');if(o)o.onclick=()=>{Object.assign(state.lane,{from:X.from,to:X.to,pid:T.pid,qty:T.qty,inco:X.q.inco});saveLane();
    state.route={fc:X.q.route.fc.n,tc:X.q.route.tc.n,sp:X.q.route.sp&&X.q.route.sp.loc,sd:X.q.route.sd&&X.q.route.sd.loc,ap:X.q.route.ap&&X.q.route.ap.iata,ad:X.q.route.ad&&X.q.route.ad.iata};state.lg.mode=X.m.k;location.hash='logistics';};
}

/** Banks that offer the instrument, ranked: a bank at either end of the lane first, then corridor fit, then trust. */
function tpBanks(X){
  const need=X.inst.bank;
  return BANKS.filter(b=>b.inst.includes(need)||(need==='Export credit insurance'&&b.inst.includes('Escrow'))).map(b=>{
    const home=b.c===X.from||b.c===X.to,corr=(b.corr||[]).some(k=>k.includes(X.from)||k.includes(X.to));
    const why=[home?`Based in ${CO[b.c].n}`:null,corr?'Serves this corridor':null,`${b.lcDays} day LC turnaround`].filter(Boolean);
    return {b,why,score:b.trust+(home?12:0)+(corr?6:0)};}).sort((a,b)=>b.score-a.score).slice(0,5);
}
function tpFinance(T,X){
  const rec=tpInstOf(X.adv),cur=(X.fin&&X.fin.instrument)||rec,banks=tpBanks(X),bank=X.fin&&X.fin.bank;
  const who=X.buy?'your supplier':'your buyer';
  return `<div class="card"><h3>${X.buy?'How will you pay?':'How will you get paid?'}</h3>
    <div class="sub">Recommended from the deal value (${money(X.goods,{auto:true})}), ${who}'s trust (${X.cpTrust}) and country risk on ${CO[X.from].n} to ${CO[X.to].n}${X.grade?' '+gradeChip(laneRiskCountry(X.from,X.to),{name:true}):''}.</div>
    <div class="grid g2 gap-3">${Object.entries(TP_INST).map(([k,v])=>`<div class="mc ${k===cur?'on':''}" data-inst="${k}" role="button" tabindex="0">
      <div class="row between"><h4>${v.n}</h4>${k===rec?'<span class="chip good">Recommended</span>':''}</div><div class="mute fs-13">${v.d}</div>
      <div class="dim fs-12 num">Fees about ${v.fee[0]}% to ${v.fee[1]}% · ${money(X.goods*v.fee[0]/100,{auto:true})} to ${money(X.goods*v.fee[1]/100,{auto:true})}</div></div>`).join('')}</div>
    <p class="mute fs-13 mt-3">${esc(X.adv.why)}</p></div>
   <div class="card sec"><h3>Settlement bank</h3><div class="sub">Banks that offer ${esc(TP_INST[cur].bank.toLowerCase())}, with a bank at either end of the lane first.</div>
    <div class="tw"><table class="tbl"><thead><tr><th>Bank</th><th>Trust</th><th>Why it fits</th><th class="r">Fee</th></tr></thead><tbody>${banks.map(({b,why})=>`<tr class="click ${bank===b.id?'mine':''}" data-bank="${b.id}"><td><b>${esc(b.name)}</b>${bank===b.id?' <span class="chip brass">Selected</span>':''}<div class="dim fs-12">${CO[b.c]?CO[b.c].n:b.c} · grade ${esc(b.grade)}</div></td><td>${trustChip(b.trust,'bank:'+b.id)}</td><td class="fs-13">${why.map(esc).join(' · ')}</td><td class="r num">${b.fee}%</td></tr>`).join('')}</tbody></table></div>
    ${cur==='escrow'?`<div class="mono dim fs-12 ls-wide upper mt-5 mb-2">How escrow releases the money</div><ol class="tp-mini row-l">${STAGES.map(s=>`<li><b>${s[0]}</b><span>${s[1]}</span></li>`).join('')}</ol>`:''}
    <p class="dim fs-12 mt-3">The exchange records each milestone as the responsible side confirms it. Payments move through your bank; the exchange never holds funds.</p></div>`;
}
function tpBindFinance(T,X){
  $$('[data-inst]').forEach(c=>{const go=()=>{const inst=c.dataset.inst;const keep=X.fin&&X.fin.bank;const ok=keep&&tpBanks({...X,inst:TP_INST[inst]}).some(x=>x.b.id===keep);
    const bank=ok?keep:tpBanks({...X,inst:TP_INST[inst]})[0].b.id;tpUpdate(T,{choices:{finance:{instrument:inst,bank}}});};c.onclick=go;c.onkeydown=e=>{if(e.key==='Enter')go();};});
  $$('[data-bank]').forEach(r=>r.onclick=e=>{if(e.target.closest('.trustbtn'))return;tpUpdate(T,{choices:{finance:{instrument:(X.fin&&X.fin.instrument)||tpInstOf(X.adv),bank:r.dataset.bank}}});});
}

/** Who prepares a document, from the buyer's or the seller's point of view. */
function tpDocSide(d){const b=d.by.toLowerCase();
  if(b.includes('seller and buyer'))return 'both';
  if(/importer|buyer/.test(b))return 'buyer';
  if(/seller|exporter|manufacturer|mill|shipper|supplier|refiner/.test(b))return 'seller';
  return 'third';}
function tpCerts(T,X){
  const req=X.p.certs.map(id=>CM[id]).filter(Boolean);
  if(X.buy){
    const chosen=X.ch.certs||req.slice(0,2).map(c=>c.id);
    if(X.cpKind==='supplier'&&X.cp)return {rows:req.map(c=>{const h=X.cp.certs.find(x=>x.id===c.id);return {c,on:chosen.includes(c.id),st:h?(h.status==='soon'?['warn','Renewal due '+dateS(h.exp)]:['good','Held · '+h.no]):['dim','Not held']};}),chosen};
    return {rows:req.map(c=>({c,on:chosen.includes(c.id),st:['dim',chosen.includes(c.id)?'Bidders must hold it':'Optional']})),chosen};
  }
  const mine=(ME.ws&&ME.ws.certificates)||[];
  return {rows:req.map(c=>{const h=mine.find(x=>x.certId===c.id);
    return {c,on:true,st:!h?['bad','Missing']:h.verification==='VERIFIED'?(h.status==='soon'?['warn','Renewal due']:['good','Verified · '+h.number]):['warn','Awaiting check']};}),chosen:req.map(c=>c.id)};
}
function tpCompliance(T,X){
  const C=tpCerts(T,X),docs=docsFor(X.from,X.to,T.pid,X.m.k,X.q.inco),done=X.ch.docs||[];
  const me=X.buy?'buyer':'seller';
  const groups=[['Your documents',docs.filter(d=>{const s=tpDocSide(d);return s===me||s==='both';})],[X.buy?"The supplier's documents":"The buyer's documents",docs.filter(d=>tpDocSide(d)===(X.buy?'seller':'buyer'))],['Banks, inspectors and carriers',docs.filter(d=>tpDocSide(d)==='third')]];
  const mineN=groups[0][1].length,mineDone=groups[0][1].filter(d=>done.includes(d.name)).length;
  const certTitle=X.buy?(X.cpKind==='supplier'?`Certificates you require from ${esc(X.cp.name)}`:'Certificates bidders must hold'):'Your certificates for this product';
  return `<div class="card"><h3>${certTitle}</h3><div class="sub">${X.buy?'Tick the ones that are a condition of the order. They go into the request.':'Buyers of '+esc(X.p.name.toLowerCase())+' ask for these. Missing ones lower your trust score and your chances.'}</div>
    <div class="tw"><table class="tbl"><thead><tr>${X.buy?'<th></th>':''}<th>Certificate</th><th>What it proves</th><th class="r">Status</th></tr></thead><tbody>${C.rows.map(r=>`<tr>${X.buy?`<td><input type="checkbox" data-cert="${r.c.id}" ${r.on?'checked':''} aria-label="Require ${esc(r.c.name)}"></td>`:''}<td><b>${esc(r.c.name)}</b><div class="dim fs-12">${esc(r.c.cat)}</div></td><td class="fs-13">${esc(r.c.short)}</td><td class="r fs-13 ${r.st[0]}">${esc(r.st[1])}</td></tr>`).join('')}</tbody></table></div>
    ${!X.buy&&C.rows.some(r=>r.st[0]==='bad')?`<div class="row mt-3"><button class="btn sm" id="tpAddCert">Add a certificate in your workspace</button></div>`:''}</div>
   <div class="card sec"><div class="row between"><h3>Documents for this shipment</h3><span class="chip ${mineDone===mineN?'good':''}">${mineDone} of ${mineN} of yours ready</span></div>
    <div class="sub">${MODES[X.m.k].n} · ${esc(X.q.inco)} · ${CO[X.from].n} to ${CO[X.to].n}. Tick yours as they are ready.</div>
    ${groups.filter(g=>g[1].length).map(([g,list],gi)=>`<div class="mono dim fs-12 ls-wide upper mt-4 mb-2">${g}</div><div class="tw"><table class="tbl"><tbody>${list.map(d=>`<tr>${gi===0?`<td style="width:28px"><input type="checkbox" data-doc="${esc(d.name)}" ${done.includes(d.name)?'checked':''} aria-label="${esc(d.name)} ready"></td>`:''}<td><b>${esc(d.name)}</b><div class="dim fs-12">${esc(d.note)}</div></td><td class="fs-13">${esc(d.by)}</td><td class="fs-13">${esc(d.when)}</td><td class="r"><span class="chip ${d.req==='Required'?'warn':''}">${esc(d.req)}</span></td></tr>`).join('')}</tbody></table></div>`).join('')}
    <div class="row mt-4"><button class="btn sm" id="tpOpenPw">Fill in the documents</button></div></div>`;
}
function tpBindCompliance(T,X){
  $$('[data-cert]').forEach(b=>b.onchange=()=>tpUpdate(T,{choices:{certs:$$('[data-cert]').filter(x=>x.checked).map(x=>x.dataset.cert)}}));
  $$('[data-doc]').forEach(b=>b.onchange=()=>tpUpdate(T,{choices:{docs:$$('[data-doc]').filter(x=>x.checked).map(x=>x.dataset.doc)}},true));
  const a=$('#tpAddCert');if(a)a.onclick=()=>{state.tab.ws='certs';location.hash='workspace';};
  const o=$('#tpOpenPw');if(o)o.onclick=()=>{Object.assign(state.lane,{from:X.from,to:X.to,pid:T.pid,qty:T.qty,inco:X.q.inco});saveLane();state.pw.mode=X.m.k;location.hash='paperwork';};
}

/** What launching does, by the source chosen in step 2. */
function tpAction(T,X){
  const s=X.src,p=X.p;if(!s)return null;
  const certs=(X.buy?(X.ch.certs||p.certs.slice(0,2)):[]).map(id=>CM[id]&&CM[id].name).filter(Boolean);
  const bank=X.fin&&BKM[X.fin.bank];
  const msg=()=>[`Trade plan ${T.id}: ${tpQty(T.qty,p)} of ${p.name}.`,
    X.m?`${MODES[X.m.k].n}, ${X.q.inco}, ${X.q.route.fc.n} to ${X.q.route.tc.n}${X.m.O?` via ${X.m.O.n} and ${X.m.D.n}`:''}. About ${lgDays(X.m.days)} days door to door.`:'',
    `Payment: ${X.inst.n}${bank?' through '+bank.name:''}.`,
    certs.length?`Certificates required: ${certs.join(', ')}.`:'',
    X.buy?'Please confirm price, lead time and availability.':`Offered at ${money(X.unit)} per ${p.unit}, lead time about ${X.lead} days.`].filter(Boolean).join(' ').slice(0,1000);
  const terms=()=>[X.inst.s,...(certs.length?['needs '+certs.join(', ')]:[])].join(' · ').slice(0,80);
  if(s.type==='listing'&&X.cp)return {label:`Send quote request to ${X.cp.name}`,what:`A quote request goes to ${X.cp.name}'s inbox with this plan attached.`,kind:'INQUIRY',run:async()=>(await post('/inquiries',{listingId:X.cp.id,quantity:T.qty,message:msg()})).id};
  if(s.type==='demand'&&X.cp)return {label:`Send offer to ${X.cp.name}`,what:`Your offer goes to ${X.cp.name}'s inbox with this plan attached.`,kind:'INQUIRY',run:async()=>(await post('/inquiries',{demandId:X.cp.id,quantity:T.qty,message:msg()})).id};
  if(s.type==='tender'||s.type==='lot'){const t=s.type==='tender';return {label:t?'Publish sealed tender':'Publish sealed lot',what:t?`Suppliers bid at or under ${money(s.priceUsd)} per ${p.unit} for ${Math.round((s.hours||120)/24)} days. Only you see the bids.`:`Buyers bid at or above ${money(s.priceUsd)} per ${p.unit} for ${Math.round((s.hours||120)/24)} days. Only you see the bids.`,
    kind:'AUCTION',run:async()=>{const j=await post('/auctions',{productId:T.pid,quantity:T.qty,refPriceUsd:s.priceUsd,terms:terms(),closesInHours:s.hours||120});await loadAuctions();return j.id;}};}
  if(s.type==='rfqbid'&&X.cp)return {label:`Place sealed bid on ${X.cp.id}`,what:`Your sealed bid of ${money(s.priceUsd||X.cp.ref)} per ${p.unit} with ${s.leadDays||p.lead} days lead time. You can revise it until the tender closes.`,
    kind:'BID',run:async()=>{await post(`/auctions/${X.cp.id}/bids`,{priceUsd:s.priceUsd||X.cp.ref,leadDays:s.leadDays||p.lead});await loadAuctions();return X.cp.id;}};
  return null;
}
function tpLaunch(T,X){
  const A=tpAction(T,X),done=T.status==='LAUNCHED';
  const C=tpCerts(T,X),missing=X.buy?C.rows.filter(r=>r.on&&r.st[1]==='Not held'):C.rows.filter(r=>r.st[0]==='bad');
  const docs=docsFor(X.from,X.to,T.pid,X.m.k,X.q.inco),me=X.buy?'buyer':'seller',mine=docs.filter(d=>{const s=tpDocSide(d);return s===me||s==='both';}),ready=mine.filter(d=>(X.ch.docs||[]).includes(d.name)).length;
  const checks=[[!!A,X.buy?'Supplier or tender chosen':'Buyer, tender or lot chosen',0],[!!X.m,`${X.m?MODES[X.m.k].n:''} route priced to the door`,2],[!!X.fin,`${X.inst.n} via ${X.fin&&BKM[X.fin.bank]?BKM[X.fin.bank].name:'a bank'}`,3],
    [!missing.length,missing.length?(X.buy?`The supplier does not hold ${missing.map(r=>r.c.name).join(', ')}, which you require`:`${missing.length} certificate${missing.length>1?'s':''} missing: ${missing.map(r=>r.c.name).join(', ')}`):'Certificates in order',4,true],[ready===mine.length,`${ready} of ${mine.length} of your documents ready`,4,true]];
  const lines=[['Goods',X.goods],['Freight to the door',X.frt],['Duty and tax at destination',X.duty],[`Finance fees (${X.inst.s})`,X.finFee]];
  if(done)return tpLaunched(T,X);
  return `<div class="card"><h3>Review the trade</h3><div class="sub">Everything below goes out with the ${A&&A.kind==='INQUIRY'?'request':'listing'}. You can still change logistics, finance and documents afterwards.</div>
    <div class="tw"><table class="tbl"><tbody>${checks.map(([ok,t,step,soft])=>`<tr><td style="width:32px" class="${ok?'good':soft?'warn':'bad'}">${icon(ok?'check':'alert-triangle')}</td><td>${esc(t)}${!ok&&soft?' <span class="dim fs-12">(you can launch anyway)</span>':''}</td><td class="r"><button class="btn sm ghost" data-jump="${step}">Edit</button></td></tr>`).join('')}</tbody></table></div></div>
   <div class="card sec"><h3>${X.buy?'Estimated landed cost':'Estimated deal value and costs'}</h3><div class="sub">${X.buy?'What the trade costs you at the door, on these choices.':'The buyer\'s landed cost shapes how competitive your price is.'} Estimates for planning.</div>
    <div class="tw"><table class="tbl"><tbody>${lines.map(([k,v])=>`<tr><td>${k}</td><td class="r num">${money(v,{d:0})}</td></tr>`).join('')}<tr class="tot"><td><b>Landed total</b></td><td class="r num"><b>${money(X.landed,{d:0})}</b></td></tr><tr><td class="mute">Per ${X.p.unit}</td><td class="r num mute">${money(X.landed/T.qty)}</td></tr></tbody></table></div></div>
   ${A?`<div class="card sec tp-go"><div><h3>${esc(A.label)}</h3><p class="mute fs-13 mt-1">${esc(A.what)}</p></div><button class="btn primary" id="tpGo" ${canManage()?'':'disabled'}>${esc(A.label)}</button></div>
     ${canManage()?'':'<p class="dim fs-12 mt-2">Only company owners and managers can launch trades.</p>'}`:''}`;
}
function tpLaunched(T,X){
  const l=T.launched,s=X.src||{};
  const kindTxt=l.kind==='INQUIRY'?(X.buy?'Quote request sent':'Offer sent'):l.kind==='BID'?'Sealed bid placed':(s.type==='tender'?'Sealed tender live':'Sealed lot live');
  const next=l.deal?[`Deal ${l.deal.id} is running through escrow, at stage ${l.deal.stage+1} of 7.`,'Confirm each milestone in Banks & trust.']
    :l.kind==='INQUIRY'?[`The ${X.buy?'supplier':'buyer'} replies to your sign-in email. Sent requests are listed in your workspace inbox.`,'When you agree terms, they can run the deal through escrow.']
    :l.kind==='BID'?[`Your bid stays sealed. You can revise it until ${l.closes?dateS(new Date(l.closes)):'the tender closes'}.`,'If the buyer awards you, a deal opens with escrow.']
    :[`Bids arrive sealed. Only you can see them, until ${l.closes?dateS(new Date(l.closes)):'it closes'}.`,'Award the best bid on price, trust and lead time. A deal then opens with escrow.'];
  const btn=l.deal?`<button class="btn primary" id="tpGoDeal">Open the deal</button>`:l.kind==='INQUIRY'?`<button class="btn primary" id="tpGoWs">Open workspace</button>`:`<button class="btn primary" id="tpGoBid">Open ${esc(l.ref)}</button>`;
  return `<div class="card tp-done"><div class="cap good">${icon('check')} ${kindTxt} · ${dateS(new Date(l.at))}</div><h3 class="mt-2">${esc(l.ref.length>12?'Request '+l.ref.slice(0,8):l.ref)}</h3>
    <ul class="tp-next">${next.map(n=>`<li>${esc(n)}</li>`).join('')}</ul><div class="row mt-4">${btn}<button class="btn" id="tpNewT">Start another trade</button></div></div>`;
}
function tpBindLaunch(T,X){
  $$('[data-jump]').forEach(b=>b.onclick=()=>{state.trade.step=+b.dataset.jump;rerender();scrollTo(0,0);});
  const g=$('#tpGo');if(g)g.onclick=()=>act(g,async()=>{const A=tpAction(T,X);
    const ok=await confirmSheet({title:A.label,body:A.what+' This is sent to a real company account on this exchange.',confirm:A.label});if(!ok)return;
    const ref=await A.run();const j=await post(`/trades/${T.id}/launch`,{kind:A.kind,ref:String(ref)});
    const L=state.trade.list,i=L.findIndex(t=>t.id===T.id);if(i>=0)L[i]=j.trade;ME.ws=null;toast(A.kind==='INQUIRY'?'Sent.':A.kind==='BID'?'Sealed bid placed.':`${ref} is live.`);rerender();});
  const d=$('#tpGoDeal');if(d)d.onclick=()=>{state.tab.fin='escrow';location.hash='finance';};
  const w=$('#tpGoWs');if(w)w.onclick=()=>{state.tab.ws='inbox';location.hash='workspace';};
  const b=$('#tpGoBid');if(b)b.onclick=()=>{const k=T.launched.ref.startsWith('LOT')?'lot':'rfq';state.tab.bid=k;state.bidSel={[k]:T.launched.ref};location.hash='bidding';};
  const n=$('#tpNewT');if(n)n.onclick=()=>{state.trade.sel=null;rerender();scrollTo(0,0);};
}

/** Saves a change and redraws. quiet: no redraw (checkboxes keep focus). */
function tpUpdate(T,body,quiet){
  if(body.choices)Object.keys(body.choices).forEach(k=>{if(body.choices[k]===undefined)body.choices[k]=null;});
  // The server keeps choices per step; null clears a step (dropped before validation).
  const ch=body.choices;if(ch){const keep={},drop=[];Object.entries(ch).forEach(([k,v])=>v===null?drop.push(k):keep[k]=v);body.choices=keep;if(drop.length)body.clear=drop;}
  return act(null,async()=>{await tpSave(T,body);if(!quiet)rerender();});
}

/* ---------- summary rail ---------- */
function tpRail(T,X){
  const p=X.p,R=X.q&&X.q.route,bank=X.fin&&BKM[X.fin.bank];
  const cpName=X.cp?(X.cp.name||(X.cp.who&&X.cp.who.name+' · '+X.cp.id)):X.src?(X.src.type==='tender'?'Sealed tender':'Sealed lot'):'Not chosen';
  const row=(k,v,dim)=>`<div class="tp-r"><span>${k}</span><b class="${dim?'dim':''}">${v}</b></div>`;
  return `<aside class="card tp-rail"><div class="mono dim fs-12 ls-wide upper">${T.id} · ${X.buy?'Purchase':'Sale'}</div>
   <h3 class="mt-2">${tpQty(T.qty,p)}</h3><div class="mute fs-13">${esc(p.name)}</div>
   ${X.from&&X.to?`<div class="mt-3">${laneStrip(X.from,X.to,R&&X.m&&X.m.O?{a:{code:X.m.O.loc||X.m.O.iata,name:R.fc.n},b:{code:X.m.D.loc||X.m.D.iata,name:R.tc.n},cls:'sm'}:{cls:'sm'})}</div>`:''}
   <div class="tp-rs">${row(X.buy?'Supplier':'Buyer',esc(cpName),!X.src)}
    ${row('Price',X.src?money(X.unit)+' / '+p.unit:'Reference '+money(p.usd),!X.src)}
    ${row('Route',X.m?`${MODES[X.m.k].n} · ${esc(X.q.inco)} · ${lgDays(X.m.days)} d`:'Not planned',!X.m)}
    ${row('Payment',X.fin?esc(X.inst.s):'Not chosen',!X.fin)}
    ${row('Bank',bank?esc(bank.name):'Not chosen',!bank)}</div>
   ${X.m?`<div class="tp-tot"><span>Landed estimate</span><b class="num">${money(X.landed,{auto:true})}</b><span class="dim fs-12">${money(X.landed/T.qty)} per ${p.unit}, with finance fees</span></div>`:''}
   <div class="row between mt-4"><button class="btn sm ghost" id="tpBack">All trades</button>${T.status==='LAUNCHED'?'':`<button class="btn sm ghost" id="tpDel">Discard</button>`}</div></aside>`;
}

/* ---------- the pipeline view ---------- */
function tpPlan(root,T){
  const X=tpCtx(T),S=TP_STEPS[T.side],rd=tpReady(T,X);
  let i=state.trade.step??T.step;if(T.status==='LAUNCHED'&&state.trade.step==null)i=5;
  while(i>0&&!rd[S[i][0]])i--;
  state.trade.step=i;
  const k=S[i][0];
  const body={need:tpNeed,party:tpParty,logistics:tpLogistics,finance:tpFinance,compliance:tpCompliance,launch:tpLaunch}[k](T,X);
  const nextOk=i<S.length-1&&rd[S[i+1][0]];
  const blocker={need:'',party:X.buy?'Choose a supplier or set up a tender to continue.':'Choose a buyer, a tender or a lot to continue.',logistics:'Choose a transport mode to continue.',finance:'Choose a payment method and bank to continue.',compliance:''}[k];
  root.innerHTML=`<div class="page"><div class="wrap">
   <div class="ph"><div class="cap">Trade pipeline · ${X.buy?'Buying':'Selling'} as ${esc(ME.company.name)}</div><h1>${esc(S[i][1])}</h1><p>${esc(S[i][2])}.</p></div>
   <nav class="tp-steps" aria-label="Trade steps">${S.map((s,j)=>{const can=rd[s[0]],st=j===i?'on':j<i||(T.status==='LAUNCHED')?'done':'';
     return `<button class="tp-step ${st}" data-step="${j}" ${can?'':'disabled'} ${j===i?'aria-current="step"':''}><span class="n">${st==='done'&&j!==i?icon('check'):j+1}</span><span class="t">${s[1]}</span></button>`;}).join('')}</nav>
   <div class="tp-layout"><div class="tp-main">${body}
    ${k==='launch'?'':`<div class="tp-foot"><button class="btn ghost" id="tpPrev" ${i===0?'disabled':''}>Back</button><span class="dim fs-13">${nextOk?'Saved':esc(blocker)}</span><button class="btn primary" id="tpNext" ${nextOk?'':'disabled'}>Continue to ${esc(S[i+1][1])}</button></div>`}</div>
    ${tpRail(T,X)}</div>
  </div></div>`;
  $$('[data-step]',root).forEach(b=>b.onclick=()=>{state.trade.step=+b.dataset.step;rerender();scrollTo(0,0);});
  const pv=$('#tpPrev');if(pv)pv.onclick=()=>{state.trade.step=i-1;rerender();scrollTo(0,0);};
  const nx=$('#tpNext');if(nx)nx.onclick=()=>act(nx,async()=>{
    // Moving on records sensible defaults for the step just left, so the summary is never blank.
    const ch={};if(k==='logistics'&&!X.lg&&X.m)ch.logistics=tpLg(X,{mode:X.m.k});
    if(k==='finance'&&!X.fin){const inst=tpInstOf(X.adv);ch.finance={instrument:inst,bank:tpBanks(X)[0].b.id};}
    await tpSave(T,{step:Math.max(T.step,i+1),...(Object.keys(ch).length?{choices:ch}:{})});state.trade.step=i+1;rerender();scrollTo(0,0);});
  $('#tpBack').onclick=()=>{state.trade.sel=null;rerender();scrollTo(0,0);};
  const del=$('#tpDel');if(del)del.onclick=()=>act(del,async()=>{if(!await confirmSheet({title:'Discard this trade?',body:`${T.id} and its choices will be removed from your trades.`,confirm:'Discard',danger:true}))return;
    await api('/trades/'+T.id,{method:'DELETE'});state.trade.list=state.trade.list.filter(t=>t.id!==T.id);state.trade.sel=null;rerender();});
  ({need:tpBindNeed,party:tpBindParty,logistics:tpBindLogistics,finance:tpBindFinance,compliance:tpBindCompliance,launch:tpBindLaunch})[k](T,X);
}

VIEWS.trade=function(root){
  if(!ME.user){root.innerHTML=`<div class="page"><div class="wrap"><div class="ph"><div class="cap">Trade pipeline</div><h1>Plan a trade, end to end</h1><p>Sign in to plan a purchase or a sale step by step: counterparty, logistics, finance, certificates and documents, then launch.</p></div>
    <ol class="tp-mini row-l">${TP_STEPS.BUY.map(s=>`<li><b>${s[1]}</b><span>${s[2]}</span></li>`).join('')}</ol><div class="row mt-5"><a class="btn primary" href="#login" id="tpSign">Sign in to start</a><a class="btn" href="#signup">Create an account</a></div></div></div>`;
    $('#tpSign').onclick=()=>{state.after='#trade';};return;}
  if(!ME.company){root.innerHTML=`<div class="page"><div class="wrap"><div class="card"><h3>No company linked</h3><p class="mute">Trades are planned for a company. This account is not a member of one.</p></div></div></div>`;return;}
  // Reload on every visit (route() clears the cache), so launched trades show their latest tender or deal status.
  // Sellers also need their own certificates for step 5.
  if(!state.cache.tp||!state.trade.list||(isSupplier()&&!ME.ws)){root.innerHTML=`<div class="page"><div class="wrap">${skeleton('Loading your trades')}</div></div>`;
    Promise.all([tpLoad(),isSupplier()&&!ME.ws?loadWorkspace():null]).then(()=>{state.cache.tp=1;if(root.isConnected)rerender();}).catch(e=>{root.innerHTML=`<div class="page"><div class="wrap"><div class="callout bad">${esc(e.message)}</div></div></div>`;});return;}
  const T=state.trade.sel&&tpFind(state.trade.sel);
  if(T)tpPlan(root,T);else{state.trade.sel=null;tpHub(root);}
};

/* ---- src/certs.js ---- */
/* ============ CERTIFICATIONS ============ */
VIEWS.certs=function(root){
  const S=state.cert;const cats=['all',...new Set(CERTS.map(c=>c.cat))];
  const list=CERTS.filter(c=>S.cat==='all'||c.cat===S.cat);
  const count=id=>SUPPLIERS.filter(s=>s.certs.some(c=>c.id===id)).length;
  const sel=CM[S.sel]||list[0];
  const holders=SUPPLIERS.filter(s=>s.certs.some(c=>c.id===sel.id)).sort((a,b)=>b.trust-a.trust);
  const soon=[];SUPPLIERS.forEach(s=>s.certs.forEach(c=>{if(c.status==='soon')soon.push({s,c});}));soon.sort((a,b)=>a.c.exp-b.c.exp);
  const total=SUPPLIERS.reduce((n,s)=>n+s.certs.length,0);
  root.innerHTML=`<div class="page"><div class="wrap">
   <div class="ph"><h1>Proof of quality, checked and kept current</h1><p>Every certificate on a supplier profile shows its number, scope and expiry. The exchange checks it with the issuer, matches it to the products it covers and watches the renewal date.</p></div>
   <div class="grid g4"><div class="kpi"><b class="num">${CERTS.length}</b><span>Standards tracked</span></div><div class="kpi"><b class="num">${total}</b><span>Certificates on file</span></div><div class="kpi"><b class="num">${soon.length}</b><span>Renewals due in 90 days</span></div><div class="kpi"><b class="num">100%</b><span>Checked against issuer</span></div></div>
   <div class="sec"><h2>How a certificate becomes a badge</h2><div class="steps mt-4">${[['Upload','Supplier submits the certificate and scope annex.'],['Issuer check','Number and validity checked with the issuing body or its register.'],['Scope match','Products and sites on the scope must match the listing.'],['Badge','Verified badge shows on the profile and in search.'],['Watch','Expiry, suspension and withdrawal are monitored. Badge drops if lapsed.']].map((s,i)=>`<div class="step done"><div class="bubble">${i+1}</div><h5>${s[0]}</h5><p>${s[1]}</p></div>`).join('')}</div></div>
   <div class="sec"><div class="row between"><h2>Certification library</h2><div class="row">${cats.map(c=>`<button class="chip ${S.cat===c?'on':''}" data-cat="${c}">${c==='all'?'All':c}</button>`).join('')}</div></div>
    <div class="grid g12 mt-4"><div class="stack gap-2" style="max-height:640px;overflow-y:auto;padding-right:4px">${list.map(c=>`<div class="mc ${c.id===sel.id?'on':''}" data-c="${c.id}" tabindex="0" role="button" style="padding:12px"><div class="row between"><b>${c.name}</b><span class="chip">${c.cat}</span></div><div class="mute fs-13">${c.short}</div><div class="dim mono fs-12">${count(c.id)} suppliers hold it</div></div>`).join('')}</div>
     <div class="card"><div class="row between"><div><div class="cap">${sel.cat}</div><h2 class="fs-28" style="margin:2px 0">${sel.name}</h2></div><span class="cert fs-13" style="padding:5px 10px">Verified on the exchange</span></div>
      <p class="mute mt-3 mb-4">${sel.scope}</p>
      <div class="grid g3 gap-3"><div class="kpi"><b class="fs-16 font-d">${sel.issuer}</b><span>Issued by</span></div><div class="kpi"><b class="num">${sel.months>=24?(sel.months/12)+' years':sel.months+' months'}</b><span>Typical validity</span></div><div class="kpi"><b class="num">${count(sel.id)}</b><span>Holders here</span></div></div>
      <div class="mono dim fs-12 ls-wide upper mt-5 mb-2">Relevant products</div>
      <div class="row">${PRODUCTS.filter(p=>p.certs.includes(sel.id)).map(p=>`<span class="chip sea">${p.name}</span>`).join('')||'<span class="mute">General</span>'}</div>
      <div class="mono dim fs-12 ls-wide upper mt-5 mb-2">Top holders by trust</div>
      <div class="tw"><table class="tbl"><tbody>${holders.slice(0,5).map(s=>{const c=s.certs.find(x=>x.id===sel.id);return `<tr class="click" data-sup="${s.id}"><td><b>${esc(s.name)}</b><div class="dim fs-12">${CO[s.c].n} · ${PM[s.pid].name}</div></td><td class="mono fs-12">${esc(c.no)}</td><td class="r fs-12"><span class="${c.status==='soon'?'warn':'good'}">${c.status==='soon'?'Renewal due':'Valid'}</span><div class="dim">to ${dateS(c.exp)}</div></td></tr>`;}).join('')}</tbody></table></div>
      <div class="row mt-4"><button class="btn" id="showMk">Show these suppliers in marketplace</button></div></div></div></div>
   <div class="sec"><h2>Expiry watch</h2><p class="sub">Certificates ending within 90 days. Suppliers are notified at 90, 30 and 7 days, and the badge turns amber.</p>
    <div class="card"><div class="tw"><table class="tbl"><thead><tr><th>Supplier</th><th>Certificate</th><th>Number</th><th class="r">Expires</th></tr></thead><tbody>${soon.slice(0,8).map(x=>`<tr class="click" data-sup="${x.s.id}"><td><b>${esc(x.s.name)}</b><div class="dim fs-12">${CO[x.s.c].n}</div></td><td>${certChip(x.c)}</td><td class="mono fs-12">${esc(x.c.no)}</td><td class="r warn num">${dateS(x.c.exp)}</td></tr>`).join('')}</tbody></table></div></div></div>
  </div></div>`;
  $$('[data-cat]').forEach(b=>b.onclick=()=>{S.cat=b.dataset.cat;S.sel=null;rerender();});
  $$('[data-c]').forEach(c=>{c.onclick=()=>{S.sel=c.dataset.c;rerender();};c.onkeydown=e=>{if(e.key==='Enter'){S.sel=c.dataset.c;rerender();}};});
  $('#showMk').onclick=()=>{state.mpCert=sel.id;state.mpProduct='all';state.mpCountry='all';state.mpShown=24;state.tab.mp='sup';location.hash='marketplace';};
  bindRows(root);
};

/* ---- src/account.js ---- */
/* ============ ACCOUNTS: sign in, sign up, workspace ============ */
function afterAuth(){const to=state.after&&!/#(login|signup)/.test(state.after)?state.after:'#trade';state.after=null;location.hash=to.slice(1);}
const toCur=usd=>(usd*CUR[state.cur].r).toFixed(usd<10?3:2);
const fromCur=v=>parseFloat(v)/CUR[state.cur].r;

VIEWS.login=function(root){
  if(ME.user){location.hash='workspace';return;}
  root.innerHTML=`<div class="page"><div class="wrap"><div class="auth">
   <div class="ph"><h1>Sign in</h1><p>Bid, post requests and lots, run deals through escrow and review your counterparties.</p></div>
   <form class="card stack" id="lf" novalidate>
    <label class="f">Email<input id="le" type="email" autocomplete="username" required></label>
    <label class="f">Password<input id="lp" type="password" autocomplete="current-password" required></label>
    <div class="formerr" id="lerr" role="alert"></div>
    <div class="row between"><button class="btn primary" type="submit">Sign in</button><a href="#signup" class="mute fs-14">New here? Create an account</a></div>
   </form>
   ${SITE.sampleData?`<div class="callout sec"><b>Sample accounts.</b> <span class="mono">buyer@example.test</span> (Cotonou Grain Importers, Benin) and <span class="mono">supplier@example.test</span> (Aarav Exports, India). The password is <span class="mono">SEED_DEMO_PASSWORD</span> in your <span class="mono">.env</span> file.</div>`:''}
  </div></div></div>`;
  $('#lf').onsubmit=e=>{e.preventDefault();const btn=e.target.querySelector('button[type=submit]');$('#lerr').textContent='';
    act(btn,async()=>{try{await post('/auth/login',{email:$('#le').value.trim(),password:$('#lp').value});}catch(err){$('#lerr').textContent=err.message;return;}
      await loadMe();toast('Signed in as '+(ME.company?ME.company.name:ME.user.name)+'.');afterAuth();});};
  $('#le').focus();
};

VIEWS.signup=function(root){
  if(ME.user){location.hash='workspace';return;}
  root.innerHTML=`<div class="page"><div class="wrap"><div class="auth">
   <div class="ph"><h1>Create a company account</h1><p>One account per company to start. You become its owner.</p></div>
   <form class="card stack" id="sf" novalidate>
    <div class="grid g2 gap-3"><label class="f">I want to<select id="sr"><option value="BUYER">Buy (import)</option><option value="SUPPLIER">Sell (export)</option></select></label>
     <label class="f">Your name<input id="sn" autocomplete="name" maxlength="100" required></label></div>
    <label class="f">Company name<input id="sc" autocomplete="organization" maxlength="120" required></label>
    <div class="grid g2 gap-3"><label class="f">Country<select id="sk">${cOpts('IN')}</select></label><label class="f">City<input id="sy" maxlength="80" required></label></div>
    <label class="f">Work email<input id="se" type="email" autocomplete="email" required></label>
    <label class="f">Password (10+ characters)<input id="sp" type="password" autocomplete="new-password" minlength="10" required></label>
    <div class="formerr" id="serr" role="alert"></div>
    <div class="row between"><button class="btn primary" type="submit">Create account</button><a href="#login" class="mute fs-14">Already registered? Sign in</a></div>
   </form>
   <p class="dim sec fs-12">New companies start as <b>verification pending</b>. Certificates you add show as badges only after the exchange checks them.</p>
  </div></div></div>`;
  $('#sf').onsubmit=e=>{e.preventDefault();const btn=e.target.querySelector('button[type=submit]');$('#serr').textContent='';
    if($('#sp').value.length<10){$('#serr').textContent='Password must be at least 10 characters.';return;}
    act(btn,async()=>{try{await post('/auth/signup',{email:$('#se').value.trim(),password:$('#sp').value,name:$('#sn').value.trim(),
        company:{name:$('#sc').value.trim(),country:$('#sk').value,city:$('#sy').value.trim(),tradeRole:$('#sr').value}});}
      catch(err){$('#serr').textContent=err.message;return;}
      await loadMe();toast('Welcome, '+ME.company.name+'.');afterAuth();});};
};

/* ---------- workspace ---------- */
function listingForm(l){const p=l?PM[l.pid]:PM.elec;return `<div class="grid g3 gap-3">
  ${l?'':`<label class="f">Product<select id="xP">${pOpts('elec')}</select></label>`}
  <label class="f">Price / unit (${state.cur})<input id="xPr" type="number" step="any" min="0" value="${toCur(l?l.price:p.usd)}"></label>
  <label class="f">Minimum order<input id="xM" type="number" min="1" value="${l?l.moq:p.moq}"></label>
  <label class="f">Lead time (days)<input id="xL" type="number" min="1" max="365" value="${l?l.lead:p.lead}"></label>
  <label class="f"><span>${term('incoterm','Incoterm')}</span><select id="xI">${INCOTERM_CODES.map(c=>`<option ${c===(l?l.incoterm:'FOB')?'selected':''}>${c}</option>`).join('')}</select></label>
  <label class="f">Capacity / month<input id="xC" type="number" min="1" value="${l?l.cap:p.moq*20}"></label></div>
  <label class="f mt-3">Description<textarea id="xD" maxlength="1000" placeholder="What you make, where, for whom. At least 10 characters.">${l?esc(l.desc):''}</textarea></label>`;}
const readListing=()=>({priceUsd:+fromCur($('#xPr').value).toFixed(4),moq:parseInt($('#xM').value),leadDays:parseInt($('#xL').value),incoterm:$('#xI').value,capacityMonth:parseInt($('#xC').value),description:$('#xD').value.trim()});

function demandForm(d){const p=d?PM[d.pid]:PM.grain;return `<div class="grid g4 gap-3">
  ${d?'':`<label class="f">Product<select id="yP">${pOpts('grain')}</select></label>`}
  <label class="f">Quantity / month<input id="yQ" type="number" min="1" value="${d?d.monthly:p.moq*4}"></label>
  <label class="f">Target price (${state.cur})<input id="yT" type="number" step="any" min="0" value="${toCur(d?d.target:p.usd*.95)}"></label>
  <label class="f">Payment<select id="yPay">${PAYTERMS.map(t=>`<option ${t===(d?d.pay:'Escrow on delivery')?'selected':''}>${t}</option>`).join('')}</select></label></div>`;}
const readDemand=()=>({monthlyQty:parseInt($('#yQ').value),targetPriceUsd:+fromCur($('#yT').value).toFixed(4),paymentTerms:$('#yPay').value});

VIEWS.workspace=function(root){
  if(!ME.user){needSignIn();return;}
  const C=state.cache;
  if(!C.ws){root.innerHTML=`<div class="page"><div class="wrap">${skeleton('Loading your workspace')}</div></div>`;
    loadWorkspace().then(w=>{C.ws=w;if(root.isConnected)rerender();}).catch(e=>{root.innerHTML=`<div class="page"><div class="wrap"><div class="card"><p class="bad">${esc(e.message)}</p></div></div></div>`;});return;}
  const W=C.ws,co=W.company,admin=ME.user.platformRole==='ADMIN';
  if(!co){root.innerHTML=`<div class="page"><div class="wrap"><div class="card"><h3>No company linked</h3><p class="mute">This account is not a member of any company.</p></div></div></div>`;return;}
  const sup=co.tradeRole==='SUPPLIER';
  const tabs=[['home','Overview'],[sup?'listings':'demand',sup?'Listings':'Demand'],...(sup?[['certs','Certificates']]:[]),['auctions','Auctions & bids'],['inbox',`Inbox${W.inbox.length?' ('+W.inbox.length+')':''}`],...(admin?[['admin','Admin']]:[])];
  let tab=state.tab.ws||'home';if(!tabs.some(t=>t[0]===tab))tab='home';
  const openA=W.auctions.filter(a=>a.status==='OPEN').length,liveD=W.deals.filter(d=>d.stage<6).length;
  root.innerHTML=`<div class="page"><div class="wrap">
   <div class="ph"><div class="cap">Workspace · ${sup?'Supplier':'Buyer'} · ${esc(co.role.toLowerCase())}</div><h1>${esc(co.name)}</h1><p>${esc(co.city)}, ${CO[co.country].n} · signed in as ${esc(ME.user.email)}</p></div>
   <div class="tabs">${tabs.map(t=>`<button data-w="${t[0]}" class="${tab===t[0]?'on':''}">${t[1]}</button>`).join('')}</div>
   <div id="wb"></div></div></div>`;
  $$('[data-w]',root).forEach(b=>b.onclick=()=>{state.tab.ws=b.dataset.w;rerender();});
  const wb=$('#wb');
  const refresh=async(also)=>{C.ws=await loadWorkspace();if(also)await also();rerender();};

  if(tab==='home'){
    wb.innerHTML=`<div class="grid g4"><div class="kpi"><b class="num">${sup?W.listings.filter(l=>l.status==='ACTIVE').length:W.demands.filter(d=>d.status==='ACTIVE').length}</b><span>${sup?'Active listings':'Active demand'}</span></div>
      <div class="kpi"><b class="num">${openA}</b><span>Open ${sup?'lots':'requests'}</span></div><div class="kpi"><b class="num">${liveD}</b><span>Deals in progress</span></div><div class="kpi"><b class="num">${W.inbox.length}</b><span>Inquiries received</span></div></div>
     <div class="grid g2 sec"><div class="card"><h3>Company</h3><div class="sub">How other members see you.</div>
       <div class="stack gap-3"><div class="row between"><span class="mute">Verification</span>${co.verification==='VERIFIED'?'<span class="chip good">Identity and bank verified</span>':co.verification==='REJECTED'?'<span class="chip bad">Verification rejected</span>':'<span class="chip warn">Verification pending</span>'}</div>
       <div class="row between"><span class="mute">Trade role</span><span>${sup?'Supplier (exporter)':'Buyer (importer)'}</span></div><div class="row between"><span class="mute">Location</span><span>${esc(co.city)}, ${CO[co.country].n}</span></div><div class="row between"><span class="mute">Your role</span><span>${esc(co.role)}</span></div></div></div>
      <div class="card"><h3>Next steps</h3><div class="sub">What you can do now.</div><div class="stack gap-2">
       <a class="btn primary" href="#trade">${sup?'Plan a sale':'Plan a purchase'} in the trade pipeline</a>
       ${sup?`<a class="btn" href="#workspace" data-go="listings">Publish a price list</a><a class="btn" href="#workspace" data-go="certs">Add a certificate</a><a class="btn" href="#bidding" data-bid="rfq">Bid on buyer requests</a><a class="btn" href="#bidding" data-bid="lot">List a lot for auction</a>`
         :`<a class="btn" href="#workspace" data-go="demand">Post your monthly demand</a><a class="btn" href="#marketplace">Compare suppliers</a><a class="btn" href="#bidding" data-bid="rfq">Post a request for quotation</a><a class="btn" href="#bidding" data-bid="lot">Bid on supplier lots</a>`}
       <a class="btn" href="#finance" data-fin="escrow">Open the escrow ledger (${W.deals.length} deal${W.deals.length===1?'':'s'})</a></div></div></div>
     <div class="row sec"><button class="btn" id="so">Sign out</button><button class="btn ghost" id="soa">Sign out on all devices</button></div>`;
    $$('[data-go]',wb).forEach(a=>a.onclick=e=>{e.preventDefault();state.tab.ws=a.dataset.go;rerender();});
    $$('[data-bid]',wb).forEach(a=>a.onclick=()=>{state.tab.bid=a.dataset.bid;});
    $$('[data-fin]',wb).forEach(a=>a.onclick=()=>{state.tab.fin='escrow';});
    const out=async path=>{await post(path);ME.user=null;ME.company=null;ME.ws=null;toast('Signed out.');location.hash='overview';};
    $('#so').onclick=e=>act(e.target,()=>out('/auth/logout'));$('#soa').onclick=e=>act(e.target,()=>out('/auth/logout-all'));
  }

  if(tab==='listings'){
    wb.innerHTML=`<div class="card"><h3>Your price lists</h3><div class="sub">Public on the marketplace while active. Volume tiers are set automatically at 5× and 20× your minimum order.</div>
      ${W.listings.length?`<div class="tw"><table class="tbl"><thead><tr><th>Listing</th><th class="r">Price</th><th class="r">MOQ</th><th class="r">Lead</th><th>Status</th><th></th></tr></thead><tbody>${W.listings.map(l=>{const p=PM[l.pid];return `<tr><td><b>${p.name}</b><div class="dim mono fs-12">${l.id} · ${l.incoterm}</div></td><td class="r num">${money(l.price)}<span class="dim"> /${p.unit}</span></td><td class="r num">${fmt(l.moq)}</td><td class="r num">${l.lead}d</td><td>${l.status==='ACTIVE'?'<span class="chip good">Live</span>':'<span class="chip">Archived</span>'}</td><td class="r"><button class="btn sm" data-edit="${l.id}">Edit</button> <button class="btn sm ghost" data-arch="${l.id}">${l.status==='ACTIVE'?'Archive':'Restore'}</button></td></tr>`;}).join('')}</tbody></table></div>`:'<p class="mute">No listings yet.</p>'}</div>
     <div class="card sec"><h3>Add a listing</h3><div class="sub">Prices are in ${state.cur} and stored in USD.</div>${listingForm(null)}<div class="row mt-4"><button class="btn primary" id="xGo">Publish listing</button></div></div>`;
    $('#xP').onchange=e=>{const p=PM[e.target.value];$('#xPr').value=toCur(p.usd);$('#xM').value=p.moq;$('#xL').value=p.lead;$('#xC').value=p.moq*20;};
    $('#xGo').onclick=e=>act(e.target,async()=>{const j=await post('/listings',{productId:$('#xP').value,...readListing()});toast(`Listing ${j.id} is live on the marketplace.`);await refresh(loadMarket);});
    $$('[data-arch]',wb).forEach(b=>b.onclick=()=>act(b,async()=>{const l=W.listings.find(x=>x.id===b.dataset.arch);await patch('/listings/'+l.id,{status:l.status==='ACTIVE'?'ARCHIVED':'ACTIVE'});await refresh(loadMarket);}));
    $$('[data-edit]',wb).forEach(b=>b.onclick=()=>{const l=W.listings.find(x=>x.id===b.dataset.edit);
      openModal(`<div class="cap">${l.id}</div><h2 class="fs-24 mt-1 mb-4">Edit ${PM[l.pid].name}</h2>${listingForm(l)}<div class="row mt-4"><button class="btn primary" id="xSave">Save changes</button></div>`);
      $('#xSave').onclick=e=>act(e.target,async()=>{await patch('/listings/'+l.id,readListing());closeModal();toast('Listing updated.');await refresh(loadMarket);});});
  }

  if(tab==='demand'){
    wb.innerHTML=`<div class="card"><h3>Your demand</h3><div class="sub">Shown to suppliers on the marketplace's buyer-demand tab while active.</div>
      ${W.demands.length?`<div class="tw"><table class="tbl"><thead><tr><th>Product</th><th class="r">Per month</th><th class="r">Target</th><th>Payment</th><th>Status</th><th></th></tr></thead><tbody>${W.demands.map(d=>{const p=PM[d.pid];return `<tr><td><b>${p.name}</b><div class="dim mono fs-12">${d.id}</div></td><td class="r num">${fmt(d.monthly)} ${p.unit}</td><td class="r num">${money(d.target)}</td><td>${esc(d.pay)}</td><td>${d.status==='ACTIVE'?'<span class="chip good">Live</span>':'<span class="chip">Archived</span>'}</td><td class="r"><button class="btn sm" data-edit="${d.id}">Edit</button> <button class="btn sm ghost" data-arch="${d.id}">${d.status==='ACTIVE'?'Archive':'Restore'}</button></td></tr>`;}).join('')}</tbody></table></div>`:'<p class="mute">No demand posted yet.</p>'}</div>
     <div class="card sec"><h3>Post demand</h3><div class="sub">Tell suppliers what you buy each month.</div>${demandForm(null)}<div class="row mt-4"><button class="btn primary" id="yGo">Publish demand</button></div></div>`;
    $('#yP').onchange=e=>{const p=PM[e.target.value];$('#yQ').value=p.moq*4;$('#yT').value=toCur(p.usd*.95);};
    $('#yGo').onclick=e=>act(e.target,async()=>{const j=await post('/demands',{productId:$('#yP').value,...readDemand()});toast(`Demand ${j.id} is live.`);await refresh(loadMarket);});
    $$('[data-arch]',wb).forEach(b=>b.onclick=()=>act(b,async()=>{const d=W.demands.find(x=>x.id===b.dataset.arch);await patch('/demands/'+d.id,{status:d.status==='ACTIVE'?'ARCHIVED':'ACTIVE'});await refresh(loadMarket);}));
    $$('[data-edit]',wb).forEach(b=>b.onclick=()=>{const d=W.demands.find(x=>x.id===b.dataset.edit);
      openModal(`<div class="cap">${d.id}</div><h2 class="fs-24 mt-1 mb-4">Edit ${PM[d.pid].name} demand</h2>${demandForm(d)}<div class="row mt-4"><button class="btn primary" id="ySave">Save changes</button></div>`);
      $('#ySave').onclick=e=>act(e.target,async()=>{await patch('/demands/'+d.id,readDemand());closeModal();toast('Demand updated.');await refresh(loadMarket);});});
  }

  if(tab==='certs'){
    const vchip=c=>c.verification==='VERIFIED'?(c.status==='lapsed'?'<span class="chip bad">Lapsed</span>':c.status==='soon'?'<span class="chip warn">Renewal due</span>':'<span class="chip good">Verified</span>'):c.verification==='REJECTED'?'<span class="chip bad">Rejected</span>':'<span class="chip warn">Pending check</span>';
    const d=new Date(Date.now()+365*864e5).toISOString().slice(0,10);
    wb.innerHTML=`<div class="card"><h3>Your certificates</h3><div class="sub">Verified, unexpired certificates show as badges on your listings and count toward your trust score.</div>
      ${W.certificates.length?`<div class="tw"><table class="tbl"><thead><tr><th>Certificate</th><th>Number</th><th class="r">Expires</th><th>Status</th></tr></thead><tbody>${W.certificates.map(c=>`<tr><td><b>${esc(CM[c.certId].name)}</b><div class="dim fs-12">${esc(CM[c.certId].short)}</div></td><td class="mono fs-12">${esc(c.number)}</td><td class="r num">${dateS(new Date(c.expiresAt))}</td><td>${vchip(c)}</td></tr>`).join('')}</tbody></table></div>`:'<p class="mute">No certificates yet.</p>'}</div>
     <div class="card sec"><h3>Add a certificate</h3><div class="sub">The exchange checks the number with the issuer before the badge appears. File upload is not part of this MVP.</div>
      <div class="grid g3 gap-3"><label class="f">Standard<select id="cI">${opts(CERTS,'iso9001',c=>[c.id,c.name])}</select></label><label class="f">Certificate number<input id="cN" maxlength="60" placeholder="e.g. QMS-IN-10442"></label><label class="f">Expiry date<input id="cE" type="date" value="${d}"></label></div>
      <div class="row mt-4"><button class="btn primary" id="cGo">Submit for verification</button></div></div>`;
    $('#cGo').onclick=e=>act(e.target,async()=>{const j=await post('/certificates',{certId:$('#cI').value,number:$('#cN').value.trim(),expiresAt:$('#cE').value});toast(j.note);await refresh();});
  }

  if(tab==='auctions'){
    const st=a=>a.status==='AWARDED'?'<span class="chip good">Awarded</span>':a.status==='CANCELLED'?'<span class="chip">Cancelled</span>':a.end>Date.now()?'<span class="chip sea">Open</span>':'<span class="chip warn">Closed · award pending</span>';
    wb.innerHTML=`<div class="card"><div class="row between"><div><h3>Your ${sup?'lots':'requests'}</h3><div class="sub">${sup?'Forward auctions you listed.':'Reverse auctions you posted.'}</div></div><a class="btn primary" href="#bidding" id="toNew">${sup?'List a lot':'Post a request'}</a></div>
      ${W.auctions.length?`<div class="tw"><table class="tbl"><thead><tr><th>Auction</th><th class="r">Bids</th><th class="r">${sup?'Highest':'Lowest'}</th><th>Status</th></tr></thead><tbody>${W.auctions.map(a=>{hydrateAuction(a);const p=PM[a.pid];return `<tr class="click" data-a="${a.id}" data-k="${a.kind}"><td><b>${a.id}</b><div class="dim fs-12">${fmt(a.qty)} ${p.unit} ${p.name}</div></td><td class="r num">${a.bids.length}</td><td class="r num">${a.bids.length?money(a.best):'<span class="dim">No bids</span>'}</td><td>${st(a)}</td></tr>`;}).join('')}</tbody></table></div>`:'<p class="mute">Nothing posted yet.</p>'}</div>
     <div class="card sec"><h3>Your bids</h3><div class="sub">${sup?'Bids on buyer requests.':'Bids on supplier lots.'}</div>
      ${W.bids.length?`<div class="tw"><table class="tbl"><thead><tr><th>Auction</th><th class="r">Your price</th><th>Placed</th><th>Outcome</th></tr></thead><tbody>${W.bids.map(b=>{const p=PM[b.pid];return `<tr class="click" data-a="${b.auctionId}" data-k="${b.kind}"><td><b>${b.auctionId}</b><div class="dim fs-12">${fmt(b.qty)} ${p.unit} ${p.name}</div></td><td class="r num">${money(b.price)}</td><td class="dim">${dateS(new Date(b.at))}</td><td>${b.won?'<span class="chip good">Won</span>':b.status==='AWARDED'?'<span class="chip">Not selected</span>':b.status==='CANCELLED'?'<span class="chip">Cancelled</span>':'<span class="chip sea">Open</span>'}</td></tr>`;}).join('')}</tbody></table></div>`:'<p class="mute">No bids placed yet.</p>'}</div>`;
    $('#toNew').onclick=()=>{state.tab.bid=sup?'lot':'rfq';};
    $$('[data-a]',wb).forEach(r=>r.onclick=()=>{const k=r.dataset.k==='rfq'?'rfq':'lot';state.tab.bid=k;state.bidSel=state.bidSel||{};state.bidSel[k]=r.dataset.a;location.hash='bidding';});
  }

  if(tab==='inbox'){
    const item=(i,dir)=>{const lst=i.listing_id?SM[i.listing_id]:null,dm=i.demand_id?BUYERS.find(b=>b.id===i.demand_id):null,p=PM[(lst||dm||{}).pid];
      return `<div class="it" style="grid-template-columns:90px 1fr"><time>${dateS(new Date(i.created_at))}</time><div><b>${esc(dir==='in'?i.from_name:i.to_name)}</b> <span class="dim">${dir==='in'?esc(i.from_country):esc(i.to_country)}</span>${p?` · <span class="chip">${i.listing_id?'Quote request':'Offer'} · ${p.name}${i.quantity?' · '+fmt(i.quantity)+' '+p.unit:''}</span>`:''}<div class="mute mt-1">${esc(i.message)}</div>${dir==='in'?`<div class="dim mono fs-12 mt-1">Reply to ${esc(i.from_email)}</div>`:''}</div></div>`;};
    wb.innerHTML=`<div class="grid g2"><div class="card"><h3>Received</h3><div class="sub">${sup?'Quote requests from buyers.':'Offers from suppliers.'}</div><div class="feed mh-none">${W.inbox.map(i=>item(i,'in')).join('')||'<p class="mute">Nothing yet.</p>'}</div></div>
      <div class="card"><h3>Sent</h3><div class="sub">${sup?'Offers you sent to buyers.':'Quote requests you sent.'}</div><div class="feed mh-none">${W.sent.map(i=>item(i,'out')).join('')||'<p class="mute">Nothing yet.</p>'}</div></div></div>
     <p class="dim sec fs-12">Replies arrive by email at the address on the sender's account.</p>`;
  }

  if(tab==='admin'){
    if(!C.admin){wb.innerHTML=`${skeleton('Loading queue')}`;Promise.all([api('/admin/queue'),api('/admin/audit')]).then(([q,a])=>{C.admin={q,a};if(wb.isConnected)rerender();}).catch(e=>toast(e.message));return;}
    const {q,a}=C.admin;
    wb.innerHTML=`<div class="grid g2"><div class="card"><h3>Certificates to check (${q.certificates.length})</h3><div class="sub">Confirm the number and scope with the issuer's register before verifying.</div>
       ${q.certificates.length?`<div class="tw"><table class="tbl"><tbody>${q.certificates.map(c=>`<tr><td><b>${esc(c.name)}</b> <span class="dim">${c.country}</span><div class="dim fs-12">${esc(CM[c.cert_id].name)} · <span class="mono">${esc(c.number)}</span> · to ${dateS(new Date(c.expires_at))}</div></td><td class="r nowrap"><button class="btn sm" data-cv="${c.id}" data-d="VERIFIED">Verify</button> <button class="btn sm ghost" data-cv="${c.id}" data-d="REJECTED">Reject</button></td></tr>`).join('')}</tbody></table></div>`:'<p class="mute">Queue is empty.</p>'}</div>
      <div class="card"><h3>Companies to verify (${q.companies.length})</h3><div class="sub">Identity and bank checks happen outside this tool.</div>
       ${q.companies.length?`<div class="tw"><table class="tbl"><tbody>${q.companies.slice(0,30).map(c=>`<tr><td><b>${esc(c.name)}</b><div class="dim fs-12">${esc(c.city)}, ${c.country} · ${c.trade_role.toLowerCase()}</div></td><td class="r nowrap"><button class="btn sm" data-kv="${c.id}" data-d="VERIFIED">Verify</button> <button class="btn sm ghost" data-kv="${c.id}" data-d="REJECTED">Reject</button></td></tr>`).join('')}</tbody></table></div>`:'<p class="mute">Queue is empty.</p>'}</div></div>
     <div class="card sec"><h3>Audit log</h3><div class="sub">Latest 100 events.</div><div class="tw"><table class="tbl"><thead><tr><th>When</th><th>Actor</th><th>Action</th><th>Entity</th></tr></thead><tbody>${a.events.map(e=>`<tr><td class="dim mono fs-12">${new Date(e.created_at).toLocaleString('en-GB')}</td><td>${esc(e.actor||'system')}</td><td class="mono fs-12">${esc(e.action)}</td><td class="mono dim fs-12">${esc(e.entity)} ${esc(e.entity_id||'')}</td></tr>`).join('')}</tbody></table></div></div>`;
    $$('[data-cv]',wb).forEach(b=>b.onclick=()=>act(b,async()=>{await post('/admin/certificates/'+b.dataset.cv,{decision:b.dataset.d});C.admin=null;await loadMarket();rerender();}));
    $$('[data-kv]',wb).forEach(b=>b.onclick=()=>act(b,async()=>{await post('/admin/companies/'+b.dataset.kv,{decision:b.dataset.d});C.admin=null;await loadMarket();rerender();}));
  }
};

/* ---- src/boot.js ---- */
/* ============ BOOT ============ */
$('#cur').innerHTML=Object.keys(CUR).map(k=>`<option ${k===state.cur?'selected':''}>${k}</option>`).join('');
$('#cur').onchange=e=>{state.cur=e.target.value;rerender();};
(async function boot(){
  $('#view').innerHTML=`<div class="page"><div class="wrap">${skeleton('Loading the exchange')}</div></div>`;
  try{await Promise.all([loadSite(),loadMe(),loadMarket(),loadAuctions(),loadBanks()]);}
  catch(e){$('#view').innerHTML=`<div class="page"><div class="wrap"><div class="callout"><b>Could not load the exchange.</b> ${esc(e.message)}</div></div></div>`;return;}
  route();
})();
