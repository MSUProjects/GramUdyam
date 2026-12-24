/* Interface text in English, Hindi and Gujarati. {x} marks a value filled in by the app. */
(function (root) {
  'use strict';
  var T = {
    en: {
      tagline: 'Business and loan guide for villages', settings: 'AI settings', print: 'Print or save PDF',
      hero: 'What can your savings start?', heroSub: 'Tell us your village, your business idea and your savings. You get a local business report, the right loan scheme and every repayment.',
      sayIt: 'Say it or type it', sayPlaceholder: 'I have 1 lakh and want to start a dairy in Padra', speak: 'Speak', listening: 'Listening…', fill: 'Fill the form', reading: 'Reading…',
      place: 'Village, block or town', placeHint: 'For example Padra, Vadodara', savings: 'Your savings (₹)', business: 'Business', known: 'Similar businesses you know nearby (optional)', make: 'Make my plan', making: 'Making your plan…',
      checkForm: 'Please check the form, then press “Make my plan”.', partial: 'Some details are missing. Please fill them in below.',
      errPlace: 'Enter a village, block or town.', errPlaceNotFound: 'We could not find this place. Check the spelling or add the district.', errPlaceNet: 'Place search is not reachable. Try one of the listed sample places.', errSavings: 'Enter your savings as an amount above zero.', errMic: 'Voice input did not work. Use Chrome and allow the microphone, or type instead.',
      loanTitle: 'Your loan', youPut: 'You put in', loanGives: 'Loan', project: 'Total project cost', scheme: 'Scheme', micro: 'Micro Finance Scheme', term: 'Term Loan Scheme', rate: '{x}% interest per year', tenure: '{y} years, {q} quarterly payments', morRule: 'First {m} months: pay interest only',
      firstPay: 'Each quarter in the first {m} months', thenPay: 'Each quarter after that', perMonth: 'Set aside per month after that', totalInt: 'Total interest',
      noteCap: 'The scheme limits this loan to {x}.', noteShort: 'You need {x} more of your own money to reach this project cost.', noteOver: 'The largest project allowed is {x}, so {y} of your savings is left over.',
      noteMor: 'We assume interest is paid during the starting (moratorium) period and the loan amount is repaid after it. Confirm this with the lending agency.',
      chartTitle: 'Payment each quarter', principal: 'Loan amount repaid', interest: 'Interest', quarter: 'Quarter', payment: 'Payment', balance: 'Loan left', table: 'See every payment', starting: 'Starting period',
      budget: 'How to use the money', equipment: 'Equipment and setup', working: 'Working capital (3 months)', reserve: 'Emergency reserve', operating: 'Running cost per month', budgetNote: 'Planning assumption: 70% setup, 20% working capital, 10% reserve. Change it to match real quotations.',
      reportTitle: 'Will it work in {x}?', byAI: 'Written by Gemini AI ({x})', byOffline: 'Offline mode: built-in advice, no AI used',
      reach: 'Market reach', people: 'people', homes: 'homes', within: 'Within {x} km', channels: 'Where to sell', reachNote: 'Estimate from the average population density of {x} (Census 2011), not a count of these villages.',
      opp: 'Opportunities', swot: 'SWOT', s: 'Strengths', w: 'Weaknesses', o: 'Opportunities', t: 'Threats', threats: 'Risks to plan for', comp: 'Competitors', price: 'Prices', priceNote: 'Rough planning ranges, not live market rates. Check them at your nearest market.', next: 'What to do next',
      compFound: '{a} within 5 km, {b} within 10 km on OpenStreetMap', compUser: 'You know of {x} nearby', compNone: 'Competitor data is not available right now. Visit the area and count similar businesses.', compNote: 'Many village shops are missing from OpenStreetMap, so the real number is probably higher.',
      map: 'Map', mapNote: 'Circles show 5 km and 10 km. Dots are similar businesses.', listen: 'Listen to the summary', stop: 'Stop',
      chat: 'Ask a question', chatHint: 'What if I save 2 lakh instead?', send: 'Ask', thinking: 'Thinking…', chatOff: 'Questions need Gemini AI. Add a key in AI settings and check your internet connection.', chatNote: 'AI can be wrong. Loan figures above come from the calculator, not the AI.', changeInput: 'Change details',
      keyTitle: 'AI settings', keyText: 'Paste a Gemini API key from Google AI Studio. It stays in this browser and is sent only to Google. Without a key the app works in offline mode.', keyLabel: 'Gemini API key', save: 'Save', remove: 'Remove key', close: 'Close', saved: 'Key saved.', removed: 'Key removed.',
      sumOff: 'With {s} of savings you can plan a {b} business in {p} costing {c}. The {n} can lend {l}. Before you borrow, make sure the business can earn at least {m} a month after costs.',
      reachOff: 'About {h} homes are within 5 km, so start with those customers before going further.', compLow: 'There seem to be few similar businesses. Check whether that means open demand or no demand.', compHigh: 'There are several similar businesses, so you need a clear reason for customers to choose you.',
      sOff: ['Only about 10% of the cost comes from you', 'Interest is lower than most private loans'], wOff: ['First-time owner with limited records', 'Repayments start soon after setup'],
      steps: ['Ask 20 nearby homes what they buy now and what they pay', 'Get written prices from two equipment suppliers', 'Confirm your eligibility and repayment terms with the State Channelizing Agency']
    },
    hi: {
      tagline: 'गाँव के लिए व्यापार और लोन गाइड', settings: 'AI सेटिंग', print: 'प्रिंट या PDF सेव करें',
      hero: 'आपकी बचत से क्या शुरू हो सकता है?', heroSub: 'अपना गाँव, व्यापार का विचार और बचत बताइए। आपको स्थानीय व्यापार रिपोर्ट, सही लोन योजना और हर किस्त की जानकारी मिलेगी।',
      sayIt: 'बोलिए या लिखिए', sayPlaceholder: 'मेरे पास 1 लाख रुपये हैं और पादरा में डेयरी शुरू करनी है', speak: 'बोलें', listening: 'सुन रहे हैं…', fill: 'फ़ॉर्म भरें', reading: 'पढ़ रहे हैं…',
      place: 'गाँव, ब्लॉक या शहर', placeHint: 'जैसे पादरा, वडोदरा', savings: 'आपकी बचत (₹)', business: 'व्यापार', known: 'आसपास ऐसे कितने व्यापार हैं (वैकल्पिक)', make: 'मेरी योजना बनाएँ', making: 'योजना बन रही है…',
      checkForm: 'फ़ॉर्म जाँचें, फिर “मेरी योजना बनाएँ” दबाएँ।', partial: 'कुछ जानकारी नहीं मिली। नीचे भरें।',
      errPlace: 'गाँव, ब्लॉक या शहर लिखें।', errPlaceNotFound: 'यह जगह नहीं मिली। वर्तनी जाँचें या ज़िला भी लिखें।', errPlaceNet: 'जगह की खोज अभी नहीं चल रही। सूची में से कोई जगह चुनें।', errSavings: 'शून्य से ज़्यादा बचत लिखें।', errMic: 'आवाज़ नहीं चली। Chrome में माइक्रोफ़ोन की अनुमति दें या लिखें।',
      loanTitle: 'आपका लोन', youPut: 'आपका पैसा', loanGives: 'लोन', project: 'कुल परियोजना लागत', scheme: 'योजना', micro: 'माइक्रो फ़ाइनेंस योजना', term: 'टर्म लोन योजना', rate: '{x}% सालाना ब्याज', tenure: '{y} साल, {q} तिमाही किस्तें', morRule: 'पहले {m} महीने: सिर्फ़ ब्याज दें',
      firstPay: 'पहले {m} महीनों में हर तिमाही', thenPay: 'उसके बाद हर तिमाही', perMonth: 'उसके बाद हर महीने अलग रखें', totalInt: 'कुल ब्याज',
      noteCap: 'इस योजना में लोन की सीमा {x} है।', noteShort: 'इस लागत के लिए आपको अपने {x} और चाहिए।', noteOver: 'सबसे बड़ी परियोजना {x} की हो सकती है, इसलिए आपकी {y} बचत बच जाएगी।',
      noteMor: 'हमने माना है कि शुरुआती (मोरेटोरियम) समय में ब्याज दिया जाएगा और मूलधन उसके बाद। लोन एजेंसी से पक्का करें।',
      chartTitle: 'हर तिमाही का भुगतान', principal: 'मूलधन', interest: 'ब्याज', quarter: 'तिमाही', payment: 'भुगतान', balance: 'बाकी लोन', table: 'हर भुगतान देखें', starting: 'शुरुआती समय',
      budget: 'पैसा कैसे लगाएँ', equipment: 'मशीन और शुरुआत', working: 'कार्यशील पूँजी (3 महीने)', reserve: 'आपात बचत', operating: 'हर महीने का खर्च', budgetNote: 'यह अनुमान है: 70% शुरुआत, 20% कार्यशील पूँजी, 10% बचत। असली कोटेशन के हिसाब से बदलें।',
      reportTitle: '{x} में यह चलेगा?', byAI: 'Gemini AI ने लिखा ({x})', byOffline: 'ऑफ़लाइन मोड: पहले से बनी सलाह, AI नहीं',
      reach: 'बाज़ार की पहुँच', people: 'लोग', homes: 'घर', within: '{x} किमी के अंदर', channels: 'कहाँ बेचें', reachNote: '{x} की औसत जनसंख्या घनत्व (जनगणना 2011) से अनुमान, इन गाँवों की गिनती नहीं।',
      opp: 'मौके', swot: 'SWOT', s: 'ताकत', w: 'कमज़ोरी', o: 'मौके', t: 'खतरे', threats: 'इन जोखिमों की तैयारी करें', comp: 'प्रतियोगी', price: 'दाम', priceNote: 'मोटे अनुमान हैं, आज के बाज़ार भाव नहीं। पास के बाज़ार में जाँचें।', next: 'अब क्या करें',
      compFound: 'OpenStreetMap पर 5 किमी में {a}, 10 किमी में {b}', compUser: 'आपकी जानकारी में आसपास {x}', compNone: 'प्रतियोगियों की जानकारी अभी नहीं मिली। इलाके में जाकर ऐसे व्यापार गिनें।', compNote: 'गाँव की कई दुकानें OpenStreetMap पर नहीं हैं, इसलिए असली संख्या शायद ज़्यादा है।',
      map: 'नक्शा', mapNote: 'घेरे 5 और 10 किमी दिखाते हैं। बिंदु ऐसे ही व्यापार हैं।', listen: 'सारांश सुनें', stop: 'रोकें',
      chat: 'सवाल पूछें', chatHint: 'अगर मैं 2 लाख बचाऊँ तो?', send: 'पूछें', thinking: 'सोच रहे हैं…', chatOff: 'सवाल के लिए Gemini AI चाहिए। AI सेटिंग में key डालें और इंटरनेट जाँचें।', chatNote: 'AI गलत हो सकता है। ऊपर के लोन आँकड़े कैलकुलेटर से हैं, AI से नहीं।', changeInput: 'जानकारी बदलें',
      keyTitle: 'AI सेटिंग', keyText: 'Google AI Studio की Gemini API key डालें। यह इसी ब्राउज़र में रहती है और सिर्फ़ Google को भेजी जाती है। Key के बिना ऐप ऑफ़लाइन मोड में चलता है।', keyLabel: 'Gemini API key', save: 'सेव करें', remove: 'Key हटाएँ', close: 'बंद करें', saved: 'Key सेव हो गई।', removed: 'Key हटा दी गई।',
      sumOff: '{s} की बचत से आप {p} में {c} लागत का {b} व्यापार सोच सकते हैं। {n} से {l} का लोन मिल सकता है। लोन लेने से पहले देखें कि खर्च के बाद महीने में कम से कम {m} की कमाई हो।',
      reachOff: '5 किमी में लगभग {h} घर हैं, इसलिए पहले इन्हीं ग्राहकों से शुरू करें।', compLow: 'ऐसे व्यापार कम दिख रहे हैं। जाँचें कि माँग खाली है या माँग ही नहीं है।', compHigh: 'ऐसे कई व्यापार हैं, इसलिए ग्राहक आपको क्यों चुनें, यह साफ़ होना चाहिए।',
      sOff: ['लागत का सिर्फ़ लगभग 10% आपको देना है', 'ब्याज ज़्यादातर निजी लोन से कम है'], wOff: ['पहली बार का व्यापार, हिसाब का कम अनुभव', 'शुरुआत के जल्दी बाद किस्तें चालू'],
      steps: ['पास के 20 घरों से पूछें कि वे अभी क्या और कितने में खरीदते हैं', 'दो सप्लायरों से लिखित दाम लें', 'राज्य चैनलाइज़िंग एजेंसी से पात्रता और किस्त की शर्तें पक्की करें']
    },
    gu: {
      tagline: 'ગામ માટે ધંધા અને લોનની માર્ગદર્શિકા', settings: 'AI સેટિંગ', print: 'પ્રિન્ટ કે PDF સેવ કરો',
      hero: 'તમારી બચતથી શું શરૂ થઈ શકે?', heroSub: 'તમારું ગામ, ધંધાનો વિચાર અને બચત જણાવો. તમને સ્થાનિક ધંધાનો રિપોર્ટ, યોગ્ય લોન યોજના અને દરેક હપ્તાની માહિતી મળશે.',
      sayIt: 'બોલો અથવા લખો', sayPlaceholder: 'મારી પાસે 1 લાખ રૂપિયા છે અને પાદરામાં ડેરી શરૂ કરવી છે', speak: 'બોલો', listening: 'સાંભળીએ છીએ…', fill: 'ફોર્મ ભરો', reading: 'વાંચીએ છીએ…',
      place: 'ગામ, બ્લોક કે શહેર', placeHint: 'જેમ કે પાદરા, વડોદરા', savings: 'તમારી બચત (₹)', business: 'ધંધો', known: 'નજીકમાં આવા કેટલા ધંધા છે (વૈકલ્પિક)', make: 'મારી યોજના બનાવો', making: 'યોજના બની રહી છે…',
      checkForm: 'ફોર્મ તપાસો, પછી “મારી યોજના બનાવો” દબાવો.', partial: 'થોડી માહિતી મળી નથી. નીચે ભરો.',
      errPlace: 'ગામ, બ્લોક કે શહેર લખો.', errPlaceNotFound: 'આ જગ્યા મળી નથી. જોડણી તપાસો અથવા જિલ્લો પણ લખો.', errPlaceNet: 'જગ્યાની શોધ અત્યારે ચાલતી નથી. યાદીમાંથી જગ્યા પસંદ કરો.', errSavings: 'શૂન્યથી વધુ બચત લખો.', errMic: 'અવાજ ચાલ્યો નહીં. Chrome માં માઇક્રોફોનની મંજૂરી આપો અથવા લખો.',
      loanTitle: 'તમારી લોન', youPut: 'તમારા પૈસા', loanGives: 'લોન', project: 'કુલ પ્રોજેક્ટ ખર્ચ', scheme: 'યોજના', micro: 'માઇક્રો ફાઇનાન્સ યોજના', term: 'ટર્મ લોન યોજના', rate: '{x}% વાર્ષિક વ્યાજ', tenure: '{y} વર્ષ, {q} ત્રિમાસિક હપ્તા', morRule: 'પહેલા {m} મહિના: ફક્ત વ્યાજ ભરો',
      firstPay: 'પહેલા {m} મહિનામાં દર ત્રિમાસે', thenPay: 'ત્યાર પછી દર ત્રિમાસે', perMonth: 'ત્યાર પછી દર મહિને અલગ રાખો', totalInt: 'કુલ વ્યાજ',
      noteCap: 'આ યોજનામાં લોનની મર્યાદા {x} છે.', noteShort: 'આ ખર્ચ માટે તમારે પોતાના {x} વધુ જોઈશે.', noteOver: 'સૌથી મોટો પ્રોજેક્ટ {x} નો હોઈ શકે, તેથી તમારી {y} બચત બાકી રહેશે.',
      noteMor: 'અમે માન્યું છે કે શરૂઆતના (મોરેટોરિયમ) સમયમાં વ્યાજ ભરાશે અને મુદ્દલ પછી. લોન એજન્સી પાસે ખાતરી કરો.',
      chartTitle: 'દર ત્રિમાસની ચુકવણી', principal: 'મુદ્દલ', interest: 'વ્યાજ', quarter: 'ત્રિમાસ', payment: 'ચુકવણી', balance: 'બાકી લોન', table: 'દરેક ચુકવણી જુઓ', starting: 'શરૂઆતનો સમય',
      budget: 'પૈસા કેવી રીતે વાપરવા', equipment: 'સાધનો અને શરૂઆત', working: 'કાર્યકારી મૂડી (3 મહિના)', reserve: 'ઇમરજન્સી બચત', operating: 'દર મહિનાનો ખર્ચ', budgetNote: 'આ અંદાજ છે: 70% શરૂઆત, 20% કાર્યકારી મૂડી, 10% બચત. સાચા ક્વોટેશન પ્રમાણે બદલો.',
      reportTitle: '{x}માં આ ચાલશે?', byAI: 'Gemini AI એ લખ્યું ({x})', byOffline: 'ઓફલાઇન મોડ: તૈયાર સલાહ, AI નહીં',
      reach: 'બજારની પહોંચ', people: 'લોકો', homes: 'ઘરો', within: '{x} કિમીની અંદર', channels: 'ક્યાં વેચવું', reachNote: '{x} ની સરેરાશ વસ્તી ગીચતા (વસ્તી ગણતરી 2011) પરથી અંદાજ, આ ગામોની ગણતરી નહીં.',
      opp: 'તકો', swot: 'SWOT', s: 'તાકાત', w: 'નબળાઈ', o: 'તકો', t: 'જોખમો', threats: 'આ જોખમોની તૈયારી કરો', comp: 'હરીફો', price: 'ભાવ', priceNote: 'આશરે અંદાજ છે, આજના બજાર ભાવ નહીં. નજીકના બજારમાં તપાસો.', next: 'હવે શું કરવું',
      compFound: 'OpenStreetMap પર 5 કિમીમાં {a}, 10 કિમીમાં {b}', compUser: 'તમારી જાણમાં નજીકમાં {x}', compNone: 'હરીફોની માહિતી અત્યારે મળી નથી. વિસ્તારમાં જઈને આવા ધંધા ગણો.', compNote: 'ગામની ઘણી દુકાનો OpenStreetMap પર નથી, તેથી સાચી સંખ્યા કદાચ વધારે છે.',
      map: 'નકશો', mapNote: 'વર્તુળો 5 અને 10 કિમી બતાવે છે. ટપકાં આવા જ ધંધા છે.', listen: 'સારાંશ સાંભળો', stop: 'બંધ કરો',
      chat: 'પ્રશ્ન પૂછો', chatHint: 'જો હું 2 લાખ બચાવું તો?', send: 'પૂછો', thinking: 'વિચારીએ છીએ…', chatOff: 'પ્રશ્ન માટે Gemini AI જોઈએ. AI સેટિંગમાં key નાખો અને ઇન્ટરનેટ તપાસો.', chatNote: 'AI ખોટું હોઈ શકે. ઉપરના લોનના આંકડા કેલ્ક્યુલેટરના છે, AI ના નહીં.', changeInput: 'વિગતો બદલો',
      keyTitle: 'AI સેટિંગ', keyText: 'Google AI Studio ની Gemini API key નાખો. તે આ બ્રાઉઝરમાં જ રહે છે અને ફક્ત Google ને મોકલાય છે. Key વગર એપ ઓફલાઇન મોડમાં ચાલે છે.', keyLabel: 'Gemini API key', save: 'સેવ કરો', remove: 'Key કાઢો', close: 'બંધ કરો', saved: 'Key સેવ થઈ.', removed: 'Key કાઢી નાખી.',
      sumOff: '{s} ની બચતથી તમે {p} માં {c} ખર્ચનો {b} ધંધો વિચારી શકો. {n} માંથી {l} ની લોન મળી શકે. લોન લેતા પહેલાં જુઓ કે ખર્ચ પછી મહિને ઓછામાં ઓછા {m} ની કમાણી થાય.',
      reachOff: '5 કિમીમાં આશરે {h} ઘરો છે, તેથી પહેલાં આ ગ્રાહકોથી શરૂ કરો.', compLow: 'આવા ધંધા ઓછા દેખાય છે. તપાસો કે માંગ ખાલી છે કે માંગ જ નથી.', compHigh: 'આવા ઘણા ધંધા છે, તેથી ગ્રાહક તમને કેમ પસંદ કરે તે સ્પષ્ટ હોવું જોઈએ.',
      sOff: ['ખર્ચના ફક્ત આશરે 10% તમારે આપવાના છે', 'વ્યાજ મોટાભાગની ખાનગી લોનથી ઓછું છે'], wOff: ['પહેલી વારનો ધંધો, હિસાબનો ઓછો અનુભવ', 'શરૂઆત પછી જલ્દી હપ્તા ચાલુ'],
      steps: ['નજીકનાં 20 ઘરોને પૂછો કે તેઓ અત્યારે શું અને કેટલામાં ખરીદે છે', 'બે સપ્લાયર પાસેથી લેખિત ભાવ લો', 'સ્ટેટ ચેનલાઇઝિંગ એજન્સી પાસે પાત્રતા અને હપ્તાની શરતોની ખાતરી કરો']
    }
  };
  function t(lang, key, vars) {
    var s = T[lang][key];
    if (typeof s === 'string' && vars) s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars.hasOwnProperty(k) ? vars[k] : m; });
    return s;
  }
  var api = { T: T, t: t };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.I18n = api;
})(typeof window !== 'undefined' ? window : globalThis);
