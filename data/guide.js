// Set-up walkthroughs. Each step has a stable id so ticks survive content edits.
window.SETUP=[
{id:'suica',n:'Suica on your iPhone',j:'スイカ',when:'Do this at home, before you fly',mins:'5 min',img:'suica',
 why:'One tap for trains, buses, vending machines, lockers and convenience stores. No app, no plastic card, no ticket machine.',
 steps:[
 ['a','Check you have a payment card in Apple Wallet','Mastercard or Amex is the safest bet. Some US Visas are declined for Suica top-ups, so have a second card ready.'],
 ['b','Open Wallet and tap +','Then tap Transit Card, search for Suica, and pick it. PASMO works identically if Suica misbehaves.'],
 ['c','Tap Add New Card and choose an amount','¥3,000 (about $19) is a good start. Pay with Apple Pay.'],
 ['d','Check Express Mode is on','It normally switches on by itself: Wallet, your Suica, the ••• button, Card Details, Express Transit. Now it works without Face ID or even unlocking.'],
 ['e','Every person does this on their own phone','One card can\'t take two people through a gate. Only one device can hold a given card.']],
 tips:['Top up any time: open the card, Add Money. It can hold ¥20,000 at most.','If a card is declined, try early evening Japan time or a different card. Some banks need a quick call first.','At any 7-Eleven, Lawson or FamilyMart you can also say "Suica chāji" and hand over cash with your phone on the reader.','It does not cover the bullet train by itself. That\'s a separate ticket.','You can\'t tap in at Tokyo and tap out in Kyoto. Within each city it works perfectly.'],
 links:[['Apple\'s instructions','https://support.apple.com/108772']]},
{id:'shinkansen',n:'Bullet train tickets',j:'新幹線',when:'Exactly one month before each ride, 10:00 Japan time',mins:'15 min',img:'shinkansen',
 why:'Tokyo to Kyoto takes about 2 hours 15 minutes. Book it yourself on smartEX, the railway\'s own site. Skip the JR Pass: a 7-day pass is ¥50,000 and a round trip is about ¥28,000.',
 steps:[
 ['a','Make a smartEX account','Free, in English. Your card must support 3-D Secure (the text-a-code check).'],
 ['b','Be ready when seats open','One month before, 10:00 in Japan. That\'s 7pm the evening before in Dallas (8pm once US clocks go forward).'],
 ['c','Choose Nozomi, ordinary reserved seat','About ¥13,970 each on smartEX. One account can book for up to six people.'],
 ['d','Pick the Fuji side','Seats D and E, going to Kyoto. E is the window. Fuji appears on the right about 40 minutes out of Tokyo.'],
 ['e','Traveling as four? Take D and E in two rows','Seats rotate. Press the pedal under the front pair, spin it round, and you have a table for four.'],
 ['f','Big suitcases need a special seat','Over 160 cm (length + width + height): choose "seat with oversized baggage area". It\'s free but must be booked, or it\'s a ¥1,000 fee. Better still, send bags ahead.'],
 ['g','On the day, use the QR code','Tap the QR at a gate marked for it, and keep the paper slip that comes out: your seat is on it. Or link each person\'s Suica in smartEX and simply tap.']],
 tips:['Buy an ekiben, a station lunchbox, before boarding. This is mandatory for joy.','Trains stop for about 90 seconds. Be lined up at your car number.','Miss it? You can usually ride a non-reserved car later the same day.','Over the big holiday weekends every Nozomi seat is reserved-only, so don\'t plan to wing it.','Hayatoku-21 saves around ¥1,500 on certain trains if you book three weeks out, but can\'t be changed freely.'],
 links:[['smartEX (official)','https://smart-ex.jp/en/'],['Trains north & east','https://www.eki-net.com/en/jreast-train-reservation/Top/Index']]},
{id:'vjw',n:'Visit Japan Web',j:'入国手続',when:'The week before you fly',mins:'10 min',
 why:'Immigration and customs in one QR code. The line without it is much longer.',
 steps:[['a','Register with your passport','One person can add the family, but each traveler needs their own details entered.'],
 ['b','Enter the flight and first address','Have the lodging address and phone number to hand.'],
 ['c','Answer the customs questions','You\'ll get a QR code for each person.'],
 ['d','Screenshot every code','Airport Wi-Fi is patchy right where you need it.'],
 ['e','Tick the tax-free option too','It can stand in for the kiosk when you claim refunds on the way home.']],
 tips:['Use only the official .go.jp site. Lookalikes charge a fee.'],
 links:[['Visit Japan Web','https://services.digital.go.jp/en/visit-japan-web/']]},
{id:'data',n:'Phone & data',j:'通信',when:'The day before you fly',mins:'5 min',
 why:'Maps and translation should work the second you land.',
 steps:[['a','Choose your data','Either your carrier\'s international pass, or a travel eSIM bought and installed at home over Wi-Fi.'],
 ['b','Using an eSIM? Set it as Cellular Data','Keep your US number on for texts, but turn its data roaming off.'],
 ['c','Download Japanese for offline translation','Translate app, Languages, Japanese, download. In Google Translate too; its camera reads menus.'],
 ['d','Save this guide to your Home Screen','It works with no signal at all once the offline bar says it\'s ready.']],
 tips:['Data-only eSIMs can\'t make normal calls. Use FaceTime, WhatsApp or your US line with Wi-Fi Calling.','Emergency calls to 110 and 119 are free.'],links:[]},
{id:'cash',n:'Cards & cash',j:'お金',when:'Before you fly',mins:'5 min',
 why:'Cities are mostly tap-to-pay now. Shrines, ramen machines and grandmothers are not.',
 steps:[['a','Pack a no-foreign-fee credit card, plus a backup','Visa or Mastercard as the backup; Amex works in most but not all places.'],
 ['b','Bring a debit card for ATMs','ATMs in 7-Eleven and Lawson take US cards and speak English. One or the other is on nearly every block.'],
 ['c','Always choose to pay in yen','If a machine offers dollars, say no. The rate is bad.'],
 ['d','Get about ¥20,000 per person at the airport','Aim to keep some ¥1,000 notes on you.'],
 ['e','Carry a coin purse','You\'ll end each day with a pocketful. ¥500 coins are worth over $3.']],
 tips:['No tipping. Anywhere. It confuses people.','Put your cash in the little tray, not in their hand.'],links:[]},
{id:'bags',n:'Send your suitcase ahead',j:'宅急便',when:'A day or two before changing cities',mins:'10 min',
 why:'Yamato takes your suitcase from Tokyo to Kyoto for about ¥3,000 while you ride with a backpack. It normally arrives the next day.',
 steps:[['a','Ask the next hotel to expect it','They need to know the name on the booking and arrival date. Apartments without a front desk usually can\'t receive bags.'],
 ['b','Take it to a Yamato office, or a 7-Eleven or FamilyMart','Look for the black cat. Hotels will do it for you at the desk.'],
 ['c','Fill in the slip','Hotel name, address and phone in Japanese (show them the taxi card in this app), your name, and check-in date.'],
 ['d','Pack an overnight bag','Medicine, chargers, one change of clothes, passport, and anything you bought tax-free.']],
 tips:['To an airport, send it at least two days before you fly.','Keep the slip. The tracking number is on it.'],links:[['Yamato TA-Q-BIN','https://www.global-yamato.com/en/hands-free-travel/']]},
{id:'meds',n:'Medicines',j:'薬',when:'A month before you fly',mins:'10 min',
 why:'Japan bans some common American medicines, even with a prescription. Check everyone\'s list now.',
 steps:[['a','Leave these at home','Adderall and other amphetamines are illegal, with no exceptions. So is anything over 10% pseudoephedrine, which covers some Sudafed-type cold pills.'],
 ['b','Vyvanse, strong painkillers and other controlled drugs','These need permission from Japan\'s Narcotics Control Department before you travel. Allow weeks.'],
 ['c','Ordinary prescriptions: up to one month\'s supply','No paperwork needed. More than that needs an import certificate called Yunyu Kakunin-sho.'],
 ['d','Injectables','Pre-filled syringes and self-injection kits are allowed up to a month\'s supply.'],
 ['e','Keep everything in original packaging','With a copy of the prescription, in your carry-on.']],
 tips:['If you\'re unsure about anything, ask the ministry or a pharmacist before you fly.'],
 links:[['Health Ministry rules','https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/kenkou_iryou/iyakuhin/kojinyunyu/topics/tp010401-1_00001.html']]},
{id:'taxfree',n:'Tax-free shopping',j:'免税',when:'From your first purchase',mins:'Read once',
 why:'The rules changed in November 2026. You now pay the 10% tax in the shop and get it back at the airport.',
 steps:[['a','Spend ¥5,000 or more before tax, in one shop on one day','Show your physical passport. A photo won\'t do.'],
 ['b','Pay the full price and keep the receipt','Use the same credit card for all of it. Ask how the refund will be paid.'],
 ['c','Keep the goods with you','Don\'t mail them home or put them in a bag you send ahead. If one item on a receipt is missing, that whole receipt is void.'],
 ['d','At the airport, claim before you check your bags','Scan your passport at the tax-free kiosk, or use Visit Japan Web on the airport\'s refund Wi-Fi.'],
 ['e','Green means go. Red means show the goods','Then check in as normal. Refunds go to your card after a few days, or in cash at a counter, sometimes for a fee.']],
 tips:['Add an extra 45 minutes at the airport.','You may wear clothes and shoes before leaving. Food, drink and cosmetics must be unopened.'],
 links:[['Japan Tourism Agency','https://www.mlit.go.jp/kankocho/tax-free/page01_000001_00028.html']]},
{id:'apps',n:'Apps worth having',j:'アプリ',when:'Before you fly',mins:'5 min',why:'Six apps. You need no others.',
 steps:[['a','Google Maps','Tells you the platform, the exit number and even which train car to board.'],
 ['b','Google Translate','Point the camera at a menu.'],
 ['c','Uber or GO','Both call ordinary licensed taxis. Great with tired legs.'],
 ['d','Safety tips','The government\'s earthquake alerts in English.'],
 ['e','Tabelog','Where locals rate restaurants. The scale is harsh: 3.5 is excellent, 4 is extraordinary.'],
 ['f','smartEX','Bullet train tickets on your phone.']],tips:[],links:[['Tabelog in English','https://tabelog.com/en/'],['Safety tips','https://www.jnto.go.jp/safety-tips/eng/app.html']]}
];

