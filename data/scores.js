// Our 1 to 5 scores. 5 = don't miss it, 4 = go out of your way, 3 = good if you're close, 2 = if it's your thing, 1 = only if you're right there.
// Anything without a score here shows as 3. RATE covers places, then food, street food, drinks, convenience stores and tours.
window.RATE={};
const score=(n,ids)=>ids.trim().split(/\s+/).forEach(i=>RATE[i]=n);
score(5,`sensoji meiji teamlab tnm ghibli tsukiji fushimi kiyomizu sanjusangendo gion tenryuji kinkakuji nishiki narapark sumo miyajima himeji mitsukoshi goldengai shibuyasky imahan otagi itoya
 sushi ramen sukiyaki unagi depachika ekiben konbini matcha st_tamago k_seven k_lawson`);
score(4,`nihonbashi gyoen nezu nezujinja takao akihabara kappabashi tokyostation isetan nakano omoide manten irokawa nakiryu hikiniku nijo ginkakuji nanzenji toji kitano kurama kifune railway owariya ippodo pontocho osaka uji nikko kinosaki kamakura hakone mori dawn dome kabukiza imt edotokyo ajisaidori harajuku kakimori jimbocho yanakaginza kyotogyoen ichiwa kodaiji tofukuji sample oedo chionji yadoroku lion takeda jdmtour karaokekan manyo hands
 tonkatsu tempura soba yakitori okonomiyaki kaiseki kissaten ichigo sakuramochi parfait vending yudofu st_takoyaki st_wagyu st_dango st_melonpan st_yakitori st_ningyo k_family seveneleven d_ramune d_boss d_oiocha d_calpis d_kaku d_cornsoup d_melon ichiran chidorigafuchi meguro sumida kawagoe littletexas`);
score(3,`jisshi palace hamarikyu sengakuji skytree travelers haibara sekaido takashimaya wako komehyo parco ginzasix hannosuke tsujihan matsuya maisen chishakuin eikando seiryoji chotokuji nintendo daiichi izuju kaneyo okutan smart kyukyodo kaikado takashimayak kobe fuji toyota hokusai seikomuseum swordmuseum tobikan tokyotower samurairest batting gashapon shimokita retroarcade nonbei bluenote pitinn highfive jackroad shellman loft muji donki kiddyland pokemon mandarake beams okura tsite aoyamasquare ozuwashi edoya ibasen ubukeya kiya ameyoko amazake kyohaku manga kawai kyocera gearkyoto funaoka gekkeikan aritsugu ichizawa sousou nintendokyoto rockingchair cupnoodles eagle morioka pigment ameshin kosugi gaikaku keibun naito
 karaage morning takenoko taiyaki sake highball cream st_taiyaki st_korokke st_senbei st_taco st_softcream st_karaage st_yakiimo st_ichigo d_mitsuya d_pocari d_yakult d_kocha d_asahi d_kirin d_sapporo d_horoyoi d_ayataka uenopark lily d_alinamin d_konjac d_c1000 d_kireto d_ukon d_hepalyse d_chocola d_chocola_s`);
score(2,`yodo rasin bestvintage mapcamera kabukichotower benfiddich uniqlo towerrecords yodobashi berberjin ragtag escamoteur womb
 st_crepe d_cclemon d_aquarius d_oronamin d_georgia d_royal d_hoppy d_onecup d_ilohas`);
score(1,`d_lipovitan d_strong`);
score(5,'p_games');score(4,'p_anime p_kawaii p_purikura p_jdm p_yourname');score(3,'p_kaiju p_idol p_cosplay');
// tours and classes, by the title used in TOURS
// weird and wonderful
score(4,'gotokuji yasui genkoan monkeypark lionhead');score(3,'nitele masakado parasite clearloo guillotine hellwell mimizuka');score(2,'kappadera unko mikane gatetower');
score(4,'tocho wanko zauo koshindo zeniarai kandam suzumushi');score(3,'hanayashiki drum daikon okuno vampire ninja harukor vowz higashihongan goo seimei kuginuki issen karafune bunny tanukidani billiken isshinji ningyoclock');score(2,'shakaden onigirijinja marufukuro kaleido denden nyan');
// boutiques
score(4,'issey dsmg call kapital minakyoto hosoo');score(3,'porter badour kaneko tabio human1928 kapitalkyoto sukima nanamica aands ca4la');score(2,'fil');
window.RATETOURS={'Daikoku car meet, by night':4,'Sushi making in samurai dress':4,'Samurai sword class':4,'Sumo show in Shinjuku':3,'Private family food tour, Shinjuku':4,'Go-karts through Shibuya':1,'Gion hidden gems and geisha culture':4,'Tea ceremony near Kiyomizu':4,'One-hour geisha show':4,'Kimono and tea at Nishiki':3,'Fushimi sake breweries':3};
window.RATEWORD=['','Only if you\'re right there','If it\'s your thing','Good if you\'re close','Go out of your way','Don\'t miss it'];
// Pictures for tours and classes: the listing's own (loaded from Viator, not copied here), then one of ours for offline.
window.TOURPICS={
"Daikoku car meet, by night": [
"https://media-cdn.tripadvisor.com/media/attractions-splice-spp-360x240/r/34/47/30/5b/caption.jpg",
"jdmtour"
],
"Sushi making in samurai dress": [
"https://media-cdn.tripadvisor.com/media/attractions-splice-spp-360x240/r/34/ea/3f/7b/caption.jpg",
"sushi"
],
"Samurai sword class": [
"https://media-cdn.tripadvisor.com/media/attractions-splice-spp-360x240/12/78/54/64.jpg",
"swordmuseum"
],
"Sumo show in Shinjuku": [
"https://media-cdn.tripadvisor.com/media/attractions-splice-spp-360x240/r/33/13/8a/e0/caption.jpg",
"sumo"
],
"Private family food tour, Shinjuku": [
"https://media-cdn.tripadvisor.com/media/attractions-splice-spp-360x240/15/b4/69/50.jpg",
"omoide"
],
"Go-karts through Shibuya": [
"https://media-cdn.tripadvisor.com/media/attractions-splice-spp-360x240/r/33/b6/75/50/caption.jpg",
"ph_scramble"
],
"Gion hidden gems and geisha culture": [
"https://media-cdn.tripadvisor.com/media/attractions-splice-spp-360x240/16/5d/14/b0.jpg",
"gion"
],
"Tea ceremony near Kiyomizu": [
"https://media-cdn.tripadvisor.com/media/attractions-splice-spp-360x240/13/e6/91/16.jpg",
"matcha"
],
"One-hour geisha show": [
"https://media-cdn.tripadvisor.com/media/attractions-splice-spp-360x240/17/0e/f7/f8.jpg",
"s/gion-1"
],
"Kimono and tea at Nishiki": [
"https://media-cdn.tripadvisor.com/media/attractions-splice-spp-360x240/r/33/9a/0a/81/caption.jpg",
"lily"
],
"Fushimi sake breweries": [
"https://media-cdn.tripadvisor.com/media/attractions-splice-spp-360x240/07/6c/2c/e4.jpg",
"gekkeikan"
],
"Tokyo experiences": [
"",
"sumo"
],
"Japan cultural experiences": [
"",
"uji"
]
};
