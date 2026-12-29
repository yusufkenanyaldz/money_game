// Tilkinin elli seviyesi: hepsi elle kuruldu, art arda ikisi birbirine benzemez (kullanıcı kuralı). Her onuncu seviye boss.
// [ad, tahta, amaç, seçenek]. Tahta harfleri: . taş  _ boş  # kaya  S sandık (iki vuruş, içinden güç çıkar)  K kök (o hamle kök kırılmazsa yayılır)
// b buz  s solgun taş (rengi çalınmış: oynamaz, yanında birleşince rengi gelir)  y yavru geyik (en alta inince kurtulur)  h v o c z hazır güçler  D dev  R karga
// Amaç: r2 = iki renk topla; öbürleri tahtada kaç tane varsa. n: hedef hamle, can: boss canı, tip: kaç çeşit taş, guc: tilki hazır başlar
const d = (w, h) => Array(h).fill('.'.repeat(w)).join('/');
export const TASLAR = [[3, 12, 16, 14, 13, 6], [3, 0, 2, 1, 5, 31], [3, 19, 27, 18, 28, 17], [3, 24, 16, 25, 29, 6], [3, 12, 13, 14, 28, 27]]; // her onlukta tilkinin yanındakiler değişir
export const ELLE = [
  ['Uyanış', d(6, 6), 'r2', { tip: 4, n: 10 }],
  ['Tilkinin uykusu', d(6, 6), 'r1', { tip: 4, n: 12 }],
  ['Çatlak duvar', '...#.../...#.../...#.../...#.../...#.../...#.../...#...', 'kaya', { tip: 4, kh: 2 }],
  ['Yavru geyik', '...y.../' + d(7, 6), 'yavru', { tip: 5 }],
  ['Sandık odası', d(7, 1) + '/.S...S./......./.S.#.S./......./.S...S./' + d(7, 2), 'sandik', { sh: 3 }],
  ['Boyacı', d(7, 8), 'zemin', { tip: 4 }],
  ['Tek nefes', '......./.hS.Sz./......./...o.../......./.zS.Sv./.......', 'sandik', { sh: 3 }],
  ['Kum saati', '......./......./_....._/__...__/__...__/_....._/......./.......', 'r2', {}],
  ['Kayıp aile', '.y.y.y./......./......./.#.#.#./......./......./.......', 'yavru', {}],
  ['Gri karga', d(7, 3) + '/...R.../' + d(7, 4), 'dev', { can: 10, n: 20 }],

  ['Solgun bahçe', d(7, 1) + '/.sssss./.sssss./.sssss./.sssss./.sssss./' + d(7, 2), 'soluk', {}],
  ['İki ada', '...__.../...__.../...__.../...__.../...__.../...__.../...__...', 'r3', { tip: 4 }],
  ['Donmuş gölet', d(7, 1) + '/..bbb../.bbbbb./.bbbbb./..bbb../' + d(7, 2), 'buz', {}],
  ['Merdiven', '...y..y/......./_....../_....../__...../__...../___....', 'yavru', {}],
  ['Kök saldı', d(7, 4) + '/K..K..K/......./.K.K.K./K.K.K.K', 'kok', { yh: 2 }],
  ['Halka', '......./......./..___../..___../..___../......./.......', 'r3', {}],
  ['Hazine odası', d(7, 2) + '/.#####./.#S#S#./.#####./.##S##./' + d(7, 2), 'sandik', { sh: 3, kh: 2 }],
  ['Kış boyacısı', d(7, 2) + '/.bbbbb./.b...b./.b.b.b./.b...b./.bbbbb./.......', 'zemin', { tip: 5 }],
  ['Üç ok', '..h.h../sssssss/sssssss/......./sssssss/sssssss/...v...', 'soluk', { tip: 5 }],
  ['Gri dev', '..DDD../..DDD../..DDD../' + d(7, 5), 'dev', { can: 30, n: 24 }],

  ['Kelebek', '.._.___/......./......./_....._/......./......./..___..'.replace('.._.___', '..___..'), 'r3', {}],
  ['Kuyu', '.y...y./......./......./__...__/__...__/__...__/......./.......', 'yavru', {}],
  ['Dikenli yol', d(7, 3) + '/K.....K/......./K.....K/.......', 'kok r1', { tip: 5 }],
  ['Dört oda', '...__.../...__.../......../___..___/......../...__.../...__...'.replace('___..___', '__....__'), 'r4', { tip: 5 }],
  ['Kilitli hazine', d(7, 2) + '/.bbbbb./.bS#Sb./.b#S#b./.bS#Sb./.bbbbb./.......', 'sandik', { sh: 3, kh: 2 }],
  ['Şölen', '..c.c../.h...v./..z.z../...o.../..z.z../.v...h./.......', 'r4', { n: 9, guc: 1, tip: 6 }],
  ['Geyik sürüsü', 'y.y.y.y/......./......./......./#.#.#.#/......./.......', 'yavru', {}],
  ['Solan orman', 's.s.s.s/.s.s.s./s.s.s.s/......./......./.s.s.s./s.s.s.s', 'soluk r1', { tip: 5 }],
  ['Köprü', '...__.../...__.../......../......../...__.../...__...', 'zemin', { tip: 4 }],
  ['Karga sürüsü', d(7, 2) + '/.R...R./......./......./...R.../' + d(7, 2), 'dev', { can: 7, n: 24 }],

  ['Dolambaç', 'y....../#####../......./..#####/......./#####../.......', 'yavru', { tip: 5 }],
  ['Altı renk', d(8, 7), 'r4', { tip: 6, n: 24 }],
  ['Buz kulesi', 'b.bbb.b/b.bbb.b/..bbb../..bbb../..bbb../..bbb../.......', 'buz', {}],
  ['Dar vakit', '...z.../.S...S./......./.So.oS./......./.S...S./...c...', 'sandik', { sh: 3 }],
  ['Kök ormanı', d(7, 3) + '/KKKKKKK/......./K.K.K.K/......./.K.K.K.', 'kok', { yh: 2, tip: 5 }],
  ['Delikli tuval', '......./._..._./......./...#.../......./._..._./.......', 'zemin', { tip: 5 }],
  ['Elmas', '___.___/__...__/_....._/......./......./_....._/__...__/___.___', 'r3', { tip: 4 }],
  ['Define haritası', 'S.....S/......./..S.S../...#.../..S.S../......./S.....S/.......', 'sandik', { sh: 3 }],
  ['Sisli geçit', 'y..y..y/......./sssssss/......./......./sssssss/.......', 'yavru', {}],
  ['Devin kökleri', '..DDD../..DDD../..DDD../......./......./......./K.....K', 'dev', { can: 34, n: 26 }],

  ['Kalp', '_.._.._/......./......./......./_....._/__...__/___.___', 'r2', { tip: 5 }],
  ['Solgun göl', d(7, 1) + '/.sssss./sssssss/sssssss/sssssss/.sssss./' + d(7, 2), 'soluk', { tip: 5 }],
  ['Dar geçit', d(5, 8), 'r3', { tip: 4 }],
  ['Geyik ve kök', '.y...y./......./......./......./..K.K../......./K.....K', 'yavru kok', { tip: 5 }],
  ['Buz sarayı', 'b.....b/.bbbbb./.bSbSb./.bb#bb./.bSbSb./.bbbbb./b.....b', 'buz sandik', { sh: 3 }],
  ['Fırtına', 'z..s..z/.sssss./.s.z.s./.sssss./.s.z.s./.sssss./z..s..z', 'soluk', { n: 9 }],
  ['Adacıklar', '..._..../..._..../......../_.._.._./......../...._.../...._...'.replace('_.._.._.', '__....__'), 'zemin', { tip: 5 }],
  ['Uzun yol', 'y..y..y/......./.#.#.#./......./#.#.#.#/......./.#.#.#./.......', 'yavru', { tip: 5 }],
  ['Büyük boyacı', '......../..#..#../......../.#....#./......../..#..#../......../........', 'zemin', { tip: 5 }],
  ['Devin son nefesi', '..DDD../..DDD../..DDD../......./.R...R./......./......./.......', 'dev', { can: 36, n: 30 }],
];