window.TRAINS={
 how:[
 ['Ask the map','Google Maps, Directions, Transit. Read four things: the line color, the direction ("for…"), the platform number and the exit number.'],
 ['Tap in','Hold the top of your phone on the blue IC pad. Phone locked is fine. Orange-only gates are for paper tickets.'],
 ['Follow color and number, not names','Every line has a color and a letter. Every station has a number. Going from G-09 to G-19? The numbers should climb.'],
 ['Check the direction','Right line, wrong way is the classic mistake. Match the "for" on the sign with the one on your phone.'],
 ['Line up at the floor marks','Let everyone off first, then board. Backpack on your front or at your feet.'],
 ['Leave by the right exit','Stations have dozens. The wrong one can add ten minutes. Yellow signs list exits.'],
 ['Tap out','The fare comes off automatically. Gate shut with a beep? Not enough balance: use the yellow Fare Adjustment machine, or top up in Wallet and tap again.']],
 types:[['Local','各停 / 普通','Stops everywhere'],['Rapid','快速','Skips small stops, same fare'],['Express','急行','Skips more, usually same fare'],['Limited Express','特急','Often needs an extra seat ticket, except on Hankyū, Keihan and similar']],
 rules:['Phone on silent, no calls.','Talk quietly, or not at all at rush hour.','No eating on commuter trains. Bullet trains are fine.','Priority seats are for those who need them, and yes, take one if that\'s you.','Pink signs mark women-only cars, usually weekday mornings.','Avoid 7:30–9:30 and 17:30–19:30, above all with bags.','Last trains leave around midnight. After that it\'s a taxi.'],
 lines:{tokyo:[
  ['JY','Yamanote Line','#80c241','The loop. Shinjuku, Harajuku, Shibuya, Tokyo, Akihabara, Ueno.'],
  ['G','Ginza Line','#f39700','Asakusa, Ueno, Nihonbashi, Ginza, Omotesandō, Shibuya.'],
  ['H','Hibiya Line','#9caeb7','Ueno, Akihabara, Kodenmachō, Ningyōchō, Tsukiji, Ginza, Kamiyachō, Roppongi, Nakameguro.'],
  ['M','Marunouchi Line','#e60012','Tokyo Station, Ginza, Shinjuku.'],
  ['Z','Hanzōmon Line','#9b7cb6','Skytree, Mitsukoshimae, Omotesandō, Shibuya.'],
  ['A','Asakusa Line','#ec6e65','Asakusa, Nihonbashi, Sengaku-ji, and direct trains to both airports.'],
  ['JC','Chūō Rapid','#f15a22','Tokyo, Shinjuku, Nakano, Mitaka (Ghibli). Straight across the city.']],
 kyoto:[
  ['JR','Nara Line','#b5651d','Kyoto Station to Tōfuku-ji, Fushimi Inari, Uji, Nara.'],
  ['JR','Sagano Line','#7b5aa6','Kyoto Station to Nijō and Arashiyama.'],
  ['K','Karasuma subway','#00a03e','North–south: Kyoto Station, Shijō, Karasuma Oike.'],
  ['T','Tōzai subway','#ea5404','East–west: Nijō Castle, Sanjō, Higashiyama, Keage (Nanzen-ji).'],
  ['KH','Keihan Line','#1d6b3f','Along the river: Fushimi Inari, Gion-Shijō, Demachiyanagi.'],
  ['HK','Hankyū Line','#7a1f2b','Kawaramachi and Karasuma to Osaka and Arashiyama.'],
  ['バス','City buses','#4c8c4a','Slow and full. ¥230 flat, with a higher visitor fare approved for sometime from April 2027. Never with suitcases.']]},
 airport:[['Narita Express','Tokyo Station in about an hour, all seats reserved, ¥3,070. Shinjuku and Shibuya too.'],
  ['Keisei Skyliner','Ueno and Nippori in about 40 minutes, ¥2,580.'],
  ['Keisei Access Express','Ordinary train, about ¥1,300. Straight through to Asakusa, Higashi-Nihombashi, Nihombashi and Higashi-Ginza.'],
  ['JR Sōbu Rapid','About 90 minutes to Tokyo Station, ¥1,340, stopping at Bakurochō and Shin-Nihombashi.'],
  ['Limousine Bus','Door to door for big hotels, about ¥3,100. Kindest with luggage, at the mercy of traffic.'],
  ['Taxi','Fixed fares from Narita, but well over ¥20,000. A Tokyo-side train plus short taxi is the sweet spot.']],
 taxi:['The back left door opens and closes by itself. Hands off.','Red 空車 in the windshield means free.','Show the driver the Japanese address. Every place in this app has one.','Four of you fit, and for short hops it often costs about the same as four subway fares.','Cards and Suica are widely accepted. No tip.']
};

