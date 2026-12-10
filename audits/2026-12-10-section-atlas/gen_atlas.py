#!/usr/bin/env python3
"""Remplace la section Atlas sonore (#neo-creer / #neo-atlas) des 6 pages Neotone."""
import re, sys, pathlib

ROOT = pathlib.Path('/Users/davidlesage/CLAUDE/site-vitrine/public')
IMG = '/handpan-app/img/neotone-v2/atlas'
VUE_H = {'fr': 730, 'en': 730, 'es': 706, 'de': 730, 'hu': 730, 'zh': 730}

REGIONS = ['celtique', 'orient', 'afrique', 'japon', 'iles']
GAMMES = {
    'celtique': 'Amara · Celtic Major · Dorian · Aeolian · B‑Mourn',
    'orient': 'Hijaz · Hijaz Kar · Romanian Hijaz · Maqam Rast · Maqam Nahawand',
    'afrique': 'Pygmy · Low Pygmy · Ashakiran · Saladin · Equinox',
    'japon': 'Akebono · Kokin‑Joshi · Iwato · Hirajoshi · Sakura',
    'iles': 'Sabye · Jibuk · Paradise · Voyager · Lydian',
}

T = {
'fr': dict(
  sur='Découvrir des gammes', grand='L’Atlas sonore',
  h2='Ne retiens plus des noms de gammes. Voyage.',
  lead='Amara, Kurd, Hijaz… Ces noms ne te disent pas ce que tu vas ressentir. Dans l’Atlas, tu pars d’une région du monde. Chaque gamme t’est racontée en une phrase, tu l’écoutes, et elle se pose sur ton handpan, dans la tonalité que tu choisis.',
  vue_alt='L’Atlas sonore dans l’app, vue classique : la région Celtique, la gamme Amara en ré, sa phrase « La gamme la plus populaire. Naturelle, fluide et nostalgique comme la pluie. » et le bouton Démo musicale ; à gauche, Amara posée sur le handpan et ses accords Dm, F, Am.',
  vue_cap='Celtique, Amara en ré : la gamme est déjà sur le handpan, ses accords juste en dessous.',
  mention='Atlas sonore, vue classique (Découvrir › Atlas sonore). Captures de l’app, telles qu’elles s’affichent.',
  voyage='Cinq escales, parmi huit régions du monde',
  rail='Les régions de l’Atlas sonore', prev='Région précédente', next='Région suivante',
  regions={
    'celtique': ('Celtique', 'Amara en ré', 'Forêts de brume et vieilles légendes', 'C’est ici que vit Amara, la gamme que tout le monde cite. L’Atlas te dit simplement ce qu’elle est : naturelle, fluide, nostalgique comme la pluie.'),
    'orient': ('Orient', 'Hijaz en la', 'Les vents chauds du désert', 'Hijaz et ses deux notes serrées d’un demi-ton : une tension qui envoûte, aux couleurs du flamenco et de l’Orient.'),
    'afrique': ('Afrique', 'Pygmy en fa', 'Les rythmes de la terre', 'Pygmy, douce et terreuse, inspirée des chants à plusieurs voix des Aka. Cinq notes, et tout de suite la transe.'),
    'japon': ('Japon', 'Hirajoshi en mi', 'Jardins zen, koto et cerisiers', 'Hirajoshi, la gamme classique du koto : élégante, retenue, cinq notes qui laissent de la place au silence.'),
    'iles': ('Îles', 'Sabye en sol', 'Lagon bleu, horizon ouvert', 'Sabye, l’espoir pur : lumineuse, aérienne, résolument positive. Des intervalles réguliers, sans frottement.'),
  },
  alt_carte='L’Atlas sonore, région {r} : la gamme {s}, ses notes, sa phrase d’explication, sa nature, et le bouton Démo musicale.',
  gestes='Trois gestes, et la gamme est à toi',
  etapes=[
    ('Comprendre', 'Sous le nom, une phrase dit le caractère de la gamme. Puis sa nature, majeure ou mineure, et ce qui la rend singulière.'),
    ('Écouter', '« ✨ Démo musicale » joue une courte pièce, de 15 à 25 secondes, écrite dans le style de la gamme.'),
    ('Jouer dans ta tonalité', 'Touche la note au centre : les douze tonalités s’ouvrent en fleur. Tu choisis, et la gamme se pose aussitôt sur ton handpan, avec ses accords.'),
  ],
  fleur_alt='Le choix de la tonalité dans l’Atlas sonore : les douze notes en couleurs disposées en fleur autour de la tonalité actuelle, ré.',
  fleur_cap='Les douze tonalités, en fleur autour de la note du centre.',
  neo_titre='Et sur ton Neotone ?',
  neo='Avec Neotone Connexion, dans Studio, « ⚡ Charger la gamme sur mon Neotone » l’envoie sur ton instrument : compte une à deux minutes. Envie de l’entendre avant ? « Essayer avec le son de l’app » : ton Neotone branché en USB sert de déclencheur, et l’app joue la gamme.',
  lien='Voir Neotone Connexion',
),
'en': dict(
  sur='Discover scales', grand='The Sound Atlas',
  h2='Stop memorising scale names. Travel.',
  lead='Amara, Kurd, Hijaz… Those names don’t tell you what you’ll feel. In the Atlas, you start from a region of the world. Each scale is told to you in one sentence, you listen to it, and it lands on your handpan, in the key you choose.',
  vue_alt='The Sound Atlas in the app, classic view: the Celtic region, the Amara scale in D, its line “The most popular scale. Natural, fluid, and nostalgic like rain.” and the Music Demo button; on the left, Amara laid out on the handpan with its chords Dm, F, Am.',
  vue_cap='Celtic, Amara in D: the scale is already on the handpan, its chords right below.',
  mention='Sound Atlas, classic view. Screenshots of the app, as it appears.',
  voyage='Five stops, among eight regions of the world',
  rail='The regions of the Sound Atlas', prev='Previous region', next='Next region',
  regions={
    'celtique': ('Celtic', 'Amara in D', 'Misty forests and old legends', 'This is where Amara lives, the scale everyone talks about. The Atlas simply tells you what it is: natural, fluid, nostalgic like rain.'),
    'orient': ('Orient', 'Hijaz in A', 'Warm desert winds', 'Hijaz and its two notes just a semitone apart: a spellbinding tension, with the colours of flamenco and the East.'),
    'afrique': ('Africa', 'Pygmy in F', 'The rhythms of the earth', 'Pygmy, soft and earthy, inspired by the many-voiced songs of the Aka. Five notes, and the trance begins.'),
    'japon': ('Japan', 'Hirajoshi in E', 'Zen gardens, koto and cherry blossoms', 'Hirajoshi, the classic koto scale: elegant, restrained, five notes that leave room for silence.'),
    'iles': ('Islands', 'Sabye in G', 'Blue lagoon, open horizon', 'Sabye, pure hope: luminous, airy, resolutely positive. Even intervals, nothing that rubs.'),
  },
  alt_carte='The Sound Atlas, {r} region: the {s} scale, its notes, its one-line explanation, its nature, and the Music Demo button.',
  gestes='Three gestures, and the scale is yours',
  etapes=[
    ('Understand', 'Under the name, one sentence gives the scale’s character. Then its nature, major or minor, and what makes it unique.'),
    ('Listen', '“✨ Music Demo” plays a short piece, 15 to 25 seconds long, written in the style of the scale.'),
    ('Play it in your key', 'Tap the note in the centre: the twelve keys open like a flower. You choose, and the scale lands on your handpan straight away, chords included.'),
  ],
  fleur_alt='Choosing the key in the Sound Atlas: the twelve notes in colour, arranged like a flower around the current key, D.',
  fleur_cap='The twelve keys, in a flower around the centre note.',
  neo_titre='And on your Neotone?',
  neo='With Neotone Connection, in Studio, “⚡ Load the scale onto my Neotone” sends it to your instrument: allow one to two minutes. Want to hear it first? “Try it with the app’s sound”: your Neotone, plugged in over USB, becomes the trigger and the app plays the scale.',
  lien='See Neotone Connection',
),
'es': dict(
  sur='Descubrir escalas', grand='El Atlas sonoro',
  h2='Deja de memorizar nombres de escalas. Viaja.',
  lead='Amara, Kurd, Hijaz… Esos nombres no te dicen lo que vas a sentir. En el Atlas, partes de una región del mundo. Cada escala se te cuenta en una frase, la escuchas, y se coloca en tu handpan, en la tonalidad que elijas.',
  vue_alt='El Atlas sonoro en la app, vista clásica: la región Celta, la escala Amara en re, su frase «La escala más popular. Natural, fluida y nostálgica como la lluvia.» y el botón Demostración musical; a la izquierda, Amara colocada en el handpan con sus acordes Dm, F, Am.',
  vue_cap='Celta, Amara en re: la escala ya está en el handpan, con sus acordes justo debajo.',
  mention='Atlas sonoro, vista clásica. Capturas de la app, tal como se muestra.',
  voyage='Cinco escalas, entre ocho regiones del mundo',
  rail='Las regiones del Atlas sonoro', prev='Región anterior', next='Región siguiente',
  regions={
    'celtique': ('Celta', 'Amara en re', 'Bosques de niebla y viejas leyendas', 'Aquí vive Amara, la escala que todos mencionan. El Atlas te dice simplemente lo que es: natural, fluida, nostálgica como la lluvia.'),
    'orient': ('Oriente', 'Hijaz en la', 'Los vientos cálidos del desierto', 'Hijaz y sus dos notas separadas por un semitono: una tensión que hechiza, con los colores del flamenco y de Oriente.'),
    'afrique': ('África', 'Pygmy en fa', 'Los ritmos de la tierra', 'Pygmy, suave y terrosa, inspirada en los cantos a varias voces de los aka. Cinco notas, y enseguida el trance.'),
    'japon': ('Japón', 'Hirajoshi en mi', 'Jardines zen, koto y cerezos', 'Hirajoshi, la escala clásica del koto: elegante, contenida, cinco notas que dejan sitio al silencio.'),
    'iles': ('Islas', 'Sabye en sol', 'Laguna azul, horizonte abierto', 'Sabye, la esperanza en estado puro: luminosa, etérea, decididamente positiva. Intervalos regulares, sin roces.'),
  },
  alt_carte='El Atlas sonoro, región {r}: la escala {s}, sus notas, su frase de explicación, su naturaleza y el botón Demostración musical.',
  gestes='Tres gestos, y la escala es tuya',
  etapes=[
    ('Comprender', 'Bajo el nombre, una frase describe el carácter de la escala. Después, su naturaleza, mayor o menor, y lo que la hace única.'),
    ('Escuchar', '«✨ Demostración musical» toca una pieza corta, de 15 a 25 segundos, escrita en el estilo de la escala.'),
    ('Tocar en tu tonalidad', 'Toca la nota del centro: las doce tonalidades se abren en flor. Eliges, y la escala se coloca al instante en tu handpan, con sus acordes.'),
  ],
  fleur_alt='La elección de la tonalidad en el Atlas sonoro: las doce notas en colores dispuestas en flor alrededor de la tonalidad actual, re.',
  fleur_cap='Las doce tonalidades, en flor alrededor de la nota del centro.',
  neo_titre='¿Y en tu Neotone?',
  neo='Con Conexión Neotone, en Studio, «⚡ Cargar la escala en mi Neotone» la envía a tu instrumento: cuenta de uno a dos minutos. ¿Quieres oírla antes? «Probar con el sonido de la app»: tu Neotone, conectado por USB, hace de disparador y la app toca la escala.',
  lien='Ver Conexión Neotone',
),
'de': dict(
  sur='Tonleitern entdecken', grand='Der Klangatlas',
  h2='Lern keine Tonleiternamen mehr auswendig. Geh auf Reisen.',
  lead='Amara, Kurd, Hijaz… Diese Namen sagen dir nicht, was du fühlen wirst. Im Atlas startest du bei einer Region der Welt. Jede Tonleiter wird dir in einem Satz erzählt, du hörst sie dir an, und sie liegt auf deiner Handpan, in der Tonart, die du wählst.',
  vue_alt='Der Klangatlas in der App, klassische Ansicht: die Region Keltisch, die Tonleiter Amara in D, ihr Satz „Der beliebteste Tonleiter. Natürlich, fließend und nostalgisch wie der Regen.“ und die Schaltfläche Musik-Demo; links Amara auf der Handpan mit ihren Akkorden Dm, F, Am.',
  vue_cap='Keltisch, Amara in D: Die Tonleiter liegt schon auf der Handpan, ihre Akkorde direkt darunter.',
  mention='Klangatlas, klassische Ansicht. Bildschirmfotos der App, so wie sie angezeigt wird.',
  voyage='Fünf Stationen, unter acht Regionen der Welt',
  rail='Die Regionen des Klangatlas', prev='Vorherige Region', next='Nächste Region',
  regions={
    'celtique': ('Keltisch', 'Amara in D', 'Nebelwälder und alte Legenden', 'Hier lebt Amara, die Tonleiter, von der alle sprechen. Der Atlas sagt dir einfach, was sie ist: natürlich, fließend, nostalgisch wie der Regen.'),
    'orient': ('Orient', 'Hijaz in A', 'Warme Wüstenwinde', 'Hijaz und seine zwei Töne im Halbtonabstand: eine Spannung, die verzaubert, in den Farben des Flamenco und des Orients.'),
    'afrique': ('Afrika', 'Pygmy in F', 'Die Rhythmen der Erde', 'Pygmy, sanft und erdig, inspiriert von den mehrstimmigen Gesängen der Aka. Fünf Töne, und schon beginnt die Trance.'),
    'japon': ('Japan', 'Hirajoshi in E', 'Zen-Gärten, Koto und Kirschblüten', 'Hirajoshi, die klassische Koto-Tonleiter: elegant, zurückhaltend, fünf Töne, die der Stille Raum lassen.'),
    'iles': ('Inseln', 'Sabye in G', 'Blaue Lagune, weiter Horizont', 'Sabye, reine Hoffnung: strahlend, luftig, durch und durch positiv. Gleichmäßige Abstände, keine Reibung.'),
  },
  alt_carte='Der Klangatlas, Region {r}: die Tonleiter {s}, ihre Töne, ihr Erklärungssatz, ihr Charakter und die Schaltfläche Musik-Demo.',
  gestes='Drei Handgriffe, und die Tonleiter gehört dir',
  etapes=[
    ('Verstehen', 'Unter dem Namen beschreibt ein Satz den Charakter der Tonleiter. Dann ihr Wesen, Dur oder Moll, und was sie besonders macht.'),
    ('Anhören', '„✨ Musik-Demo“ spielt ein kurzes Stück von 15 bis 25 Sekunden, geschrieben im Stil der Tonleiter.'),
    ('In deiner Tonart spielen', 'Tippe auf den Ton in der Mitte: Die zwölf Tonarten öffnen sich wie eine Blüte. Du wählst, und die Tonleiter liegt sofort auf deiner Handpan, mit ihren Akkorden.'),
  ],
  fleur_alt='Die Wahl der Tonart im Klangatlas: die zwölf Töne in Farbe, als Blüte um die aktuelle Tonart D angeordnet.',
  fleur_cap='Die zwölf Tonarten, als Blüte um den Ton in der Mitte.',
  neo_titre='Und auf deinem Neotone?',
  neo='Mit der Neotone-Verbindung in Studio schickt „⚡ Tonleiter auf meinen Neotone laden“ sie auf dein Instrument: Rechne mit ein bis zwei Minuten. Willst du sie vorher hören? „Mit dem Klang der App ausprobieren“: Dein per USB angeschlossener Neotone dient als Auslöser, und die App spielt die Tonleiter.',
  lien='Zur Neotone-Verbindung',
),
'hu': dict(
  sur='Skálák felfedezése', grand='A Hangatlasz',
  h2='Ne skálaneveket magolj. Utazz.',
  lead='Amara, Kurd, Hijaz… Ezek a nevek nem árulják el, mit fogsz érezni. Az Atlaszban a világ egy régiójából indulsz. Minden skálát egy mondatban mesél el neked, meghallgatod, és már ott is van a handpanodon, abban a hangnemben, amelyet választasz.',
  vue_alt='A Hangatlasz az alkalmazásban, klasszikus nézet: a Kelta régió, az Amara skála D-ben, a mondata („A legnépszerűbb skála. Természetes, folyékony és nosztalgikus, mint az eső.”) és a Zenei demó gomb; balra az Amara a handpanon, a Dm, F, Am akkordokkal.',
  vue_cap='Kelta, Amara D-ben: a skála már a handpanon van, az akkordjai közvetlenül alatta.',
  mention='Hangatlasz, klasszikus nézet. Képernyőképek az alkalmazásról, ahogy megjelenik.',
  voyage='Öt állomás, a világ nyolc régiójából',
  rail='A Hangatlasz régiói', prev='Előző régió', next='Következő régió',
  regions={
    'celtique': ('Kelta', 'Amara D-ben', 'Ködös erdők és régi legendák', 'Itt él az Amara, a skála, amelyről mindenki beszél. Az Atlasz egyszerűen elmondja, milyen: természetes, folyékony, nosztalgikus, mint az eső.'),
    'orient': ('Kelet', 'Hijaz A-ban', 'A sivatag meleg szelei', 'A Hijaz és két, félhangnyira lévő hangja: igéző feszültség, a flamenco és a Kelet színeivel.'),
    'afrique': ('Afrika', 'Pygmy F-ben', 'A föld ritmusai', 'A Pygmy lágy és földes, az aka nép többszólamú énekei ihlették. Öt hang, és már indul is a transz.'),
    'japon': ('Japán', 'Hirajoshi E-ben', 'Zen kertek, koto és cseresznyevirág', 'A Hirajoshi, a koto klasszikus skálája: elegáns, visszafogott, öt hang, amely teret hagy a csendnek.'),
    'iles': ('Szigetek', 'Sabye G-ben', 'Kék lagúna, nyitott horizont', 'A Sabye maga a tiszta remény: fényes, légies, határozottan pozitív. Szabályos hangközök, súrlódás nélkül.'),
  },
  alt_carte='A Hangatlasz, {r} régió: a {s} skála, a hangjai, a magyarázó mondata, a jellege és a Zenei demó gomb.',
  gestes='Három mozdulat, és a skála a tiéd',
  etapes=[
    ('Megérteni', 'A név alatt egy mondat elmondja a skála jellemét. Utána a természetét, dúr vagy moll, és azt, ami különlegessé teszi.'),
    ('Meghallgatni', 'A „✨ Zenei demó” egy rövid, 15–25 másodperces darabot játszik, a skála stílusában írva.'),
    ('A saját hangnemedben játszani', 'Érintsd meg a középső hangot: a tizenkét hangnem virágként nyílik ki. Választasz, és a skála azonnal a handpanodon van, az akkordjaival együtt.'),
  ],
  fleur_alt='A hangnem kiválasztása a Hangatlaszban: a tizenkét hang színesen, virágként elrendezve az aktuális hangnem, a D körül.',
  fleur_cap='A tizenkét hangnem, virágként a középső hang körül.',
  neo_titre='És a Neotone-odon?',
  neo='A Studio csomag Neotone Connexion funkciójával az „⚡ A skála betöltése a Neotone-omra” gomb a hangszeredre küldi: számolj egy-két perccel. Előbb meghallgatnád? „Próbáld ki az alkalmazás hangjaival”: az USB-n csatlakoztatott Neotone-od indítóként szolgál, és az alkalmazás játssza a skálát.',
  lien='Irány a Neotone Connexion',
),
'zh': dict(
  sur='发现音阶', grand='声音图集',
  h2='不必再背音阶名称。去旅行吧。',
  lead='Amara、Kurd、Hijaz……这些名字不会告诉你将感受到什么。在声音图集里，你从世界上的一个地区出发。每个音阶都用一句话讲给你听，你听一听，它就落在你的手碟上，用你选择的调。',
  vue_alt='应用中的声音图集，经典视图：凯尔特地区、D 调的 Amara 音阶、它的一句话介绍“最受欢迎的音阶。自然、流畅，如雨般令人怀念。”以及音乐演示按钮；左侧是放在手碟上的 Amara 和它的和弦 Dm、F、Am。',
  vue_cap='凯尔特，D 调 Amara：音阶已经在手碟上，和弦就在下方。',
  mention='声音图集，经典视图。应用截图，与实际显示一致。',
  voyage='五个停靠站，来自世界八个地区',
  rail='声音图集的地区', prev='上一个地区', next='下一个地区',
  regions={
    'celtique': ('凯尔特', 'D 调 Amara', '雾中的森林与古老传说', '这里是 Amara 的家，人人都提到的那个音阶。图集只是简单地告诉你它是什么：自然、流畅，如雨般令人怀念。'),
    'orient': ('东方', 'A 调 Hijaz', '沙漠的暖风', 'Hijaz 和它相隔半音的两个音：一种令人着迷的张力，带着弗拉门戈与东方的色彩。'),
    'afrique': ('非洲', 'F 调 Pygmy', '大地的节奏', 'Pygmy，柔和而质朴，灵感来自阿卡族的多声部合唱。五个音，恍惚感随即而来。'),
    'japon': ('日本', 'E 调 Hirajoshi', '禅意庭园、筝与樱花', 'Hirajoshi，筝的经典音阶：优雅、内敛，五个音为寂静留出空间。'),
    'iles': ('岛屿', 'G 调 Sabye', '蓝色泻湖，开阔的地平线', 'Sabye，纯粹的希望：明亮、轻盈，坚定地积极。音程均匀，毫无摩擦。'),
  },
  alt_carte='声音图集，{r}地区：{s} 音阶、它的音、一句话说明、它的性质，以及音乐演示按钮。',
  gestes='三个动作，音阶就属于你',
  etapes=[
    ('理解', '名字下方，一句话说出音阶的性格。接着是它的性质，大调或小调，以及它的独特之处。'),
    ('聆听', '“✨ 音乐演示”会播放一段 15 到 25 秒的短曲，按这个音阶的风格写成。'),
    ('用你的调来弹', '点一下中央的音：十二个调像花一样展开。你选好，音阶立刻落在你的手碟上，和弦也一起。'),
  ],
  fleur_alt='在声音图集中选择调：十二个彩色的音像花一样排列在当前的调 D 周围。',
  fleur_cap='十二个调，像花一样围绕着中央的音。',
  neo_titre='那在你的 Neotone 上呢？',
  neo='在 Studio 中使用 Neotone 连接，“⚡ 将音阶加载到我的 Neotone”会把它发送到你的乐器上：大约需要一到两分钟。想先听听？“用应用的声音试试”：通过 USB 连接的 Neotone 充当触发器，由应用来演奏这个音阶。',
  lien='查看 Neotone 连接',
),
}

