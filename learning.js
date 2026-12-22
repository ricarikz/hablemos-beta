// Translations are aligned with the stable phrase IDs in content.js.
// A row has [English, Tagalog] pairs for each Spain variant; Mexico overrides
// are supplied when the meaning differs. These are natural equivalents.
const translations = [
[['Inside is better, please.','Sa loob na lang, please.'],['Inside, thanks.','Sa loob, salamat.'],['Can we sit inside?','Pwede ba kaming umupo sa loob?']],
[['That table over there is fine, thanks.','Okay na yung mesa doon, salamat.'],['There is fine.','Okay na diyan.'],['Can we sit there?','Pwede ba kaming umupo doon?']],
[['What do you recommend for us?','Ano ang maire-recommend mo sa amin?'],['What’s good?','Ano ang masarap?'],['What’s the speciality?','Ano ang specialty ninyo?']],
[['Could we have two small draught beers, please?','Dalawang maliit na beer na galing sa gripo, please.'],['Two small draught beers, thanks.','Dalawang maliit na draft beer, salamat.'],['Can we order two beers?','Pwede ba kaming umorder ng dalawang beer?']],
[['Do you have anything that isn’t spicy?','May hindi ba kayong maanghang?'],['Something that isn’t spicy, please.','Yung hindi maanghang, please.'],['Is this spicy?','Maanghang ba ito?']],
[['Could you bring us the bill, please?','Pwede bang pakidala ang bill namin?'],['The bill, thanks.','Yung bill, salamat.'],['Can we pay?','Pwede na ba kaming magbayad?']],
[['No need, thanks.','Hindi na, salamat.'],['No, thanks. That’s fine as it is.','Hindi na, salamat. Okay na yan.'],['I don’t need a copy, thanks.','Hindi ko na kailangan ng kopya, salamat.']],
[['Could I have an americano with soy milk, please?','Pwede bang isang americano na may soy milk?'],['An americano with soy milk, thanks.','Isang americano na may soy milk, salamat.'],['Do you have soy milk?','May soy milk ba kayo?']],
[['Could I have a cortado, please?','Pwede bang isang cortado?'],['An espresso, thanks.','Isang espresso, salamat.'],['Do you have cortado?','May cortado ba kayo?']],
[['Could I have bread with tomato, please?','Pwede bang tinapay na may kamatis?'],['An ensaimada, thanks.','Isang ensaymada, salamat.'],['What do you have for breakfast?','Anong meron kayo para sa almusal?']],
[['Can I pay by card?','Pwede bang magbayad gamit ang card?'],['By card, if possible?','Pwede bang card?'],['Do you accept cards?','Tumatanggap ba kayo ng card?']],
[['Is everything already paid?','Bayad na ba lahat?'],['Has it already been paid?','Bayad na ba?'],['Is the ride paid for in the app?','Bayad na ba ang ride sa app?']],
[['Can we put the suitcases in the boot?','Pwede bang ilagay ang mga maleta sa trunk?'],['Shall we open the boot?','Buksan natin ang trunk?'],['Can you help us with our suitcases?','Pwede mo ba kaming tulungan sa mga maleta?']],
[['Right here is fine, thanks.','Dito na lang, salamat.'],['Here, thanks.','Dito, salamat.'],['Can you drop us off here?','Pwede mo ba kaming ibaba dito?']],
[['Have a good night.','Magandang gabi sa iyo.'],['See you, thanks.','Sige, salamat.'],['Good night.','Magandang gabi.']],
[['Do you have these, please?','Meron ba kayo nitong ganito?'],['Do you have this?','Meron ba kayo nito?'],['Can you show me that one?','Pwede mo bang ipakita sa akin yan?']],
[['Could I have a bottle of water and a SIM card, please?','Pwede bang isang bote ng tubig at isang SIM card?'],['Still water, thanks.','Tubig na walang gas, salamat.'],['Do you have SIM cards?','May SIM card ba kayo?']],
[['How much is it?','Magkano ito?'],['How much is the total?','Magkano lahat?'],['What is its price?','Magkano ang presyo nito?']],
[['No bag needed, thanks.','Hindi na kailangan ng bag, salamat.'],['Without a bag, thanks.','Wag na ang bag, salamat.'],['I don’t need a bag, thanks.','Hindi ko na kailangan ng bag, salamat.']],
[['Hello, I have a reservation under the name of…','Hello, may reservation ako sa pangalan ni…'],['I have a reservation.','May reservation ako.'],['Can we check in?','Pwede na ba kaming mag-check in?']],
[['Can we leave our bags here, please?','Pwede ba naming iwan dito ang mga maleta?'],['Can you keep our bags for us?','Pwede ba ninyong itago muna ang mga maleta namin?'],['Is there luggage storage?','May mapag-iiwanan ba ng maleta?']],
[['We’re on holiday. We’re loving it.','Nagbabakasyon kami. Gustong-gusto namin dito.'],['We’re on holiday.','Nagbabakasyon kami.'],['And you, are you from here?','Ikaw, taga-rito ka ba?']],
[['Sorry, can you repeat that more slowly?','Sorry, pwede bang ulitin nang mas mabagal?'],['What was that? Sorry.','Ano ulit? Sorry.'],['Can you repeat it?','Pwede mo bang ulitin?']],
[['That’s fine, thank you very much.','Okay na yan, maraming salamat.'],['Alright, thanks.','Sige, salamat.'],['Nothing else needed, thanks.','Wala nang kailangan, salamat.']],
[['Could I have a glass of wine, please?','Pwede bang isang baso ng wine?'],['An orange juice, thanks.','Isang orange juice, salamat.'],['What wines do you have?','Anong mga wine ang meron kayo?']],
[['Then what do you recommend for us?','Ano na lang ang maire-recommend mo sa amin?'],['Something else then, thanks.','Iba na lang, salamat.'],['Do you have potatoes or a small snack?','May patatas ba o kahit anong maliit na snack?']],
[['No worries, I can pay in cash.','Okay lang, pwede akong magbayad ng cash.'],['Cash, then.','Cash na lang.'],['Is there an ATM nearby?','May ATM ba malapit dito?']],
[['Enjoy your meal!','Enjoy sa pagkain!'],['Enjoy your meal!','Enjoy sa pagkain!'],['Thank you very much, you too.','Maraming salamat, ikaw din.']],
[['Good morning. Have a good day.','Magandang umaga. Ingat sa araw mo.'],['Good morning.','Magandang umaga.'],['See you, take care.','Sige, ingat.']]
];
const mexicoOverrides = {
  3:{0:['Could we have two beers, please?','Dalawang beer, please.'],1:['Two beers, please. (casual)','Dalawang beer, please.']},
  4:{0:['Could you make it without spice, please?','Pwede bang gawin itong hindi maanghang?'],1:['No spice, please.','Wag maanghang, please.'],2:['Do you have a salsa that isn’t spicy?','May salsa ba kayong hindi maanghang?']},
  6:{0:['No, all good, thanks.','Hindi na, okay na, salamat.'],1:['No, thanks.','Hindi na, salamat.'],2:['I don’t need the receipt, thanks.','Hindi ko na kailangan ng resibo, salamat.']},
  9:{0:['Could I have chilaquiles, please?','Pwede bang umorder ng chilaquiles?'],1:['A sweet bread, thanks.','Isang matamis na tinapay, salamat.']},
  10:{1:['By card, please.','Card na lang, please.']},
  12:{1:['Could you open the boot for us?','Pwede bang pakibukas ang trunk?']},
  18:{0:['I don’t need a bag, thanks.','Hindi ko na kailangan ng bag, salamat.'],2:['That’s fine, thanks.','Okay na yan, salamat.']},
  20:{2:['Do you have luggage storage?','May mapag-iiwanan ba kayo ng maleta?']},
  22:{1:['Pardon?','Ano po ulit?']},
  23:{1:['That’s fine, thanks.','Okay na, salamat.'],2:['No, all good, thanks.','Hindi na, okay na, salamat.']},
  25:{2:['Do you have potatoes or a snack?','May patatas ba o snack?']}
};
function meaning(i,j,r){return (r&&mexicoOverrides[i]?.[j])||translations[i][j]}
const tagNotes=[
'Mejor = mas okay / mas gusto. Preference ito, hindi utos.',
'Está bien = okay na. Magdagdag ng gracias para friendly.',
'Nos = para sa amin. Recomiendas (tú) / recomienda (usted) — parehong humihingi ng recommendation.',
'Dos = dalawa; plural ang cañas o cervezas. Caña = maliit na draft beer sa Spain.',
'Sin = walang. Que no pique = yung hindi maanghang.',
'Nos = para sa amin. La cuenta = ang bill. Ang tanong ay mas malumanay kaysa utos.',
'No hace falta = hindi na kailangan. Hindi mo kailangang sabihing no lang.',
'Un americano: masculine ang café. Con = may kasamang; soja/soya = soy.',
'Un cortado: masculine. Ang cortado ay espresso na may kaunting gatas.',
'Pan con tomate at chilaquiles ay magkaibang local breakfast. Un/una ang article ayon sa noun.',
'Puedo = pwede ako. Pagar = magbayad. Con tarjeta = gamit ang card.',
'Ya = na/already. Está pagado = bayad na.',
'Podemos = pwede kami. Las maletas = mga maleta. Maletero (Spain), cajuela (Mexico).',
'Aquí mismo = dito mismo. Nos = kaming dalawa.',
'Que tengas/tenga… = pagbati na parang “ingat” o “have a good…”. Tenga ay mas formal.',
'Estos = mga ito (masculine). Esto = ito, kapag hindi mo pinapangalanan ang bagay.',
'Una botella = isang bote. De agua = ng tubig. Chip = SIM sa Mexico.',
'Cuánto = magkano/gaano karami. Cuánto es = magkano lahat.',
'Sin bolsa = walang bag. Gracias acknowledges the offer.',
'Tengo = mayroon ako. Una reserva/reservación = isang reservation. A nombre de = sa pangalan ni.',
'Podemos = pwede kami. Dejar = iwan. Aquí = dito.',
'Estamos = kami ay/nandito kami. De vacaciones = nagbabakasyon. Nos está encantando = gustong-gusto namin.',
'Me lo puedes repetir = pwede mo bang ulitin sa akin. Más despacio = mas mabagal.',
'Así = ganito. Está bien = okay na. Hindi ito abrupt na pagtanggi.',
'Una copa = isang wine glass. De vino = ng wine. Zumo (Spain), jugo (Mexico) = juice.',
'Entonces = kung ganun / so. Magandang transition kapag wala ang unang order.',
'No pasa nada / no hay problema = okay lang. En efectivo = cash.',
'Que aproveche / provecho = friendly greeting sa mga kumakain.',
'Buenos días = magandang umaga. Que te/le vaya bien = ingat / have a good one.'
];
const promptTagalog=[
['Sa loob o sa terrace?','Anong iinumin ninyo?','Alam na ba ninyo ang o-orderin?','May iba pa?','Gusto ninyo ng kopya ng resibo?','Sorry, ubos na iyon.'],
['Magandang umaga! Ano ang order mo?','May kakainin pa?','Paano ka magbabayad?','Gusto mo ng resibo?','Wala kaming soy milk.'],
['Hello! May maleta ba kayo?','Nag-book ba kayo ng sasakyan sa app?','Dito ko ba kayo ibababa?','Sige, ingat!','Sarado ang kalsada. Dito na lang ba malapit?'],
['Hello, ano ang kailangan mo?','May iba pa?','Kukunin mo rin ba ito?','Kailangan mo ba ng bag?','Hindi gumagana ang card terminal ngayon.'],
['Hello, may reservation ba kayo?','Hindi pa ready ang kuwarto.','Nagbabakasyon ba kayo dito?','May iba pa ba akong maitutulong?','Sorry, anong oras ulit ang dating ninyo?']
];
const lessons = [
{title:'Un, una, uno',sub:'Isang vs. isa lang',en:'Un is used before a masculine noun, una before a feminine noun. Without repeating the noun, use uno (masculine) or una (feminine).',tl:'Isang = un o una, depende sa noun. Kapag hindi na inuulit ang noun, isa lang = solo uno (masculine) o solo una (feminine).',examples:[['un café','isang kape','a coffee'],['una cerveza','isang beer','a beer'],['solo uno / solo una','isa lang','just one']],questions:[
['¿Me pones ___ café?','Pwede bang isang kape?','Could I have a coffee?',['un','una','uno'],0,'café = el café (masculine); un before the noun.','Café = el café, masculine. Un kapag kasunod ang noun.'],
['Quería ___ cerveza.','Gusto ko sana ng isang beer.','I’d like a beer.',['un','una','uno'],1,'Cerveza is feminine: la cerveza.','Cerveza = la cerveza, kaya una.'],
['¿Cuántos cortados? Solo ___, gracias.','Ilang cortado? Isa lang, salamat.','How many cortados? Just one, thanks.',['un','una','uno'],2,'Cortado is masculine and omitted, so uno stands alone.','Hindi na inulit ang cortado, kaya uno.'],
['¿Cuántas copas? Solo ___, gracias.','Ilang wine glass? Isa lang, salamat.','How many glasses? Just one, thanks.',['un','una','uno'],1,'Copa is feminine; una works alone as well.','Copa ay feminine. Una kahit walang kasunod na noun.'],
['Tenemos ___ problema.','May problema kami.','We have a problem.',['un','una','uno'],0,'Problema is masculine despite ending in -a.','El problema: exception sa -a pattern.']
]},
{title:'El, la, los, las',sub:'Learn nouns with their articles',en:'El/la mean “the” for singular nouns; los/las are plural. Learn the article with the word, not the word alone.',tl:'El/la = ang (singular). Los/las = ang mga (plural). Isama palagi ang article sa pag-aaral ng noun.',examples:[['el vaso / los vasos','ang baso / mga baso','the glass / glasses'],['la mesa / las mesas','ang mesa / mga mesa','the table / tables']],questions:[
['¿Dónde está ___ baño?','Nasaan ang banyo?','Where is the bathroom?',['el','la','los','las'],0,'El baño is masculine.','El baño, masculine.'],
['¿Nos trae ___ cuenta?','Pwede bang pakidala ang bill?','Could you bring us the bill?',['el','la','los','las'],1,'La cuenta is feminine.','La cuenta, feminine.'],
['¿Dónde están ___ maletas?','Nasaan ang mga maleta?','Where are the suitcases?',['el','la','los','las'],3,'Maletas is feminine plural, so las.','Mga maleta: feminine plural = las.'],
['¿Están limpios ___ vasos?','Malinis ba ang mga baso?','Are the glasses clean?',['el','la','los','las'],2,'Vasos is masculine plural.','Mga baso = los vasos.']
]},
{title:'Masculine or feminine?',sub:'Patterns, not absolute rules',en:'-o is often masculine, -a often feminine; -ción and -dad are usually feminine. Some familiar exceptions: el día, el mapa, el problema, la mano, la foto. Agua is feminine but takes el/un immediately before the stressed a sound.',tl:'Madalas masculine ang -o at feminine ang -a, pero hindi palagi. -ción at -dad ay kadalasang feminine. El día, el mapa, el problema, la mano at la foto ay exceptions. El agua/un agua dahil stressed ang unang a; feminine pa rin ito.',examples:[['el mapa','ang mapa','the map'],['la mano','ang kamay','the hand'],['el agua fría','ang malamig na tubig','the cold water']],questions:[
['¿Tiene ___ mapa?','May mapa ba kayo?','Do you have a map?',['un','una'],0,'Mapa is masculine despite -a.','El mapa, exception.'],
['¿Puedo hacer ___ foto?','Pwede ba akong kumuha ng litrato?','Can I take a photo?',['un','una'],1,'Foto is feminine (short for fotografía).','La foto (mula sa fotografía), feminine.'],
['¿Dónde está ___ estación?','Nasaan ang istasyon?','Where is the station?',['el','la'],1,'Estación is feminine, as most nouns ending in -ción.','-ción ay karaniwang feminine.'],
['Quiero ___ agua fría.','Gusto ko ng malamig na tubig.','I want a cold water.',['un','una'],0,'Un agua is usual before stressed a; fría stays feminine.','Un agua dahil stressed ang a, pero fría pa rin.']
]},
{title:'Singular & plural',sub:'Isa, dalawa, marami',en:'Most nouns ending in a vowel take -s; nouns ending in a consonant often take -es. Articles and adjectives agree in number.',tl:'Kapag marami, madalas dagdag -s sa dulo ng vowel at -es sa consonant. Sumusunod din ang article at adjective sa bilang.',examples:[['una copa → dos copas','isang copa → dalawang copa','one glass → two glasses'],['un hotel → dos hoteles','isang hotel → dalawang hotel','one hotel → two hotels']],questions:[
['Dos ___, por favor.','Dalawang kape, please.','Two coffees, please.',['café','cafés','café​es'],1,'Café ends in a vowel: cafés.','Dalawa, kaya cafés.'],
['¿Hay dos ___ libres?','May dalawang libreng mesa ba?','Are two tables free?',['mesa','mesas'],1,'Mesa takes -s.','Mesa + s dahil dalawa.'],
['Buscamos dos ___.','Naghahanap kami ng dalawang hotel.','We’re looking for two hotels.',['hotel','hotels','hoteles'],2,'Hotel ends in a consonant: hoteles.','Hotel + es.'],
['Dos ___ de agua, por favor.','Dalawang baso ng tubig, please.','Two glasses of water, please.',['vaso','vasos'],1,'Baso → vaso, plural vasos.','Baso = vaso; dalawa = vasos.']
]},
{title:'Describing things',sub:'Frío, fría, fríos, frías',en:'Adjectives ending in -o usually change to -a for feminine nouns. Grande, suave and caliente do not change for gender, but do change for plural.',tl:'Kailangang tumugma ang adjective sa noun. Frío para sa el café; fría para sa la cerveza. Grande, suave at caliente ay parehong form sa masculine/feminine.',examples:[['un café frío','malamig na kape','cold coffee'],['una cerveza fría','malamig na beer','cold beer'],['dos cervezas frías','dalawang malamig na beer','two cold beers']],questions:[
['Quería una cerveza ___.','Gusto ko sana ng malamig na beer.','I’d like a cold beer.',['frío','fría','fríos'],1,'Cerveza is feminine singular.','La cerveza, kaya fría.'],
['Dos copas de vino ___.','Dalawang baso ng white wine.','Two glasses of white wine.',['blanco','blanca','blancas'],0,'Blanco describes vino, not copas.','Vino ang dini-describe, hindi copas.'],
['Una mesa ___, por favor.','Isang malaking mesa, please.','A large table, please.',['granda','grande','grandes'],1,'Grande does not change for gender.','Grande sa masculine at feminine.'],
['Dos cervezas ___, gracias.','Dalawang malamig na beer, salamat.','Two cold beers, thanks.',['fría','fríos','frías'],2,'Feminine plural: frías.','Feminine + plural = frías.']
]},
{title:'Pronouns & speaking for us',sub:'Ako, ikaw, kami, tayo',en:'Yo = I, tú/usted = you, nosotros/nosotras = we (both kami and tayo). Me = to/for me; nos = to/for us. Spain uses vosotros/vosotras and os informally for plural you; Mexico uses ustedes.',tl:'Yo = ako, tú/usted = ikaw/kayo (usted mas formal), nosotros/nosotras = kami o tayo. Me = sa akin; nos = sa amin. Spain: vosotros/vosotras at os para sa kayo (informal). Mexico: ustedes.',examples:[['¿Me puede traer…?','Pwede bang dalhin sa akin…?','Could you bring me…?'],['¿Nos puede traer…?','Pwede bang dalhin sa amin…?','Could you bring us…?'],['Nosotras estamos de vacaciones.','Nagbabakasyon kami (dalawang babae).','We’re on holiday (women).']],questions:[
['¿___ trae dos cafés?','Pwede bang dalhan kaming dalawa ng kape?','Could you bring us two coffees?',['Me','Nos','Te'],1,'Nos refers to both of you as recipients.','Nos = sa amin.'],
['___ estoy de vacaciones.','Nagbabakasyon ako.','I’m on holiday.',['Yo','Nosotras','Tú'],0,'Yo goes with estoy; Spanish often omits yo.','Ako = yo; madalas omitted ang yo.'],
['___ estamos de vacaciones.','Nagbabakasyon kami (mga babae).','We’re on holiday (women).',['Yo','Ella','Nosotras'],2,'Nosotras is an all-female we; estamos already signals we.','Nosotras = kami/tayo na puro babae.'],
['¿___ puedo ayudar?','Pwede ba kitang tulungan? (informal)','Can I help you? (informal)',['Te','Me','Nos'],0,'Te refers to the person being addressed informally.','Te = sa iyo/ikaw bilang object.']
]},
{title:'Spanish you already know',sub:'Familiar Filipino words',en:'Recognise the familiar roots, but learn Spanish spelling, pronunciation and article together.',tl:'Maraming familiar na salita! Aralin ang spelling, tunog at article nang magkakasama; hindi kailangan magsimula sa zero.',examples:[['la mesa','mesa','table'],['la silla','silya','chair'],['el vaso','baso','glass'],['la cuchara','kutsara','spoon'],['el tenedor','tinidor','fork'],['el plato','plato','plate'],['la taza','tasa','cup'],['la cocina','kusina','kitchen'],['la ventana','bintana','window'],['el cuarto','kuwarto','room'],['el recibo','resibo','receipt'],['el precio','presyo','price'],['la familia','pamilya','family'],['el trabajo','trabaho','work']],questions:[
['¿Me trae una ___?','Pwede bang pakidala ang kutsara?','Can you bring me a spoon?',['cuchara','cocina','taza'],0,'Kutsara is related to cuchara. Learn la cuchara.','Kutsara → la cuchara.'],
['¿Me da el ___?','Pwede bang pakibigay ang resibo?','Could you give me the receipt?',['plato','recibo','precio'],1,'Resibo → recibo.','Resibo → el recibo.'],
['¿Cuánto cuesta este ___?','Magkano ang kuwartong ito?','How much does this room cost?',['cuarto','cuchara','vaso'],0,'Kuwarto → cuarto.','Kuwarto → el cuarto.'],
['Quería un ___ de agua.','Gusto ko sana ng isang baso ng tubig.','I’d like a glass of water.',['vaso','mesa','plato'],0,'Baso → vaso.','Baso → el vaso.']
]},
{title:'Familiar words, different meanings',sub:'False friends & changed meanings',en:'Some familiar borrowed words changed meaning in Filipino. Learn the actual Spanish intention, not just the familiar sound.',tl:'May mga salitang pamilyar ang tunog pero iba ang meaning sa Spanish. Intention muna, hindi literal translation.',examples:[['seguro','sigurado (hindi “siguro/maybe”)','sure / certain'],['siempre','palagi (hindi “siyempre”)','always'],['claro que sí','oo naman / siyempre','of course'],['quizá / tal vez','siguro / baka','maybe'],['gratis','libre, walang bayad','free of charge'],['libre','bakante / malaya','available / free'],['gusto','panlasa / kasiyahan','taste / pleasure']],questions:[
['___ llueva mañana.','Baka umulan bukas.','Maybe it will rain tomorrow.',['Quizá','Siempre','Claro que sí'],0,'Quizá means maybe; seguro suggests certainty.','Quizá = siguro/baka; seguro = sigurado.'],
['Voy allí ___.','Palagi akong pumupunta doon.','I always go there.',['siempre','seguro','gratis'],0,'Siempre = always, not of course.','Siempre = palagi, hindi siyempre.'],
['¿Puedo sentarme? — ¡___!','Pwede ba akong umupo? — Oo naman!','Can I sit down? — Of course!',['Claro que sí','Siempre','Tal vez'],0,'Claro que sí is an affirmative acknowledgement.','Claro que sí = oo naman/siyempre.'],
['¿El wifi es ___?','Libre ba ang wifi (walang bayad)?','Is the Wi-Fi free of charge?',['gratis','seguro','siempre'],0,'Gratis means no charge.','Gratis = walang bayad.']
]}
];
// Short, literal chunk explanations shown only when the chunk appears in the response.
const chunkGlossary = [
['nos está encantando','gustong-gusto namin','we’re loving it'],
['estamos de vacaciones','nagbabakasyon kami','we’re on holiday'],
['no hace falta','hindi na kailangan','there is no need'],
['así está bien','okay na yan','that is fine as it is'],
['no pasa nada','okay lang','no worries'],
['no hay problema','walang problema','no problem'],
['me lo puede repetir','pwede bang ulitin sa akin','could you repeat it to me'],
['me lo puedes repetir','pwede mo bang ulitin sa akin','can you repeat it to me'],
['más despacio','mas mabagal','more slowly'],
['nos pones','pwede mo kaming bigyan/servan','could you get us'],
['me pones','pwede mo akong bigyan/servan','could you get me'],
['nos trae','pakidala sa amin','could you bring us'],
['me trae','pakidala sa akin','could you bring me'],
['qué nos recomiendas','ano ang recommendation mo sa amin','what do you recommend for us'],
['qué nos recomienda','ano ang recommendation ninyo sa amin','what do you recommend for us'],
['podemos','pwede kami/tayo','can we'],
['puedo','pwede ako','can I'],
['tenéis','meron ba kayo (informal plural, Spain)','do you have'],
['tienen','meron ba kayo','do you have'],
['tiene','meron ba kayo (formal singular)','do you have'],
['tengo','mayroon ako','I have'],
['una botella','isang bote (feminine)','a bottle'],
['una copa','isang wine glass (feminine)','a glass'],
['un americano','isang americano (masculine)','an americano'],
['un cortado','isang cortado (masculine)','a cortado'],
['dos cañas','dalawang maliit na draft beer','two small draught beers'],
['dos cervezas','dalawang beer','two beers'],
['la cuenta','ang bill','the bill'],
['sin picante','walang anghang','without spice'],
['que no pique','yung hindi maanghang','that isn’t spicy'],
['con leche','may gatas','with milk'],
['con tarjeta','gamit ang card','by card'],
['en efectivo','cash','in cash'],
['a nombre de','sa pangalan ni','under the name of'],
['aquí mismo','dito mismo','right here'],
['las maletas','ang mga maleta','the suitcases'],
['ya está','tapos/okay na','is already'],
['pagado','bayad','paid'],
['por favor','pakiusap / please','please'],
['gracias','salamat','thank you'],
['mejor','mas gusto / mas okay','preferably'],
['entonces','kung ganun / so','then / so'],
['cuánto','magkano / gaano karami','how much'],
['otra','iba pa / isa pa (feminine)','another (feminine)']
];