// must: 3 = do not leave without it
window.FOOD=[
{g:'Don\'t miss',items:[
 {id:'sushi',n:'Sushi',j:'寿司',r:'sushi',must:3,d:'Conveyor belt for fun, standing bar for speed, counter omakase once for the memory.',how:'Fingers are fine. Dip the fish side, lightly, not the rice. Eat each piece in one bite, soon after it lands.'},
 {id:'ramen',n:'Ramen',j:'ラーメン',r:'rāmen',must:3,d:'Four families: shio (salt), shōyu (soy), miso, and tonkotsu (creamy pork).',how:'Buy a ticket from the machine at the door. When in doubt press the top-left button. Slurp. Leave when done.'},
 {id:'sukiyaki',n:'Sukiyaki & wagyu',j:'すき焼き',r:'sukiyaki',must:3,d:'Marbled beef simmered at your table in sweet soy.',how:'Dip it in raw egg. Japanese eggs are produced to be eaten raw.'},
 {id:'unagi',n:'Unagi',j:'うなぎ',r:'unagi',must:3,d:'Freshwater eel, steamed, grilled over charcoal and lacquered with sauce.',how:'Sprinkle sanshō pepper. It tingles.'},
 {id:'tonkatsu',n:'Tonkatsu',j:'とんかつ',r:'tonkatsu',must:2,d:'Thick pork cutlet in shattering crumbs.',how:'Try the first bite with salt only. Cabbage refills are usually free.'},
 {id:'tempura',n:'Tempura',j:'天ぷら',r:'tempura',must:2,d:'Seafood and vegetables in a coat of air.',how:'At a counter, eat each piece the moment it\'s served.'},
 {id:'soba',n:'Soba & udon',j:'そば・うどん',r:'soba, udon',must:2,d:'Thin buckwheat or fat wheat noodles, hot or cold.',how:'Cold soba: dip only the ends. Then ask for sobayu, the cooking water, and drink the sauce.'},
 {id:'yakitori',n:'Yakitori',j:'焼き鳥',r:'yakitori',must:2,d:'Every part of the chicken over charcoal.',how:'Ask for "omakase" and choose shio (salt) or tare (sauce).'},
 {id:'okonomiyaki',n:'Okonomiyaki & takoyaki',j:'お好み焼き',r:'okonomiyaki',must:2,d:'Osaka\'s soul food: savory cabbage pancake, and octopus dumplings.',how:'Takoyaki are lava inside. Wait. Really.'},
 {id:'kaiseki',n:'Kaiseki',j:'懐石',r:'kaiseki',must:2,d:'A dozen tiny courses that taste like the week you\'re in. Kyoto\'s high art.',how:'Lunch costs a fraction of dinner. Reserve ahead and mention allergies when you book.'}]},
{g:'Small joys',items:[
 {id:'konbini',n:'Convenience store run',j:'コンビニ',r:'konbini',must:3,d:'7-Eleven egg sandwich, Lawson fried chicken, FamilyMart Famichiki, onigiri, cream puffs.',how:'Onigiri wrapper: pull tab 1 down, then corners 2 and 3. They\'ll offer to heat things ("atatamemasu ka?").'},
 {id:'seveneleven',n:'7-Eleven haul',j:'セブンイレブン',r:'sebun irebun',must:3,d:'From @sherryeatworld\'s haul: egg salad sando 8/10, mandarin orange & whipped cream sando 9/10, tuna mayo and soy egg yolk onigiri, kare pan 4/10, melon pan 5/10, nanachiki 6.5/10, spicy zaku chiki 9/10, maple & margarine pancakes 9/10, yukimi daifuku 9/10, crème brûlée ice cream 7.5/10, Choco Monaka Jumbo 20/10 — her favorite.',how:'The move: put spicy fried chicken between the maple pancakes — she calls it a 10/10, possibly the best thing in the store. Self-blend a smoothie at the machine (green, 8/10). The mandarin sando is seasonal, so it may not be there in March.'},
 {id:'depachika',n:'Department store basement',j:'デパ地下',r:'depachika',must:3,d:'The best food hall you\'ve ever seen, in every big store.',how:'Graze, buy a picnic, and take it to the roof garden. Discounts begin about an hour before closing.'},
 {id:'ekiben',n:'Ekiben',j:'駅弁',r:'ekiben',must:3,d:'Regional lunchboxes sold only at stations, some self-heating.',how:'Buy at Tokyo Station, open after the train pulls out.'},
 {id:'kissaten',n:'Kissaten breakfast',j:'喫茶店',r:'kissaten',must:2,d:'Time-warp coffee house: siphon coffee, thick toast, boiled egg.',how:'Ask for "mōningu", the morning set.'},
 {id:'yudofu',n:'Yudōfu & yuba',j:'湯豆腐',r:'yudōfu',must:2,d:'Kyoto\'s temple tofu, warm and silky.',how:'Kyoto\'s water is the secret. A rest day for your stomach.'},
 {id:'karaage',n:'Curry, gyoza, karaage',j:'カレー・餃子',r:'karē, gyōza',must:1,d:'What Japan actually eats on a Tuesday. Cheap, fast and wonderful.',how:'Curry chain CoCo Ichibanya lets you set the heat, rice and toppings.'},
 {id:'morning',n:'Teishoku breakfast',j:'朝定食',r:'asa teishoku',must:2,d:'Grilled fish, rice, miso soup and pickles for under ¥1,000 at Yayoiken or Matsuya.',how:'Order on the touchscreen; there\'s an English button.'}]},
{g:'Sweet, and in season for spring',items:[
 {id:'ichigo',n:'Strawberry daifuku',j:'いちご大福',r:'ichigo daifuku',must:3,d:'A whole strawberry in bean paste in soft mochi. Peak season now.',how:'Eat it the day you buy it.'},
 {id:'sakuramochi',n:'Sakura mochi',j:'桜餅',r:'sakura mochi',must:2,d:'Pink rice cake in a salted cherry leaf.',how:'You can eat the leaf. Tokyo\'s version is a crêpe, Kyoto\'s is grainy rice.'},
 {id:'takenoko',n:'Bamboo shoots',j:'筍',r:'takenoko',must:2,d:'Kyoto\'s spring obsession, dug at dawn.',how:'Look for 筍 on handwritten menus from mid-March.'},
 {id:'parfait',n:'Matcha parfait',j:'抹茶パフェ',r:'matcha pafe',must:2,d:'A tower of tea jelly, ice cream and mochi in Gion or Uji.',how:'Go mid-afternoon on a weekday, or expect a line.'},
 {id:'taiyaki',n:'Taiyaki',j:'たい焼き',r:'taiyaki',must:1,d:'Fish-shaped waffle full of hot custard or bean paste.',how:'Head first or tail first says something about you.'}]},
{g:'To drink',items:[
 {id:'matcha',n:'Matcha, hōjicha, gyokuro',j:'抹茶・ほうじ茶',r:'matcha, hōjicha',must:3,d:'Whisked and grassy, roasted and toasty, or shaded and brothy.',how:'Eat the sweet first, then drink the tea. Hōjicha has little caffeine, good at night.'},
 {id:'sake',n:'Sake',j:'日本酒',r:'nihonshu',must:2,d:'Junmai is rice only; ginjō is fragrant; nama is unpasteurized and a spring treat.',how:'Pour for others, never for yourself. Ask for a flight: "nomikurabe".'},
 {id:'highball',n:'Highball',j:'ハイボール',r:'haibōru',must:2,d:'Whisky, fierce soda, lots of ice. The national dinner drink.',how:'"Toriaezu bīru" (beer for now) is how most nights begin.'},
 {id:'vending',n:'Vending machine drinks',j:'自動販売機',r:'jihanki',must:3,d:'Blue label cold, red label hot. Hot corn soup, Royal Milk Tea, Pocari Sweat.',how:'Tap Suica to pay. Use the bin beside it; you won\'t see another for miles.'},
 {id:'cream',n:'Melon cream soda',j:'クリームソーダ',r:'kurīmu sōda',must:1,d:'Emerald fizz, vanilla ice cream, one cherry, 1970s forever.',how:'Any kissaten.'}]}
];
window.EATHOW=['Say "itadakimasu" before and "gochisōsama deshita" when you leave. It lands every time.','Kitchens rest from about 3 to 5. "L.O." is last order, often 30 minutes before closing.','Look up and down: great places hide on 7F or B1F.','Crossed arms in an X means full or closed, not angry.','A small dish you didn\'t order at an izakaya is otōshi, a cover charge of a few hundred yen.','One order per person is expected, and often one drink.','Reserved? Be on time. Late by 15 minutes can lose the table, and no-shows may be charged.','Allergies: tell them when booking and show the card in Speak. Dashi (fish stock) is in nearly everything.','The drinking age is 20.'];