ARROW_L = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'
ARROW_R = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>'


def esc(s):
    return s.replace('&', '&amp;').replace('"', '&quot;').replace('<', '&lt;').replace('>', '&gt;')


def section(lang):
    t = T[lang]
    p = f'{IMG}/{lang}'
    cartes = []
    for r in REGIONS:
        nom, gamme, titre, texte = t['regions'][r]
        alt = t['alt_carte'].format(r=nom, s=gamme)
        cartes.append(
            f'        <li class="at-escale"><button type="button" class="zoom-img"><img src="{p}/{r}.webp" alt="{esc(alt)}" loading="lazy" width="841" height="832"></button>'
            f'<div class="at-texte"><p class="at-region">{nom}<span>{gamme}</span></p><b>{titre}</b><p>{texte}</p><p class="at-gammes">{GAMMES[r]}</p></div></li>')
    etapes = ''.join(
        f'<li><span class="jam-num" aria-hidden="true">{i}</span><div><b>{a}</b><p>{b}</p></div></li>'
        for i, (a, b) in enumerate(t['etapes'], 1))
    return f'''<section id="neo-atlas" class="neo">
  <div class="w">
    <p class="sur rv">{t['sur']}</p>
    <p class="neo-grand rv">{t['grand']}</p>
    <h2 class="rv">{t['h2']}</h2>
    <p class="lead rv">{t['lead']}</p>
    <figure class="neo-capture at-vue rv"><button type="button" class="zoom-img"><img src="{p}/vue.webp" alt="{esc(t['vue_alt'])}" loading="lazy" width="1600" height="{VUE_H[lang]}"></button><figcaption>{t['vue_cap']}<small class="tr-mention">{t['mention']}</small></figcaption></figure>
    <div class="at-voyage" data-at-voyage>
      <div class="at-tete rv"><h3>{t['voyage']}</h3><div class="at-fleches"><button type="button" class="at-fleche" data-at="-1" aria-label="{esc(t['prev'])}">{ARROW_L}</button><button type="button" class="at-fleche" data-at="1" aria-label="{esc(t['next'])}">{ARROW_R}</button></div></div>
      <ol class="at-rail" tabindex="0" aria-label="{esc(t['rail'])}">
{chr(10).join(cartes)}
      </ol>
    </div>
    <div class="at-gestes">
      <div class="rv" data-a="g"><h3 class="at-sous">{t['gestes']}</h3><ol class="at-etapes">{etapes}</ol></div>
      <figure class="neo-capture at-fleur rv" data-a="d"><button type="button" class="zoom-img"><img src="{p}/tonalite.webp" alt="{esc(t['fleur_alt'])}" loading="lazy" width="1000" height="464"></button><figcaption>{t['fleur_cap']}</figcaption></figure>
    </div>
    <div class="at-neotone rv"><b>{t['neo_titre']}</b><p>{t['neo']}</p><a class="tr-lien" href="#neo-lien">{t['lien']}</a></div>
  </div>
</section>'''


