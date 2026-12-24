/* Reference data: sample places, state densities, and general knowledge about each business.
   Prices are rough planning ranges, NOT live market data. The app labels them that way. */
(function (root) {
  'use strict';

  // Coordinates from OpenStreetMap (Nominatim).
  var PLACES = [
    { en: 'Padra', hi: 'पादरा', gu: 'પાદરા', district: 'Vadodara', state: 'Gujarat', lat: 22.24122, lon: 73.08553 },
    { en: 'Dabhoi', hi: 'डभोई', gu: 'ડભોઈ', district: 'Vadodara', state: 'Gujarat', lat: 22.13362, lon: 73.42010 },
    { en: 'Savli', hi: 'सावली', gu: 'સાવલી', district: 'Vadodara', state: 'Gujarat', lat: 22.56251, lon: 73.22310 },
    { en: 'Karjan', hi: 'करजण', gu: 'કરજણ', district: 'Vadodara', state: 'Gujarat', lat: 22.05231, lon: 73.12167 },
    { en: 'Waghodia', hi: 'वाघोडिया', gu: 'વાઘોડિયા', district: 'Vadodara', state: 'Gujarat', lat: 22.30433, lon: 73.40168 },
    { en: 'Bodeli', hi: 'बोडेली', gu: 'બોડેલી', district: 'Chhota Udaipur', state: 'Gujarat', lat: 22.26983, lon: 73.71614 },
    { en: 'Halol', hi: 'हालोल', gu: 'હાલોલ', district: 'Panchmahal', state: 'Gujarat', lat: 22.50585, lon: 73.47159 },
    { en: 'Borsad', hi: 'बोरसद', gu: 'બોરસદ', district: 'Anand', state: 'Gujarat', lat: 22.40940, lon: 72.90525 }
  ];

  // People per sq km, Census of India 2011, state averages (Telangana approximated from the bifurcated state).
  var DENSITY = {
    'Gujarat': 308, 'Maharashtra': 365, 'Rajasthan': 200, 'Madhya Pradesh': 236, 'Uttar Pradesh': 829, 'Bihar': 1106,
    'West Bengal': 1028, 'Kerala': 860, 'Tamil Nadu': 555, 'Karnataka': 319, 'Andhra Pradesh': 308, 'Telangana': 312,
    'Odisha': 270, 'Punjab': 551, 'Haryana': 573, 'Jharkhand': 414, 'Chhattisgarh': 189, 'Assam': 398,
    'Uttarakhand': 189, 'Himachal Pradesh': 123, 'Goa': 394, 'Tripura': 350, 'Meghalaya': 132, 'Manipur': 128,
    'Nagaland': 119, 'Sikkim': 86, 'Mizoram': 52, 'Arunachal Pradesh': 17
  };
  var INDIA_DENSITY = 382, HOUSEHOLD = 4.9;

  var BUSINESSES = [
    { id: 'dairy', icon: '🐄', osm: ['shop=dairy', 'craft=dairy', 'landuse=farmyard'],
      words: ['dairy', 'milk', 'cow', 'buffalo', 'डेयरी', 'डेरी', 'दूध', 'गाय', 'भैंस', 'ડેરી', 'દૂધ', 'ગાય', 'ભેંસ'],
      en: { name: 'Dairy', channel: 'milk cooperative, tea stalls, homes', niche: ['Home delivery of fresh milk on monthly payment', 'Paneer, ghee and buttermilk for weddings and festivals'], risk: ['Animal illness or a drop in milk yield in summer', 'Rising fodder prices and dependence on one milk buyer'], price: 'Milk ₹50–70 per litre; paneer ₹320–420 per kg' },
      hi: { name: 'डेयरी', channel: 'दूध सहकारी समिति, चाय की दुकानें, घर', niche: ['महीने के भुगतान पर ताज़े दूध की घर पहुँच सेवा', 'शादी और त्योहारों के लिए पनीर, घी और छाछ'], risk: ['पशु की बीमारी या गर्मी में दूध कम होना', 'चारे के बढ़ते दाम और एक ही खरीदार पर निर्भरता'], price: 'दूध ₹50–70 प्रति लीटर; पनीर ₹320–420 प्रति किलो' },
      gu: { name: 'ડેરી', channel: 'દૂધ મંડળી, ચાની લારીઓ, ઘરો', niche: ['માસિક ચુકવણી પર તાજા દૂધની ઘરે ડિલિવરી', 'લગ્ન અને તહેવારો માટે પનીર, ઘી અને છાશ'], risk: ['પશુની બીમારી અથવા ઉનાળામાં દૂધ ઘટવું', 'ઘાસચારાના વધતા ભાવ અને એક જ ખરીદદાર પર આધાર'], price: 'દૂધ ₹50–70 પ્રતિ લિટર; પનીર ₹320–420 પ્રતિ કિલો' } },
    { id: 'grocery', icon: '🛒', osm: ['shop=convenience', 'shop=general', 'shop=supermarket', 'shop=grocery'],
      words: ['grocery', 'kirana', 'retail', 'provision', 'general store', 'किराना', 'राशन', 'दुकान', 'કરિયાણા', 'કરિયાણું', 'દુકાન'],
      en: { name: 'Grocery shop', channel: 'walk-in customers, phone orders', niche: ['Early morning and late evening opening hours', 'Phone orders with delivery to nearby hamlets'], risk: ['Too much credit given to customers', 'Expired stock and competition from larger shops'], price: 'Usual margin 8–15% on packed goods, more on loose items' },
      hi: { name: 'किराना दुकान', channel: 'दुकान पर आने वाले ग्राहक, फोन ऑर्डर', niche: ['सुबह जल्दी और देर शाम तक दुकान खुली रखना', 'फोन पर ऑर्डर और पास की बस्तियों में डिलीवरी'], risk: ['ग्राहकों को ज़्यादा उधार देना', 'खराब होता माल और बड़ी दुकानों से मुकाबला'], price: 'पैक सामान पर आम तौर पर 8–15% मुनाफ़ा, खुले सामान पर ज़्यादा' },
      gu: { name: 'કરિયાણાની દુકાન', channel: 'દુકાને આવતા ગ્રાહકો, ફોન ઓર્ડર', niche: ['વહેલી સવારે અને મોડી સાંજ સુધી દુકાન ખુલ્લી રાખવી', 'ફોન પર ઓર્ડર અને નજીકના ફળિયામાં ડિલિવરી'], risk: ['ગ્રાહકોને વધારે ઉધાર આપવું', 'બગડતો માલ અને મોટી દુકાનોની હરીફાઈ'], price: 'પેક માલ પર સામાન્ય રીતે 8–15% નફો, છૂટક માલ પર વધારે' } },
    { id: 'tailoring', icon: '🧵', osm: ['shop=tailor', 'craft=tailor', 'craft=dressmaker', 'shop=clothes', 'shop=fabric'],
      words: ['tailor', 'tailoring', 'textile', 'stitching', 'sewing', 'clothes', 'garment', 'सिलाई', 'दर्जी', 'कपड़', 'સિલાઈ', 'દરજી', 'કપડાં'],
      en: { name: 'Tailoring and clothes', channel: 'local homes, schools, clothes shops', niche: ['School uniforms ordered in bulk before June', 'Blouse and festival wear with a fixed delivery date'], risk: ['Work is low outside wedding and festival months', 'Cheap ready-made clothes'], price: 'Blouse ₹150–400; school uniform set ₹350–600' },
      hi: { name: 'सिलाई और कपड़े', channel: 'आसपास के घर, स्कूल, कपड़े की दुकानें', niche: ['जून से पहले स्कूल यूनिफ़ॉर्म के थोक ऑर्डर', 'तय तारीख पर ब्लाउज़ और त्योहार के कपड़े'], risk: ['शादी और त्योहार के अलावा कम काम', 'सस्ते रेडीमेड कपड़े'], price: 'ब्लाउज़ ₹150–400; स्कूल यूनिफ़ॉर्म ₹350–600' },
      gu: { name: 'સિલાઈ અને કપડાં', channel: 'આસપાસનાં ઘરો, શાળાઓ, કપડાંની દુકાનો', niche: ['જૂન પહેલાં શાળાના યુનિફોર્મના જથ્થાબંધ ઓર્ડર', 'નક્કી તારીખે બ્લાઉઝ અને તહેવારનાં કપડાં'], risk: ['લગ્ન અને તહેવાર સિવાય ઓછું કામ', 'સસ્તાં તૈયાર કપડાં'], price: 'બ્લાઉઝ ₹150–400; શાળાનો યુનિફોર્મ ₹350–600' } },
    { id: 'poultry', icon: '🐔', osm: ['shop=butcher', 'shop=poultry'],
      words: ['poultry', 'chicken', 'egg', 'hen', 'मुर्गी', 'अंडा', 'अंडे', 'पोल्ट्री', 'મરઘાં', 'મરઘી', 'ઈંડા', 'પોલ્ટ્રી'],
      en: { name: 'Poultry', channel: 'egg shops, food stalls, weekly market', niche: ['Local-breed eggs sold at a higher price', 'Regular egg supply to food stalls'], risk: ['Bird disease can wipe out a batch', 'Feed prices and fast-changing selling rates'], price: 'Eggs ₹6–8 each; local-breed eggs ₹12–18 each' },
      hi: { name: 'मुर्गी पालन', channel: 'अंडे की दुकानें, खाने के ठेले, साप्ताहिक बाज़ार', niche: ['देसी अंडे ऊँचे दाम पर बेचना', 'खाने के ठेलों को रोज़ अंडे की सप्लाई'], risk: ['बीमारी से पूरा बैच नष्ट हो सकता है', 'दाने के दाम और तेज़ी से बदलते भाव'], price: 'अंडा ₹6–8; देसी अंडा ₹12–18' },
      gu: { name: 'મરઘાં ઉછેર', channel: 'ઈંડાની દુકાનો, ખાણીપીણીની લારીઓ, અઠવાડિક બજાર', niche: ['દેશી ઈંડા ઊંચા ભાવે વેચવા', 'ખાણીપીણીની લારીઓને રોજ ઈંડાનો પુરવઠો'], risk: ['રોગથી આખો બેચ નાશ પામી શકે', 'દાણાના ભાવ અને ઝડપથી બદલાતા વેચાણ ભાવ'], price: 'ઈંડું ₹6–8; દેશી ઈંડું ₹12–18' } },
    { id: 'food', icon: '🍲', osm: ['amenity=restaurant', 'amenity=fast_food', 'amenity=cafe'],
      words: ['food', 'tea', 'snack', 'tiffin', 'hotel', 'restaurant', 'नाश्ता', 'चाय', 'खाना', 'टिफिन', 'ढाबा', 'નાસ્તો', 'નાસ્તા', 'ચાની', 'ટિફિન', 'ખાણી'],
      en: { name: 'Snacks and tiffin', channel: 'bus stand, offices, schools', niche: ['Monthly tiffin for workers and students', 'Clean packed snacks for travellers'], risk: ['Food spoilage and hygiene complaints', 'Gas and oil price rises'], price: 'Tea ₹10–15; snack plate ₹25–50; tiffin ₹70–110' },
      hi: { name: 'नाश्ता और टिफिन', channel: 'बस स्टैंड, दफ़्तर, स्कूल', niche: ['कामगारों और छात्रों के लिए मासिक टिफिन', 'यात्रियों के लिए साफ़ पैक नाश्ता'], risk: ['खाना खराब होना और सफ़ाई की शिकायत', 'गैस और तेल के बढ़ते दाम'], price: 'चाय ₹10–15; नाश्ता ₹25–50; टिफिन ₹70–110' },
      gu: { name: 'નાસ્તો અને ટિફિન', channel: 'બસ સ્ટેન્ડ, ઓફિસો, શાળાઓ', niche: ['કામદારો અને વિદ્યાર્થીઓ માટે માસિક ટિફિન', 'મુસાફરો માટે ચોખ્ખો પેક નાસ્તો'], risk: ['ખોરાક બગડવો અને સ્વચ્છતાની ફરિયાદ', 'ગેસ અને તેલના વધતા ભાવ'], price: 'ચા ₹10–15; નાસ્તો ₹25–50; ટિફિન ₹70–110' } },
    { id: 'repair', icon: '🔧', osm: ['shop=mobile_phone', 'shop=electronics', 'shop=motorcycle_repair', 'shop=motorcycle', 'shop=car_repair'],
      words: ['repair', 'repairing', 'mobile', 'garage', 'mechanic', 'electronics', 'मरम्मत', 'मोबाइल', 'रिपेयर', 'गैराज', 'રિપેર', 'મોબાઈલ', 'મોબાઇલ', 'ગેરેજ'],
      en: { name: 'Mobile and vehicle repair', channel: 'walk-in customers, farmers, dealers', niche: ['Doorstep repair of pumps and two-wheelers', 'Same-day phone repair with a written guarantee'], risk: ['Spare parts are costly or arrive late', 'New models need new tools and training'], price: 'Phone screen change ₹800–2,500; two-wheeler service ₹300–700' },
      hi: { name: 'मोबाइल और वाहन मरम्मत', channel: 'दुकान पर आने वाले ग्राहक, किसान, डीलर', niche: ['पंप और दोपहिया की घर पर मरम्मत', 'लिखित गारंटी के साथ उसी दिन फोन मरम्मत'], risk: ['पुर्ज़े महँगे या देर से मिलना', 'नए मॉडल के लिए नए औज़ार और प्रशिक्षण'], price: 'फोन स्क्रीन बदलना ₹800–2,500; दोपहिया सर्विस ₹300–700' },
      gu: { name: 'મોબાઈલ અને વાહન રિપેરિંગ', channel: 'દુકાને આવતા ગ્રાહકો, ખેડૂતો, ડીલરો', niche: ['પંપ અને ટુ-વ્હીલરનું ઘરે જઈને રિપેરિંગ', 'લેખિત ગેરંટી સાથે તે જ દિવસે ફોન રિપેરિંગ'], risk: ['સ્પેરપાર્ટ્સ મોંઘા અથવા મોડા મળવા', 'નવા મોડલ માટે નવાં સાધનો અને તાલીમ'], price: 'ફોન સ્ક્રીન બદલવી ₹800–2,500; ટુ-વ્હીલર સર્વિસ ₹300–700' } },
    { id: 'beauty', icon: '💇', osm: ['shop=hairdresser', 'shop=beauty', 'shop=cosmetics'],
      words: ['beauty', 'parlour', 'parlor', 'salon', 'hair', 'ब्यूटी', 'पार्लर', 'सैलून', 'બ્યુટી', 'પાર્લર', 'સલૂન'],
      en: { name: 'Beauty parlour', channel: 'walk-in customers, wedding bookings', niche: ['Bridal packages booked in advance', 'Home visits for women and older people'], risk: ['Income falls outside the wedding season', 'Skin reactions from poor quality products'], price: 'Haircut ₹60–200; bridal package ₹2,500–8,000' },
      hi: { name: 'ब्यूटी पार्लर', channel: 'पार्लर में आने वाले ग्राहक, शादी की बुकिंग', niche: ['पहले से बुक होने वाले दुल्हन पैकेज', 'महिलाओं और बुज़ुर्गों के लिए घर पर सेवा'], risk: ['शादी के मौसम के बाद कम आमदनी', 'घटिया सामान से त्वचा की समस्या'], price: 'बाल कटाई ₹60–200; दुल्हन पैकेज ₹2,500–8,000' },
      gu: { name: 'બ્યુટી પાર્લર', channel: 'પાર્લરમાં આવતા ગ્રાહકો, લગ્નનાં બુકિંગ', niche: ['અગાઉથી બુક થતાં દુલ્હન પેકેજ', 'મહિલાઓ અને વડીલો માટે ઘરે સેવા'], risk: ['લગ્નની સિઝન સિવાય ઓછી આવક', 'હલકી ગુણવત્તાના સામાનથી ત્વચાની તકલીફ'], price: 'હેરકટ ₹60–200; દુલ્હન પેકેજ ₹2,500–8,000' } },
    { id: 'handicraft', icon: '🏺', osm: ['shop=craft', 'shop=pottery', 'craft=handicraft', 'craft=pottery', 'shop=gift'],
      words: ['handicraft', 'craft', 'pottery', 'weaving', 'bamboo', 'हस्तशिल्प', 'मिट्टी', 'बुनाई', 'હસ્તકલા', 'માટીકામ', 'વણાટ'],
      en: { name: 'Handicrafts', channel: 'fairs, city shops, online marketplaces', niche: ['Festival gift sets for city buyers', 'Custom orders for hotels and event decorators'], risk: ['Sales depend on fairs and festivals', 'Middlemen keep most of the margin'], price: 'Small items ₹80–300; gift sets ₹400–1,200' },
      hi: { name: 'हस्तशिल्प', channel: 'मेले, शहर की दुकानें, ऑनलाइन बाज़ार', niche: ['शहरी ग्राहकों के लिए त्योहार के उपहार सेट', 'होटल और सजावट वालों के लिए खास ऑर्डर'], risk: ['बिक्री मेलों और त्योहारों पर निर्भर', 'ज़्यादातर मुनाफ़ा बिचौलिए रख लेते हैं'], price: 'छोटी वस्तुएँ ₹80–300; उपहार सेट ₹400–1,200' },
      gu: { name: 'હસ્તકલા', channel: 'મેળા, શહેરની દુકાનો, ઓનલાઈન બજાર', niche: ['શહેરના ગ્રાહકો માટે તહેવારના ગિફ્ટ સેટ', 'હોટલ અને ડેકોરેટરો માટે ખાસ ઓર્ડર'], risk: ['વેચાણ મેળા અને તહેવારો પર આધારિત', 'મોટાભાગનો નફો વચેટિયાઓ રાખી લે છે'], price: 'નાની વસ્તુઓ ₹80–300; ગિફ્ટ સેટ ₹400–1,200' } }
  ];

  function reach(state) {
    var known = DENSITY.hasOwnProperty(state), d = known ? DENSITY[state] : INDIA_DENSITY;
    function at(km) {
      var people = Math.round(Math.PI * km * km * d / 100) * 100;
      return { people: people, homes: Math.round(people / HOUSEHOLD / 100) * 100 };
    }
    return { density: d, area: known ? state : 'India', r5: at(5), r10: at(10) };
  }

  var api = { PLACES: PLACES, BUSINESSES: BUSINESSES, reach: reach,
    business: function (id) { return BUSINESSES.filter(function (b) { return b.id === id; })[0]; } };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Data = api;
})(typeof window !== 'undefined' ? window : globalThis);