window.ETIQUETTE=[
{n:'The one that covers everything',j:'空気を読む',d:'Kūki wo yomu: read the air. Watch what people around you do, then do that. You\'ll be right nine times out of ten.',yes:['Say sumimasen (excuse me / sorry / thanks) constantly','Stand in line, always, neatly','Keep your voice a notch lower than feels natural'],no:['Block a sidewalk or doorway four abreast','Walk while eating, smoking or filming']},
{n:'On the street',j:'街で',d:'There are almost no bins. People carry their trash home.',yes:['Keep a small bag for trash','Use bins at convenience stores for what you bought there','Stand where others stand on escalators: left in Tokyo, right in Osaka, mixed in Kyoto'],no:['Smoke or vape outside marked areas (fines of ¥1,000 and up)','Drink on the street in Shibuya at night']},
{n:'At a table',j:'食卓で',d:'Two chopstick habits belong to funerals. Avoid those and nobody minds the rest.',yes:['Lift your rice and soup bowls to your mouth','Slurp noodles','Rest chopsticks on the holder','Pay at the register, not the table'],no:['Stand chopsticks upright in rice','Pass food chopsticks to chopsticks','Tip','Pour soy sauce over rice']},
{n:'Shoes off',j:'土足厳禁',d:'If the floor steps up, shoes come off.',yes:['Wear slip-ons and decent socks','Turn your shoes to face the door','Swap to the toilet slippers, then swap back'],no:['Step on tatami in slippers','Wear the toilet slippers back to dinner']},
{n:'At a shrine',j:'神社',d:'Shrines have torii gates. Bow, wash, bow twice, clap twice, bow once.',yes:['Bow once at the gate and walk to one side','Rinse left hand, right hand, mouth from your palm, left again','Drop in a coin (¥5 is lucky), bow twice, clap twice, pray, bow once'],no:['Drink from the ladle','Walk down the exact center']},
{n:'At a temple',j:'お寺',d:'Temples have big wooden gates and incense. Same calm, but no clapping.',yes:['Put your hands together silently','Step over the threshold, not on it','Check for no-photo signs before you raise your phone'],no:['Clap','Photograph people praying']},
{n:'In Kyoto',j:'京都で',d:'This is a hometown under strain. Small courtesies count double here.',yes:['Go early or late','Take trains, taxis and your feet before buses','Admire geiko and maiko from a distance'],no:['Enter private lanes in Gion (¥10,000 fine)','Touch, chase or stop a maiko for a photo','Touch or carve bamboo','Take suitcases on a bus']},
{n:'In a bath',j:'温泉',d:'The water is for soaking. Washing happens first.',yes:['Shower sitting down, thoroughly','Fold the little towel on your head','Ask about tattoos first, or book a private bath'],no:['Wear a swimsuit','Put towel or hair in the water']},
{n:'In a shop',j:'お店で',d:'"Irasshaimase!" is a welcome, not a question. A smile and a nod is enough.',yes:['Put money and cards on the tray','Take cards and gifts with both hands','Use the face cover in fitting rooms if offered'],no:['Haggle','Open packaging to look']}
];