CSS = '''/* section Atlas sonore (10/12/2026) : un voyage par régions, vue classique ; captures réelles de l'app, une par langue */
#neo-atlas .at-vue{max-width:1040px;margin:44px auto 0}
#neo-atlas .at-voyage{max-width:1040px;margin:56px auto 0}
#neo-atlas .at-tete{display:flex;align-items:center;justify-content:space-between;gap:16px;margin-bottom:16px}
#neo-atlas .at-tete h3,#neo-atlas .at-sous{margin:0;font:600 22px/1.25 var(--serif);color:var(--creme)}
#neo-atlas .at-fleches{display:flex;gap:8px;flex:none}
#neo-atlas .at-fleche{width:44px;height:44px;display:flex;align-items:center;justify-content:center;padding:0;border-radius:50%;border:1px solid rgba(200,168,102,.45);background:rgba(10,12,24,.5);color:var(--or);cursor:pointer;transition:background .2s,opacity .2s}
#neo-atlas .at-fleche svg{width:20px;height:20px;display:block}
#neo-atlas .at-fleche:hover{background:rgba(200,168,102,.14)}
#neo-atlas .at-fleche:focus-visible,#neo-atlas .at-rail:focus-visible{outline:2px solid var(--or);outline-offset:3px}
#neo-atlas .at-fleche[disabled]{opacity:.3;cursor:default;background:none}
#neo-atlas .at-rail{list-style:none;margin:0;padding:4px 2px 14px;display:grid;grid-auto-flow:column;grid-auto-columns:calc((100% - 36px) / 3);gap:18px;overflow-x:auto;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;scrollbar-width:thin;scrollbar-color:rgba(200,168,102,.35) transparent;border-radius:18px}
#neo-atlas .at-escale{scroll-snap-align:start;display:flex;flex-direction:column;border:1px solid rgba(200,168,102,.28);border-radius:18px;background:rgba(244,235,217,.03);overflow:hidden}
#neo-atlas .at-escale .zoom-img{border-radius:0;background:#141726}
#neo-atlas .at-escale .zoom-img img{display:block;width:100%;height:auto;aspect-ratio:841/832;object-fit:cover;object-position:50% 0}
#neo-atlas .at-texte{padding:18px 20px 22px;display:flex;flex-direction:column;flex:1}
#neo-atlas .at-region{margin:0 0 8px;font:700 12.5px/1.35 var(--sans);letter-spacing:.06em;text-transform:uppercase;color:var(--or)}
#neo-atlas .at-region span{margin-left:8px;padding-left:8px;border-left:1px solid rgba(200,168,102,.4);text-transform:none;letter-spacing:.02em;color:var(--creme2);font-weight:600}
#neo-atlas .at-texte b{display:block;font:600 20px/1.25 var(--serif);color:var(--creme);margin-bottom:8px}
#neo-atlas .at-texte p{margin:0;color:var(--creme2);font-size:15.5px}
#neo-atlas .at-texte p.at-gammes{margin-top:auto;padding-top:14px;font-size:13px;color:var(--creme2);opacity:.75}
#neo-atlas .at-gestes{display:grid;grid-template-columns:1fr 1.15fr;gap:36px;align-items:center;max-width:1040px;margin:60px auto 0}
#neo-atlas .at-etapes{list-style:none;margin:18px 0 0;padding:0;display:grid;gap:18px}
#neo-atlas .at-etapes li{display:grid;grid-template-columns:auto 1fr;gap:14px;align-items:start}
#neo-atlas .at-etapes .jam-num{display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;margin:2px 0 0;border-radius:50%;border:1px solid rgba(200,168,102,.55);color:var(--or);font:700 14px/1 var(--sans)}
#neo-atlas .at-etapes b{display:block;font:600 19px/1.3 var(--serif);color:var(--creme);margin-bottom:4px}
#neo-atlas .at-etapes p{margin:0;color:var(--creme2);font-size:16px}
#neo-atlas .at-fleur{margin:0}
#neo-atlas .at-fleur .zoom-img img{display:block;width:100%;height:auto;border-radius:16px;border:1px solid rgba(200,168,102,.28)}
#neo-atlas .at-neotone{max-width:780px;margin:48px auto 0;padding:22px 24px;border:1px solid rgba(200,168,102,.3);border-radius:18px;background:rgba(200,168,102,.05);text-align:center}
#neo-atlas .at-neotone b{display:block;font:600 20px/1.3 var(--serif);color:var(--creme);margin-bottom:8px}
#neo-atlas .at-neotone p{margin:0;color:var(--creme2);font-size:16px}
@media (prefers-reduced-motion:no-preference){#neo-atlas .at-rail{scroll-behavior:smooth}}
@media (max-width:860px){#neo-atlas .at-rail{grid-auto-columns:minmax(260px,78%)}#neo-atlas .at-gestes{grid-template-columns:1fr;gap:26px}#neo-atlas .at-vue{margin-top:32px}#neo-atlas .at-voyage{margin-top:44px}}
@media (max-width:480px){#neo-atlas .at-tete h3,#neo-atlas .at-sous{font-size:19px}#neo-atlas .at-rail{grid-auto-columns:84%;gap:14px}#neo-atlas .at-neotone{padding:18px 16px;text-align:left}}
'''

