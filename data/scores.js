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
window.RATETOURS={'Daikoku car meet, by night':4,'Sushi making in samurai dress':4,'Samurai sword class':4,'Sumo show in Shinjuku':3,'Private family food tour, Shinjuku':4,'Go-karts through Shibuya':1,'Gion hidden gems and geisha culture':4,'Tea ceremony near Kiyomizu':4,'One-hour geisha show':4,'Kimono and tea at Nishiki':3,'Fushimi sake breweries':3};
window.RATEWORD=['','Only if you\'re right there','If it\'s your thing','Good if you\'re close','Go out of your way','Don\'t miss it'];