window.PHRASES=[
{g:'Every day',i:[['Hello','こんにちは','Konnichiwa','kon-nee-chee-wah'],['Good morning','おはようございます','Ohayō gozaimasu','oh-hah-yoh go-zye-mahss'],['Good evening','こんばんは','Konbanwa','kohn-bahn-wah'],['Thank you very much','ありがとうございます','Arigatō gozaimasu','ah-ree-gah-toh go-zye-mahss'],['Excuse me / sorry','すみません','Sumimasen','soo-mee-mah-sen'],['Please (go ahead)','どうぞ','Dōzo','doh-zoh'],['Yes / No','はい / いいえ','Hai / Iie','high / ee-eh'],['I\'m fine, no thank you','大丈夫です','Daijōbu desu','dye-joh-boo dess'],['Do you speak English?','英語を話せますか？','Eigo o hanasemasu ka?','ay-go oh hah-nah-seh-mahss kah'],['I don\'t understand','わかりません','Wakarimasen','wah-kah-ree-mah-sen'],['We\'re from Texas','テキサスから来ました','Tekisasu kara kimashita','teh-kee-sahss kah-rah kee-mahsh-tah']]},
{g:'Eating',i:[['Four people, please','四人です','Yonin desu','yoh-neen dess'],['We have a reservation','予約しています','Yoyaku shite imasu','yoh-yah-koo shteh ee-mahss'],['Do you have an English menu?','英語のメニューはありますか？','Eigo no menyū wa arimasu ka?','ay-go no men-yoo wah ah-ree-mahss kah'],['What do you recommend?','おすすめは何ですか？','Osusume wa nan desu ka?','oh-soo-soo-meh wah nahn dess kah'],['This one, please (pointing)','これをお願いします','Kore o onegai shimasu','koh-reh oh oh-neh-guy shee-mahss'],['Water, please','お水をください','Omizu o kudasai','oh-mee-zoo oh koo-dah-sigh'],['It\'s delicious!','おいしい！','Oishii!','oy-shee'],['Cheers!','乾杯！','Kanpai!','kahn-pie'],['The bill, please','お会計お願いします','Okaikei onegai shimasu','oh-kye-kay oh-neh-guy shee-mahss'],['Thank you for the meal (leaving)','ごちそうさまでした','Gochisōsama deshita','go-chee-soh-sah-mah desh-tah']]},
{g:'Food needs',i:[['I have a food allergy','食物アレルギーがあります','Shokumotsu arerugī ga arimasu','shoh-koo-moh-tsoo ah-reh-roo-ghee gah ah-ree-mahss'],['Does this contain nuts?','ナッツは入っていますか？','Nattsu wa haitte imasu ka?','naht-tsoo wah hite-teh ee-mahss kah'],['Does this contain shellfish?','甲殻類や貝は入っていますか？','Kōkakurui ya kai wa haitte imasu ka?','koh-kah-koo-roo-ee yah kye wah hite-teh ee-mahss kah'],['Does this contain egg?','卵は入っていますか？','Tamago wa haitte imasu ka?','tah-mah-go wah hite-teh ee-mahss kah'],['Does this contain wheat?','小麦は入っていますか？','Komugi wa haitte imasu ka?','koh-moo-ghee wah hite-teh ee-mahss kah'],['I can\'t eat raw fish','生の魚は食べられません','Nama no sakana wa taberaremasen','nah-mah no sah-kah-nah wah tah-beh-rah-reh-mah-sen'],['No wasabi, please','わさび抜きでお願いします','Wasabi nuki de onegai shimasu','wah-sah-bee noo-kee deh oh-neh-guy shee-mahss'],['Not spicy, please','辛くしないでください','Karaku shinaide kudasai','kah-rah-koo shee-nye-deh koo-dah-sigh']]},
{g:'Getting around',i:[['Please take us here','ここまでお願いします','Koko made onegai shimasu','koh-koh mah-deh oh-neh-guy shee-mahss'],['Where is the station?','駅はどこですか？','Eki wa doko desu ka?','eh-kee wah doh-koh dess kah'],['Does this train go to Kyoto?','この電車は京都に行きますか？','Kono densha wa Kyōto ni ikimasu ka?','koh-noh den-shah wah kyoh-toh nee ee-kee-mahss kah'],['Which platform?','何番線ですか？','Nan-bansen desu ka?','nahn bahn-sen dess kah'],['Is there an elevator?','エレベーターはありますか？','Erebētā wa arimasu ka?','eh-reh-beh-tah wah ah-ree-mahss kah'],['Where is the restroom?','トイレはどこですか？','Toire wa doko desu ka?','toy-reh wah doh-koh dess kah'],['We\'re lost','道に迷いました','Michi ni mayoimashita','mee-chee nee mah-yoy-mahsh-tah'],['I\'d like to send this suitcase','このスーツケースを送りたいです','Kono sūtsukēsu o okuritai desu','koh-noh soo-tsoo-keh-soo oh oh-koo-ree-tye dess']]},
{g:'Shopping',i:[['How much is this?','これはいくらですか？','Kore wa ikura desu ka?','koh-reh wah ee-koo-rah dess kah'],['Just looking','見ているだけです','Mite iru dake desu','mee-teh ee-roo dah-keh dess'],['Is this tax-free?','免税できますか？','Menzei dekimasu ka?','men-zay deh-kee-mahss kah'],['Can I pay by card?','カードは使えますか？','Kādo wa tsukaemasu ka?','kah-doh wah tsoo-kah-eh-mahss kah'],['With Suica, please','スイカでお願いします','Suika de onegai shimasu','soo-ee-kah deh oh-neh-guy shee-mahss'],['May I try it on?','試着してもいいですか？','Shichaku shite mo ii desu ka?','shee-chah-koo shteh moh ee dess kah'],['Is there anything only sold here?','ここ限定の商品はありますか？','Koko gentei no shōhin wa arimasu ka?','koh-koh gen-tay no shoh-heen wah ah-ree-mahss kah'],['May I see this watch?','この時計を見せてください','Kono tokei o misete kudasai','koh-noh toh-kay oh mee-seh-teh koo-dah-sigh'],['Gift wrap, please','プレゼント用にお願いします','Purezento-yō ni onegai shimasu','poo-reh-zen-toh yoh nee oh-neh-guy shee-mahss'],['May I take a photo?','写真を撮ってもいいですか？','Shashin o totte mo ii desu ka?','shah-sheen oh toht-teh moh ee dess kah']]},
{g:'Help',i:[['Help!','助けて！','Tasukete!','tah-soo-keh-teh'],['Please call an ambulance','救急車を呼んでください','Kyūkyūsha o yonde kudasai','kyoo-kyoo-shah oh yohn-deh koo-dah-sigh'],['Please call the police','警察を呼んでください','Keisatsu o yonde kudasai','kay-sah-tsoo oh yohn-deh koo-dah-sigh'],['I need a doctor','医者に診てもらいたいです','Isha ni mite moraitai desu','ee-shah nee mee-teh moh-rye-tye dess'],['I\'m having an allergic reaction','アレルギー反応が出ています','Arerugī hannō ga dete imasu','ah-reh-roo-ghee hahn-noh gah deh-teh ee-mahss'],['It hurts here','ここが痛いです','Koko ga itai desu','koh-koh gah ee-tye dess'],['I can\'t breathe well','息が苦しいです','Iki ga kurushii desu','ee-kee gah koo-roo-shee dess'],['I lost my passport','パスポートをなくしました','Pasupōto o nakushimashita','pah-soo-poh-toh oh nah-koo-shee-mahsh-tah'],['Where is a pharmacy?','薬局はどこですか？','Yakkyoku wa doko desu ka?','yahk-kyoh-koo wah doh-koh dess kah']]}
];