JS = '''<script>/* Atlas sonore (10/12/2026) : flèches du rail des régions (souris, clavier) ; au doigt, le rail défile tout seul */
(()=>{document.querySelectorAll('[data-at-voyage]').forEach(v=>{const r=v.querySelector('.at-rail'),bs=v.querySelectorAll('[data-at]');if(!r)return;
 const pas=()=>{const c=r.querySelector('.at-escale');return c?c.getBoundingClientRect().width+parseFloat(getComputedStyle(r).columnGap||0):r.clientWidth};
 const maj=()=>{const m=r.scrollWidth-r.clientWidth-2;bs.forEach(b=>{b.disabled=b.dataset.at<0?r.scrollLeft<=2:r.scrollLeft>=m})};
 bs.forEach(b=>b.addEventListener('click',()=>{r.scrollBy({left:pas()*Number(b.dataset.at)});}));
 r.addEventListener('scroll',maj,{passive:true});addEventListener('resize',maj);maj()})})();
</script>
'''

OLD_CSS = [
    '.neo-atlas{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin:40px auto 0;max-width:720px}\n',
    '.neo-atlas figure{margin:0}.neo-atlas img{width:100%;height:auto;aspect-ratio:4/5;display:block;border-radius:14px;border:1px solid rgba(200,168,102,.28);box-shadow:0 20px 50px rgba(0,0,0,.45)}\n',
    '.neo-atlas figcaption{margin-top:8px;color:var(--creme2);font-size:14px;text-align:center}\n',
]
OLD_MQ = '.neo-atlas{display:flex;overflow-x:auto;scroll-snap-type:x mandatory;gap:14px;max-width:none;padding-bottom:6px}.neo-atlas figure{flex:0 0 62%;scroll-snap-align:center}'


def run(lang):
    f = ROOT / ('' if lang == 'fr' else lang) / 'handpan-app/neotone/index.html'
    s = f.read_text(encoding='utf-8')
    s2, n = re.subn(r'<section id="neo-(?:creer|atlas)" class="neo">.*?</section>', lambda m: section(lang), s, count=1, flags=re.S)
    assert n == 1, (lang, 'section')
    for o in OLD_CSS:
        s2 = s2.replace(o, '')
    s2 = s2.replace(OLD_MQ, '')
    marque = '/* section Atlas sonore (10/12/2026)'
    if marque in s2:
        s2 = re.sub(r'/\* section Atlas sonore \(10/12/2026\).*?(?=</style>)', lambda m: CSS, s2, count=1, flags=re.S)
    else:
        i = s2.index('</style>', s2.index('#neo-jam .jam-scene'))
        s2 = s2[:i] + CSS + s2[i:]
    if 'data-at-voyage]' not in s2.split('</main>')[-1]:
        i = s2.rindex('</body>')
        s2 = s2[:i] + JS + s2[i:]
    f.write_text(s2, encoding='utf-8')
    print(lang, 'ok', len(s), '->', len(s2))


for l in (sys.argv[1:] or list(T)):
    run(l)