window.SIGNS=[['出口','Exit'],['入口','Entrance'],['男','Men'],['女','Women'],['押','Push'],['引','Pull'],['営業中','Open'],['準備中','Closed, getting ready'],['定休日','Regular day off'],['満席','Full'],['現金のみ','Cash only'],['食券','Buy a meal ticket first'],['免税','Tax-free'],['限定','Limited edition'],['撮影禁止','No photos'],['立入禁止','Keep out'],['禁煙','No smoking'],['空車','Taxi: free'],['本日','Today only'],['半額','Half price']];

window.STORIES=[
{id:'edo',n:'The fishing village that became the world\'s biggest city',j:'江戸',y:'1603',img:'palace',p:["Tokyo means 'eastern capital', and it's a young name. For most of its life this was Edo, a marsh with a run-down castle, until Tokugawa Ieyasu made it the seat of his military government in 1603.","He had just won a century of civil war and meant to keep the peace. So he ordered every lord in Japan to live here in alternating years and to leave wives and heirs behind when he went home. It was hostage-taking dressed as protocol, and it built a city: mansions, then shops, then theaters, then sushi stalls for the workers.","By the 1700s Edo had around a million people, likely more than London or Paris. It kept burning down. Locals called the fires 'the flowers of Edo' and rebuilt each time, which is why this very old city has so few old buildings."],see:['nihonbashi','palace','edotokyo']},
{id:'perry',n:'Four black ships',j:'黒船',y:'1853',img:'perry',p:["For over two centuries Japan kept nearly all foreigners out. Dutch and Chinese traders were confined to Nagasaki. Then in July 1853 four American warships, two of them belching steam, anchored at the mouth of Edo Bay.","Commodore Matthew Perry carried a letter from President Fillmore and a strong hint of force. He said he'd be back for an answer. He was, the next year, with more ships.","The shogun signed, and never recovered from it. Young samurai who had been taught to despise weakness now saw it in their own government. Fifteen years later the shogunate was gone, a teenage emperor had moved into its castle, and the country was laying railways."],see:['jisshi','meiji','nijo']},
{id:'roosevelt',n:'The president who learned judo, and the peace that started a riot',j:'日比谷',y:'1904–05',img:'hibiya',p:["In March 1904 a judo master named Yamashita Yoshitsugu gave a demonstration at the White House. Theodore Roosevelt was so taken that he signed up for lessons, and threw himself around the mats with visiting officials.","He admired Japan, and in 1905 he brokered the peace that ended its war with Russia. It won him the Nobel Prize, the first for an American.","It did not go down well here. The public had been told of glorious victories and expected Russia to pay. The treaty gave no indemnity. On 5 September a protest in Hibiya Park exploded into two days of rioting: 17 people killed, more than 350 buildings damaged, and most of the city's police boxes wrecked. Hibiya Park is a five minute walk from Ginza. There's a nice café by the fountain."],see:['ginzasix','palace','meiji']},
{id:'quake',n:'The city destroyed twice',j:'震災と空襲',y:'1923 & 1945',img:'kanto',p:["At two minutes to noon on 1 September 1923, with charcoal stoves lit for lunch across the city, a huge earthquake struck. The fires killed most of the more than 100,000 who died.","Tokyo rebuilt. Then on the night of 9–10 March 1945, 279 American B-29s dropped firebombs on the crowded wooden districts by the Sumida River. Around 100,000 people died before morning and a million lost their homes. It was the deadliest air raid of the war.","Asakusa, Nihonbashi and everything between them was ash. Walk there now and look at the building dates. Sensō-ji's main hall was rebuilt in the 1950s, paid for by donations from people who had lost nearly everything."],see:['sensoji','nihonbashi','nezujinja']},
{id:'norin',n:'The little wheat that fed a billion',j:'農林10号',y:'1935',img:'norin',p:["In the 1930s a plant breeder named Gonjirō Inazuka, working at a research station in Iwate in the cold north, crossed a stubby Japanese wheat with American varieties. In 1935 it was registered as Norin 10. It stood about knee-high and carried enormous heads of grain without toppling over.","After the war an American wheat expert on General MacArthur's staff, Cecil Salmon, noticed it and sent seeds home. They reached Orville Vogel in Washington State, and from him a scientist in Mexico who had been searching for exactly this: Norman Borlaug.","Borlaug crossed it into his own disease-resistant wheat. The harvests that followed in Mexico, India and Pakistan became the Green Revolution, and he received the Nobel Peace Prize in 1970. He is often credited with saving hundreds of millions of lives. Part of that story started in a field in Japan."],see:[]},
{id:'kyoto',n:'A capital for a thousand years',j:'平安京',y:'794',img:'kiyomizu',p:["Emperor Kanmu laid out Kyoto in 794 as a perfect grid copied from China's great capital, and named it Heian-kyō: the capital of peace and tranquility. The emperors stayed for more than a thousand years.","Peace came and went. A ten-year civil war beginning in 1467 burned nearly all of it. What survived, and what was rebuilt, became the storehouse of Japanese taste: tea, gardens, Noh, kaiseki, silk.","When the emperor left for Tokyo in 1869, Kyoto feared it would become a ghost town. It answered with a canal, Japan's first streetcar and a great festival. In 1945 it topped the list for the atomic bomb. Henry Stimson, America's Secretary of War, had it removed."],see:['nijo','nanzenji','gion','miyajima']},
{id:'geiko',n:'What a geiko actually is',j:'芸妓',y:'1700s–now',img:'gion',p:["The word means 'person of art'. In Kyoto they say geiko, and an apprentice is a maiko. They are professional dancers, musicians and hosts, trained for years, and they are the reason some of these arts still exist.","How to tell them apart: a maiko wears her own hair with dangling flowers, a long trailing sash and tall wooden shoes. A geiko wears a wig, a shorter sash and quieter colors. First-year maiko paint only the lower lip.","Most people in full costume by day are visitors who've rented it, happily. A real one at dusk is walking fast, to work. A proper evening needs an introduction, but public dances each spring are open to anyone with a ticket."],see:['gion','pontocho','kitano']},
{id:'shinkansen',n:'The dream train',j:'夢の超特急',y:'1964',img:'shinkansen',p:["In the 1950s most experts thought trains were finished; the future was cars and planes. Japan's railways chief, Shinji Sogō, in his seventies, disagreed. He deliberately understated the cost of a brand-new high-speed line to get it approved, and resigned when the bill came due.","It opened on 1 October 1964, nine days before the Tokyo Olympics. He wasn't invited to the ceremony. Tokyo to Osaka dropped from more than six hours to four, then three.","In all the years since, not one passenger has died in a derailment or collision on the bullet train. Watch the cleaning crew at Tokyo Station: they turn a whole train round in seven minutes, then bow to it."],see:['railway','tokyostation']},
{id:'sushi',n:'Fast food for carpenters',j:'江戸前寿司',y:'1820s',img:'sushi',p:["Sushi began as a way to keep fish for months, packed in fermenting rice that was thrown away. It tasted like strong cheese.","Edo was a city of single working men in a hurry. In the 1820s stall keepers, Hanaya Yohei most famously, started pressing fresh or marinated fish from the bay onto a lump of vinegared rice. Two bites, eaten standing, on the way home.","So when you use your fingers at a counter, you're being traditional. And the fatty tuna everyone fights over now, toro, was once considered fit only for cats."],see:['tsukiji','manten','izuju']},
{id:'nintendo',n:'Cards, taxis, then Mario',j:'任天堂',y:'1889',img:'hanafuda',p:["Japan's rulers banned gambling cards again and again. Each time makers invented a new deck. The survivor was hanafuda, 'flower cards', with no numbers at all, only plants for each month of the year.","Fusajirō Yamauchi began making them by hand in Kyoto in 1889. His company, Nintendo, stayed in cards for decades, and tried taxis and instant rice before a maintenance engineer's extendable toy claw became a hit in 1966.","That engineer, Gunpei Yokoi, went on to make the Game Boy. March, by the way, is the cherry blossom suit."],see:['nintendo','parco']},
{id:'depato',n:'How the department store became a palace',j:'百貨店',y:'1673–1914',img:'mitsukoshi',p:["When Mitsui's kimono shop introduced price tags in the 1600s it changed shopping. When it became Mitsukoshi in 1904 it announced itself in newspapers as a 'department store', Japan's first, and set out to teach the country modern life.","Families came for the day: an exhibition, lunch, a rooftop garden with rides. Railway companies built their own at the end of the line, so you'd have a reason to travel. That's why so many stations sit under one.","The ritual survives. Come at opening time and the staff line up to bow. You're not a customer, the word is okyaku-sama: honored guest."],see:['mitsukoshi','takashimaya','isetan']},
{id:'daimyo',n:'Why the seasons are on the menu',j:'七十二候',y:'Always',img:'plum',p:["Japan's old almanac split the year into 72 micro-seasons of about five days. In mid-March: 'first peach blossoms' and 'caterpillars become butterflies'. Around the equinox: 'sparrows start to nest', then 'first cherry blossoms'.","It explains a lot. The sweet that's only sold this week, the bowl swapped for spring, the weather forecaster tracking a blossom front up the map with total seriousness.","The feeling has a name, mono no aware: the sweetness of things because they're about to be gone."],see:['kitano','gyoen']}
];

// Shopping themes for the "Only in Japan" section
window.SHOPTHEMES=[
{g:'paper',n:'Stationery',j:'文房具',img:'washi',d:'Japan treats a notebook as a precision instrument. Start here.',buy:["Traveler's Notebook with Tokyo or Kyoto-only charms","Custom ink or a notebook bound to order at Kakimori","Pilot, Sailor and Platinum fountain pens, cheaper than at home","Hobonichi Techo planners, washi tape, brush pens","Seasonal letter sets and postcards from Haibara or Kyūkyodō"]},
{g:'depato',n:'Great department stores',j:'百貨店',img:'mitsukoshi',d:'Half shop, half theatre. Go for the opening bow, the basement and the roof.',buy:["Boxed sweets made only for that store","Handkerchiefs and umbrellas, weirdly wonderful here","Lacquer, ceramics and kimono floors you can simply admire","Many give visitors a 5% guest card: ask at the information desk with your passport"]},
{g:'watch',n:'Watches, new and second-hand',j:'時計',img:'wako',d:'Huge supply, honest grading, fair prices. The weak yen does the rest.',buy:["Grand Seiko, and Japan-only Seiko models marked JDM","Vintage King Seiko and 1960s–70s divers","Pre-owned Rolex, Omega and Tudor at Nakano or Ginza","Casio G-Shock and Oceanus models never sold in the US"],note:"Check the price online first, ask for box, papers and shop warranty, and remember US customs: declare it. Each person's first $800 of goods is duty-free."},
{g:'vintage',n:'Second-hand treasure',j:'古着・中古',img:'isetan',d:'Used things here are kept like museum pieces.',buy:["Komehyō and Daikokuya for authenticated bags","Shimokitazawa's lanes for vintage clothes","2nd Street and RagTag for Japanese designers","Book Off and Hard Off for cameras, games, guitars and surprises"]},
{g:'craft',n:'Made by hand',j:'工芸',img:'knife',d:'One good object beats a bag of trinkets.',buy:["A kitchen knife engraved with your name","Kaikadō tea caddy that ages with you","Tenugui cotton cloths and furoshiki wraps, light and flat","Incense, matcha and whisks in Kyoto","Selvedge denim: Okura in Daikanyama, Momotarō in Aoyama and Kyoto"]},
{g:'fun',n:'Fun and strange',j:'おもしろ',img:'gacha',d:'Set a budget. You will break it.',buy:["Gachapon capsule toys: Ikebukuro and Akihabara have halls of them","Nintendo Tokyo, Kyoto and Osaka each have city-only items","Kit Kats: matcha, sake, regional flavors","Plastic food samples and sushi magnets on Kappabashi","A custom hanko name stamp from Don Quijote's vending machine","Onitsuka Tiger, including the Japan-made line","Drugstore sunscreen, eye drops and sheet masks"]}
];

window.EMERGENCY=[
['Ambulance or fire','119','119','Free from any phone. Say "kyūkyū" for ambulance. English is usually available.'],
['Police','110','110','Free from any phone.'],
['Japan Visitor Hotline','050-3816-2787','+815038162787','24 hours, in English. Illness, accidents, or just stuck. Start here if it isn\'t life-threatening.'],
['Medical advice, Tokyo','#7119','#7119','Do I need an ambulance? Nurses answer, mainly in Japanese. Works from Japanese phone lines.'],
['US Embassy, Tokyo','03-3224-5000','+81332245000','Lost passports and emergencies.'],
['US Consulate, Osaka','06-6315-5900','+81663155900','Covers Kyoto, Osaka and Nara.']];
window.QUAKE=['Indoors: drop, cover, hold on. Stay away from glass. Don\'t run outside.','Your phone may shriek before the shaking. That\'s the system working.','Modern buildings are designed to sway.','On the coast, go uphill at once and don\'t wait for a warning.','On a train, hold on. It stops by itself. Staff will guide you.','Afterwards check NHK World or the Safety tips app.'];
window.CREDITSRC=[["Stop Following Old Japan Advice: 20 Tips for 2027","Hiro's Passport","https://youtu.be/SRl6OK_IyAQ"],["Tokyo Demystified: History, Neighborhoods & Trains","Bright Trip","https://www.youtube.com/watch?v=-XZwVgMJTpw&list=PLG1m6ZDkRb6Q"],["How to Eat in Tokyo","Bright Trip","https://www.youtube.com/watch?v=bjcnjiaDqkE"],["Tokyo's Train System, Explained","Bright Trip","https://www.youtube.com/watch?v=2Abrpfj3Aa4"],["Japan's Drinks, Explained","Bright Trip","https://www.youtube.com/watch?v=hpBF-CKI31I"]];
window.BLOOM={
 intro:'The famous pale trees flower in the last days of March. But Japan grows hundreds of kinds, and the impatient ones go first, in hot pink, with a fraction of the crowd.',
 when:[
  {n:'Yodo canal, Kyoto',t:'mid-Feb to mid-March',a:'2-14',b:'3-16'},
  {n:'Ajisai-dōri, Tokyo',t:'early to mid-March',a:'3-3',b:'3-16'},
  {n:'Chōtoku-ji, Kyoto',t:'from mid-March',a:'3-12',b:'3-25'},
  {n:'Kyoto Gyoen weeping cherries',t:'opening mid-March',a:'3-16',b:'4-5'},
  {n:'The main bloom, Tokyo and Kyoto',t:'late March to early April',a:'3-24',b:'4-9',main:1}],
 note:'Usual timing. Warm winters pull it forward and cold snaps hold it back, by a week or more.',
 see:['ajisaidori','gyoen','chotokuji','kyotogyoen','yodo'],
 words:[['つぼみ','tsubomi','Still in bud'],['開花','kaika','Officially open: five or six flowers on the reference tree'],['五分咲き','gobu-zaki','Half out'],['満開','mankai','Full bloom, about a week after opening'],['花吹雪','hanafubuki','A blizzard of petals. Some people like this best'],['葉桜','hazakura','Gone to leaf']],
 tips:['Look, photograph, lean in. Never pull a branch down or shake one; the trees are fragile.','Keep off the roots, and off the blue picnic sheets people have laid out to hold a spot.','Shops turn pink weeks before the trees do. Sakura mochi, sakura lattes and limited tins all sell out.','White or pink with a notch in each petal is cherry. Round petals tight against the branch are plum.']};
