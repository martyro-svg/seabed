// lib/game.js
var CATS = [
  { t: "Elements by atomic number", u: "Each element is worth its atomic number.", r: [150, 301], i: [["Hydrogen", 1, ["Hidr\xF3geno"]], ["Helium", 2, ["Helio"]], ["Lithium", 3, ["Litio"]], ["Beryllium", 4, ["Berilio"]], ["Boron", 5, ["Boro"]], ["Carbon", 6, ["Carbono"]], ["Nitrogen", 7, ["Nitr\xF3geno"]], ["Oxygen", 8, ["Ox\xEDgeno"]], ["Fluorine", 9, ["Fl\xFAor"]], ["Neon", 10, ["Ne\xF3n"]], ["Sodium", 11, ["Sodio"]], ["Magnesium", 12, ["Magnesio"]], ["Aluminium", 13, ["Aluminio", "Aluminum"]], ["Silicon", 14, ["Silicio"]], ["Phosphorus", 15, ["F\xF3sforo"]], ["Sulfur", 16, ["Azufre", "Sulphur"]], ["Chlorine", 17, ["Cloro"]], ["Argon", 18, ["Arg\xF3n"]], ["Potassium", 19, ["Potasio"]], ["Calcium", 20, ["Calcio"]], ["Scandium", 21, ["Escandio"]], ["Titanium", 22, ["Titanio"]], ["Vanadium", 23, ["Vanadio"]], ["Chromium", 24, ["Cromo"]], ["Manganese", 25, ["Manganeso"]], ["Iron", 26, ["Hierro"]], ["Cobalt", 27, ["Cobalto"]], ["Nickel", 28, ["N\xEDquel"]], ["Copper", 29, ["Cobre"]], ["Zinc", 30], ["Gallium", 31, ["Galio"]], ["Germanium", 32, ["Germanio"]], ["Arsenic", 33, ["Ars\xE9nico"]], ["Selenium", 34, ["Selenio"]], ["Bromine", 35, ["Bromo"]], ["Krypton", 36, ["Kript\xF3n"]], ["Rubidium", 37, ["Rubidio"]], ["Strontium", 38, ["Estroncio"]], ["Yttrium", 39, ["Itrio"]], ["Zirconium", 40, ["Circonio"]], ["Niobium", 41, ["Niobio"]], ["Molybdenum", 42, ["Molibdeno"]], ["Technetium", 43, ["Tecnecio"]], ["Ruthenium", 44, ["Rutenio"]], ["Rhodium", 45, ["Rodio"]], ["Palladium", 46, ["Paladio"]], ["Silver", 47, ["Plata"]], ["Cadmium", 48, ["Cadmio"]], ["Indium", 49, ["Indio"]], ["Tin", 50, ["Esta\xF1o"]], ["Antimony", 51, ["Antimonio"]], ["Tellurium", 52, ["Telurio"]], ["Iodine", 53, ["Yodo"]], ["Xenon", 54, ["Xen\xF3n"]], ["Caesium", 55, ["Cesio", "Cesium"]], ["Barium", 56, ["Bario"]], ["Lanthanum", 57, ["Lantano"]], ["Cerium", 58, ["Cerio"]], ["Praseodymium", 59, ["Praseodimio"]], ["Neodymium", 60, ["Neodimio"]], ["Promethium", 61, ["Prometio"]], ["Samarium", 62, ["Samario"]], ["Europium", 63, ["Europio"]], ["Gadolinium", 64, ["Gadolinio"]], ["Terbium", 65, ["Terbio"]], ["Dysprosium", 66, ["Disprosio"]], ["Holmium", 67, ["Holmio"]], ["Erbium", 68, ["Erbio"]], ["Thulium", 69, ["Tulio"]], ["Ytterbium", 70, ["Iterbio"]], ["Lutetium", 71, ["Lutecio"]], ["Hafnium", 72, ["Hafnio"]], ["Tantalum", 73, ["Tantalio"]], ["Tungsten", 74, ["Wolframio", "Wolfram"]], ["Rhenium", 75, ["Renio"]], ["Osmium", 76, ["Osmio"]], ["Iridium", 77, ["Iridio"]], ["Platinum", 78, ["Platino"]], ["Gold", 79, ["Oro"]], ["Mercury", 80, ["Mercurio"]], ["Thallium", 81, ["Talio"]], ["Lead", 82, ["Plomo"]], ["Bismuth", 83, ["Bismuto"]], ["Polonium", 84, ["Polonio"]], ["Astatine", 85, ["Astato"]], ["Radon", 86, ["Rad\xF3n"]], ["Francium", 87, ["Francio"]], ["Radium", 88, ["Radio"]], ["Actinium", 89, ["Actinio"]], ["Thorium", 90, ["Torio"]], ["Protactinium", 91, ["Protactinio"]], ["Uranium", 92, ["Uranio"]], ["Neptunium", 93, ["Neptunio"]], ["Plutonium", 94, ["Plutonio"]], ["Americium", 95, ["Americio"]], ["Curium", 96, ["Curio"]], ["Berkelium", 97, ["Berkelio"]], ["Californium", 98, ["Californio"]], ["Einsteinium", 99, ["Einstenio"]], ["Fermium", 100, ["Fermio"]], ["Mendelevium", 101, ["Mendelevio"]], ["Nobelium", 102, ["Nobelio"]], ["Lawrencium", 103, ["Lawrencio"]], ["Rutherfordium", 104, ["Rutherfordio"]], ["Dubnium", 105, ["Dubnio"]], ["Seaborgium", 106, ["Seaborgio"]], ["Bohrium", 107, ["Bohrio"]], ["Hassium", 108, ["Hasio"]], ["Meitnerium", 109, ["Meitnerio"]], ["Darmstadtium", 110, ["Darmstatio"]], ["Roentgenium", 111, ["Roentgenio"]], ["Copernicium", 112, ["Copernicio"]], ["Nihonium", 113, ["Nihonio"]], ["Flerovium", 114, ["Flerovio"]], ["Moscovium", 115, ["Moscovio"]], ["Livermorium", 116, ["Livermorio"]], ["Tennessine", 117, ["Teneso"]], ["Oganesson", 118, ["Oganes\xF3n"]]] },
  { t: "Painters by age at death", u: "Each painter is worth the age they died at.", r: [150, 260], i: [["Vincent van Gogh", 37], ["Pablo Picasso", 91], ["Frida Kahlo", 47], ["Claude Monet", 86], ["Rembrandt", 63], ["Leonardo da Vinci", 67, ["Leonardo"]], ["Michelangelo", 88, ["Miguel \xC1ngel"]], ["Raphael", 37, ["Rafael"]], ["Salvador Dal\xED", 84], ["Fernando Botero", 91], ["Gustav Klimt", 55], ["Henri Matisse", 84], ["Pierre-Auguste Renoir", 78], ["Paul C\xE9zanne", 67], ["Caravaggio", 38], ["Francisco Goya", 82], ["Diego Vel\xE1zquez", 61], ["Andy Warhol", 58], ["Jean-Michel Basquiat", 27], ["Ren\xE9 Magritte", 68], ["Edvard Munch", 80], ["Johannes Vermeer", 43, ["Vermeer"]], ["Edgar Degas", 83], ["\xC9douard Manet", 51], ["Paul Gauguin", 54], ["Wassily Kandinsky", 77], ["Jackson Pollock", 44], ["Henri de Toulouse-Lautrec", 36], ["Diego Rivera", 70], ["Joan Mir\xF3", 90], ["Marc Chagall", 97], ["Amedeo Modigliani", 35], ["Egon Schiele", 28], ["Georgia O'Keeffe", 98], ["Roy Lichtenstein", 73], ["Paul Klee", 60], ["Georges Seurat", 31]] },
  { t: "Country calling codes", u: "Each country is worth its phone code (+57 \u2192 57). Watch out for the three-digit ones!", r: [150, 251], i: [["Afghanistan", 93, ["Afganist\xE1n"]], ["Albania", 355], ["Algeria", 213, ["Argelia"]], ["Andorra", 376], ["Angola", 244], ["Antigua and Barbuda", 1, ["Antigua y Barbuda"]], ["Argentina", 54], ["Armenia", 374], ["Australia", 61], ["Austria", 43], ["Azerbaijan", 994, ["Azerbaiy\xE1n"]], ["Bahamas", 1], ["Bahrain", 973, ["Bar\xE9in"]], ["Bangladesh", 880], ["Barbados", 1], ["Belarus", 375, ["Bielorrusia"]], ["Belgium", 32, ["B\xE9lgica"]], ["Belize", 501, ["Belice"]], ["Benin", 229, ["Ben\xEDn"]], ["Bhutan", 975, ["But\xE1n"]], ["Bolivia", 591], ["Bosnia and Herzegovina", 387, ["Bosnia y Herzegovina"]], ["Botswana", 267, ["Botsuana"]], ["Brazil", 55, ["Brasil"]], ["Brunei", 673], ["Bulgaria", 359], ["Burkina Faso", 226], ["Burundi", 257], ["Cambodia", 855, ["Camboya"]], ["Cameroon", 237, ["Camer\xFAn"]], ["Canada", 1, ["Canad\xE1"]], ["Cape Verde", 238, ["Cabo Verde"]], ["Central African Republic", 236, ["Rep\xFAblica Centroafricana"]], ["Chad", 235], ["Chile", 56], ["China", 86], ["Colombia", 57], ["Comoros", 269, ["Comoras"]], ["Costa Rica", 506], ["Croatia", 385, ["Croacia"]], ["Cuba", 53], ["Cyprus", 357, ["Chipre"]], ["Czech Republic", 420, ["Rep\xFAblica Checa", "Chequia"]], ["DR Congo", 243, ["Rep\xFAblica Democr\xE1tica del Congo"]], ["Denmark", 45, ["Dinamarca"]], ["Djibouti", 253, ["Yibuti"]], ["Dominica", 1], ["Dominican Republic", 1, ["Rep\xFAblica Dominicana"]], ["Ecuador", 593], ["Egypt", 20, ["Egipto"]], ["El Salvador", 503], ["Equatorial Guinea", 240, ["Guinea Ecuatorial"]], ["Eritrea", 291], ["Estonia", 372], ["Eswatini", 268], ["Ethiopia", 251, ["Etiop\xEDa"]], ["Fiji", 679, ["Fiyi"]], ["Finland", 358, ["Finlandia"]], ["France", 33, ["Francia"]], ["Gabon", 241, ["Gab\xF3n"]], ["Gambia", 220], ["Georgia", 995], ["Germany", 49, ["Alemania"]], ["Ghana", 233], ["Greece", 30, ["Grecia"]], ["Grenada", 1, ["Granada"]], ["Guatemala", 502], ["Guinea", 224], ["Guinea-Bissau", 245], ["Guyana", 592], ["Haiti", 509, ["Hait\xED"]], ["Honduras", 504], ["Hungary", 36, ["Hungr\xEDa"]], ["Iceland", 354, ["Islandia"]], ["India", 91], ["Indonesia", 62], ["Iran", 98, ["Ir\xE1n"]], ["Iraq", 964, ["Irak"]], ["Ireland", 353, ["Irlanda"]], ["Israel", 972], ["Italy", 39, ["Italia"]], ["Ivory Coast", 225, ["Costa de Marfil"]], ["Jamaica", 1], ["Japan", 81, ["Jap\xF3n"]], ["Jordan", 962, ["Jordania"]], ["Kazakhstan", 7, ["Kazajist\xE1n"]], ["Kenya", 254, ["Kenia"]], ["Kiribati", 686], ["Kosovo", 383], ["Kuwait", 965], ["Kyrgyzstan", 996, ["Kirguist\xE1n"]], ["Laos", 856], ["Latvia", 371, ["Letonia"]], ["Lebanon", 961, ["L\xEDbano"]], ["Lesotho", 266], ["Liberia", 231], ["Libya", 218, ["Libia"]], ["Liechtenstein", 423], ["Lithuania", 370, ["Lituania"]], ["Luxembourg", 352, ["Luxemburgo"]], ["Madagascar", 261], ["Malawi", 265, ["Malaui"]], ["Malaysia", 60, ["Malasia"]], ["Maldives", 960, ["Maldivas"]], ["Mali", 223, ["Mal\xED"]], ["Malta", 356], ["Marshall Islands", 692, ["Islas Marshall"]], ["Mauritania", 222], ["Mauritius", 230, ["Mauricio"]], ["Mexico", 52, ["M\xE9xico"]], ["Micronesia", 691], ["Moldova", 373, ["Moldavia"]], ["Monaco", 377, ["M\xF3naco"]], ["Mongolia", 976], ["Montenegro", 382], ["Morocco", 212, ["Marruecos"]], ["Mozambique", 258], ["Myanmar", 95], ["Namibia", 264], ["Nauru", 674], ["Nepal", 977], ["Netherlands", 31, ["Pa\xEDses Bajos", "Holanda"]], ["New Zealand", 64, ["Nueva Zelanda"]], ["Nicaragua", 505], ["Niger", 227, ["N\xEDger"]], ["Nigeria", 234], ["North Korea", 850, ["Corea del Norte"]], ["North Macedonia", 389, ["Macedonia del Norte"]], ["Norway", 47, ["Noruega"]], ["Oman", 968, ["Om\xE1n"]], ["Pakistan", 92, ["Pakist\xE1n"]], ["Palau", 680], ["Panama", 507, ["Panam\xE1"]], ["Papua New Guinea", 675, ["Pap\xFAa Nueva Guinea"]], ["Paraguay", 595], ["Peru", 51, ["Per\xFA"]], ["Philippines", 63, ["Filipinas"]], ["Poland", 48, ["Polonia"]], ["Portugal", 351], ["Qatar", 974, ["Catar"]], ["Republic of the Congo", 242, ["Rep\xFAblica del Congo"]], ["Romania", 40, ["Rumania", "Ruman\xEDa"]], ["Russia", 7, ["Rusia"]], ["Rwanda", 250, ["Ruanda"]], ["Saint Kitts and Nevis", 1, ["San Crist\xF3bal y Nieves"]], ["Saint Lucia", 1, ["Santa Luc\xEDa"]], ["Saint Vincent and the Grenadines", 1, ["San Vicente y las Granadinas"]], ["Samoa", 685], ["San Marino", 378], ["S\xE3o Tom\xE9 and Pr\xEDncipe", 239, ["Santo Tom\xE9 y Pr\xEDncipe"]], ["Saudi Arabia", 966, ["Arabia Saudita"]], ["Senegal", 221], ["Serbia", 381], ["Seychelles", 248], ["Sierra Leone", 232, ["Sierra Leona"]], ["Singapore", 65, ["Singapur"]], ["Slovakia", 421, ["Eslovaquia"]], ["Slovenia", 386, ["Eslovenia"]], ["Solomon Islands", 677, ["Islas Salom\xF3n"]], ["Somalia", 252], ["South Africa", 27, ["Sud\xE1frica"]], ["South Korea", 82, ["Corea del Sur"]], ["South Sudan", 211, ["Sud\xE1n del Sur"]], ["Spain", 34, ["Espa\xF1a"]], ["Sri Lanka", 94], ["Sudan", 249, ["Sud\xE1n"]], ["Suriname", 597, ["Surinam"]], ["Sweden", 46, ["Suecia"]], ["Switzerland", 41, ["Suiza"]], ["Syria", 963, ["Siria"]], ["Taiwan", 886, ["Taiw\xE1n"]], ["Tajikistan", 992, ["Tayikist\xE1n"]], ["Tanzania", 255], ["Thailand", 66, ["Tailandia"]], ["Timor-Leste", 670, ["Timor Oriental"]], ["Togo", 228], ["Tonga", 676], ["Trinidad and Tobago", 1, ["Trinidad y Tobago"]], ["Tunisia", 216, ["T\xFAnez"]], ["Turkey", 90, ["Turqu\xEDa"]], ["Turkmenistan", 993, ["Turkmenist\xE1n"]], ["Tuvalu", 688], ["Uganda", 256], ["Ukraine", 380, ["Ucrania"]], ["United Arab Emirates", 971, ["Emiratos \xC1rabes Unidos"]], ["United Kingdom", 44, ["Reino Unido", "England", "Inglaterra"]], ["United States", 1, ["Estados Unidos", "USA"]], ["Uruguay", 598], ["Uzbekistan", 998, ["Uzbekist\xE1n"]], ["Vanuatu", 678], ["Vatican City", 39, ["Ciudad del Vaticano", "Vaticano"]], ["Venezuela", 58], ["Vietnam", 84], ["Yemen", 967], ["Zambia", 260], ["Zimbabwe", 263]] },
  { t: "US presidents by number", u: "Each president is worth their number in office (Lincoln was the 16th). Trump and Cleveland served twice, so each counts twice.", r: [150, 175], i: [["George Washington", 1], ["John Adams", 2], ["Thomas Jefferson", 3], ["James Madison", 4], ["James Monroe", 5], ["John Quincy Adams", 6], ["Andrew Jackson", 7], ["Martin Van Buren", 8], ["William Henry Harrison", 9], ["John Tyler", 10], ["James K. Polk", 11], ["Zachary Taylor", 12], ["Millard Fillmore", 13], ["Franklin Pierce", 14], ["James Buchanan", 15], ["Abraham Lincoln", 16], ["Andrew Johnson", 17], ["Ulysses S. Grant", 18], ["Rutherford B. Hayes", 19], ["James A. Garfield", 20], ["Chester A. Arthur", 21], ["Grover Cleveland (1st term)", 22], ["Benjamin Harrison", 23], ["Grover Cleveland (2nd term)", 24], ["William McKinley", 25], ["Theodore Roosevelt", 26], ["William Howard Taft", 27], ["Woodrow Wilson", 28], ["Warren G. Harding", 29], ["Calvin Coolidge", 30], ["Herbert Hoover", 31], ["Franklin D. Roosevelt", 32], ["Harry Truman", 33], ["Dwight Eisenhower", 34], ["John F. Kennedy", 35], ["Lyndon B. Johnson", 36], ["Richard Nixon", 37], ["Gerald Ford", 38], ["Jimmy Carter", 39], ["Ronald Reagan", 40], ["George H. W. Bush", 41], ["Bill Clinton", 42], ["George W. Bush", 43], ["Barack Obama", 44], ["Donald Trump (1st term)", 45], ["Joe Biden", 46], ["Donald Trump (2nd term)", 47]] },
  { t: "Composers by age at death", u: "Each composer is worth the age they died at.", r: [151, 251], i: [["Wolfgang Amadeus Mozart", 35], ["Ludwig van Beethoven", 56], ["Johann Sebastian Bach", 65], ["Fr\xE9d\xE9ric Chopin", 39], ["Franz Schubert", 31], ["Antonio Vivaldi", 63], ["George Frideric Handel", 74, ["H\xE4ndel", "Haendel"]], ["Pyotr Tchaikovsky", 53, ["Chaikovski", "Tchaikovski"]], ["Giuseppe Verdi", 87], ["Joseph Haydn", 77], ["Johannes Brahms", 63], ["Gustav Mahler", 50], ["Claude Debussy", 55], ["Franz Liszt", 74], ["Richard Wagner", 69], ["Giacomo Puccini", 65], ["Maurice Ravel", 62], ["Igor Stravinsky", 88], ["Sergei Rachmaninoff", 69, ["Rajm\xE1ninov"]], ["George Gershwin", 38], ["Anton\xEDn Dvo\u0159\xE1k", 62], ["Gioachino Rossini", 76], ["Felix Mendelssohn", 38], ["Robert Schumann", 46], ["Georges Bizet", 36], ["Ennio Morricone", 91], ["Camille Saint-Sa\xEBns", 86], ["Dmitri Shostakovich", 68]] },
  { t: "Summer Olympic host cities", u: "Each city is worth the last two digits of the year it hosted (Barcelona 1992 \u2192 92). Only cities that hosted once.", r: [150, 241], i: [["St. Louis", 4, ["San Luis"]], ["Antwerp", 20, ["Amberes"]], ["Amsterdam", 28, ["\xC1msterdam"]], ["Berlin", 36, ["Berl\xEDn"]], ["Helsinki", 52], ["Melbourne", 56], ["Rome", 60, ["Roma"]], ["Mexico City", 68, ["Ciudad de M\xE9xico", "M\xE9xico"]], ["Munich", 72, ["M\xFAnich"]], ["Montreal", 76], ["Moscow", 80, ["Mosc\xFA"]], ["Seoul", 88, ["Se\xFAl"]], ["Barcelona", 92], ["Atlanta", 96], ["Sydney", 0, ["S\xEDdney"]], ["Beijing", 8, ["Pek\xEDn"]], ["Rio de Janeiro", 16, ["R\xEDo de Janeiro"]]] },
  { t: "International goals", u: "Each player is worth the goals he scored for his national team (retired players only).", r: [150, 300], i: [["Cristiano Ronaldo", 146], ["Lionel Messi", 126], ["Ali Daei", 108], ["Sunil Chhetri", 95], ["Mokhtar Dahari", 89], ["Ali Mabkhout", 85], ["Ferenc Pusk\xE1s", 84], ["Neymar", 80], ["Godfrey Chitalu", 79], ["Hussein Saeed", 78], ["Pel\xE9", 77], ["S\xE1ndor Kocsis", 75], ["Kunishige Kamamoto", 75], ["Bashar Abdullah", 75], ["Majed Abdullah", 72], ["Kinnah Phiri", 71], ["Kiatisuk Senamuang", 71], ["Miroslav Klose", 71], ["Piyapong Pue-on", 70], ["Abdul Kadir", 70], ["Stern John", 70], ["Luis Su\xE1rez", 69], ["Hossam Hassan", 69], ["Gerd M\xFCller", 68], ["Carlos Ruiz", 68], ["Robbie Keane", 68], ["Didier Drogba", 65], ["Jasem Al-Huwaidi", 63], ["Ronaldo Naz\xE1rio", 62], ["Ahmed Radhi", 62], ["Zlatan Ibrahimovi\u0107", 62], ["Abdul Ghani Minhat", 61], ["Imre Schlosser", 59], ["David Villa", 59], ["Cha Bum-kun", 58], ["Edinson Cavani", 58], ["Carlos Pav\xF3n", 57], ["Olivier Giroud", 57], ["Clint Dempsey", 57], ["Younis Mahmoud", 57], ["Landon Donovan", 57], ["Gabriel Batistuta", 56], ["Samuel Eto'o", 56], ["Bader Al-Mutawa", 56], ["Rom\xE1rio", 55], ["Kazuyoshi Miura", 55], ["Jan Koller", 55], ["Iswadi Idris", 55], ["Fandi Ahmad", 55], ["Joachim Streich", 55], ["Sadio Man\xE9", 55], ["Wayne Rooney", 53], ["Poul Nielsen", 52], ["Phil Younghusband", 52], ["Javier Hern\xE1ndez", 52, ["Chicharito"]], ["Jon Dahl Tomasson", 52], ["Adnan Al Talyani", 52], ["Lajos Tichy", 51], ["L\xEA C\xF4ng Vinh", 51], ["Asamoah Gyan", 51], ["Hakan \u015E\xFCk\xFCr", 51], ["Thierry Henry", 51], ["Karim Bagheri", 50], ["Robin van Persie", 50], ["Hwang Sun-hong", 50], ["Tim Cahill", 50], ["Shinji Okazaki", 50], ["Zainal Abidin Hassan", 50]] },
  { t: "Real Madrid all-time scorers", u: "Each player is worth his goals for Real Madrid (all competitions). The legends are deeper than the whole dive!", r: [150, 300], i: [["Cristiano Ronaldo", 450], ["Karim Benzema", 354], ["Ra\xFAl", 323], ["Alfredo Di St\xE9fano", 308], ["Santillana", 290], ["Ferenc Pusk\xE1s", 242], ["Hugo S\xE1nchez", 208], ["Paco Gento", 183], ["Pirri", 171], ["Emilio Butrague\xF1o", 170], ["Amancio", 154], ["M\xEDchel", 130], ["Fernando Hierro", 128], ["Juanito", 122], ["Gonzalo Higua\xEDn", 121], ["Gareth Bale", 106], ["Ronaldo Naz\xE1rio", 104], ["Sergio Ramos", 101], ["Iv\xE1n Zamorano", 101], ["Fernando Morientes", 100], ["H\xE9ctor Rial", 83], ["Guti", 77], ["Roberto Carlos", 69], ["Ruud van Nistelrooy", 64], ["Marco Asensio", 61], ["Lu\xEDs Figo", 58], ["Isco", 53], ["Uli Stielike", 50], ["Zinedine Zidane", 49], ["Davor \u0160uker", 49], ["Mart\xEDn V\xE1zquez", 47], ["Luka Modri\u0107", 43], ["Manolo Sanch\xEDs", 41], ["Marcelo", 38], ["Lucas V\xE1zquez", 38], ["James Rodr\xEDguez", 37], ["Predrag Mijatovi\u0107", 36], ["\xC1ngel Di Mar\xEDa", 36], ["Iv\xE1n Helguera", 33], ["Casemiro", 31], ["\xC1lvaro Morata", 31], ["Raymond Kopa", 30], ["Kak\xE1", 29], ["Toni Kroos", 28], ["Mesut \xD6zil", 27], ["Rafael Gordillo", 27], ["Vicente del Bosque", 25], ["Clarence Seedorf", 20], ["Laurie Cunningham", 20], ["Santiago Bernab\xE9u", 19], ["Jes\xE9", 18], ["Rapha\xEBl Varane", 17], ["Nacho", 16], ["Pepe", 15], ["Michael Laudrup", 15], ["Steve McManaman", 14], ["Camacho", 11], ["Sami Khedira", 9], ["Eden Hazard", 7], ["Xabi Alonso", 6], ["\xC1lvaro Arbeloa", 6], ["Fernando Redondo", 5], ["M\xEDchel Salgado", 5], ["F\xE1bio Coentr\xE3o", 1], ["Iker Casillas", 0], ["Keylor Navas", 0]] },
  { t: "Music legends by age at death", u: "Each singer is worth the age they died at.", r: [150, 240], i: [["Jimi Hendrix", 27], ["Janis Joplin", 27], ["Jim Morrison", 27], ["Kurt Cobain", 27], ["Amy Winehouse", 27], ["Elvis Presley", 42], ["Michael Jackson", 50], ["Freddie Mercury", 45], ["John Lennon", 40], ["Bob Marley", 36], ["Prince", 57], ["Whitney Houston", 48], ["David Bowie", 69], ["Tupac Shakur", 25, ["2Pac"]], ["The Notorious B.I.G.", 24, ["Biggie", "Biggie Smalls", "Notorious BIG"]], ["Avicii", 28], ["George Michael", 53], ["Tina Turner", 83], ["Johnny Cash", 71], ["Frank Sinatra", 82], ["Selena", 23, ["Selena Quintanilla"]], ["Celia Cruz", 77], ["Ozzy Osbourne", 76], ["Juan Gabriel", 66], ["Vicente Fern\xE1ndez", 81], ["Jenni Rivera", 43], ["Gustavo Cerati", 55], ["Ray Charles", 73], ["Marvin Gaye", 44], ["James Brown", 73], ["Aaliyah", 22], ["Mac Miller", 26], ["Buddy Holly", 22], ["Liam Payne", 31]] },
  { t: "TV series by number of episodes", u: "Each finished series is worth its total number of episodes. The longest ones will sink you!", r: [150, 300], i: [["Friends", 236], ["The Office (US)", 201, ["The Office", "La oficina"]], ["Breaking Bad", 62], ["Game of Thrones", 73, ["Juego de tronos"]], ["The Sopranos", 86, ["Los Soprano"]], ["How I Met Your Mother", 208, ["C\xF3mo conoc\xED a vuestra madre", "C\xF3mo conoc\xED a tu madre"]], ["Lost", 121, ["Perdidos"]], ["The Big Bang Theory", 279, ["La teor\xEDa del Big Bang"]], ["Two and a Half Men", 262, ["Dos hombres y medio"]], ["Seinfeld", 180], ["The Fresh Prince of Bel-Air", 148, ["El pr\xEDncipe del rap", "Fresh Prince"]], ["Sex and the City", 94, ["Sexo en Nueva York", "Sexo en la ciudad"]], ["Stranger Things", 42], ["Narcos", 30], ["Chernobyl", 5], ["Better Call Saul", 63], ["Peaky Blinders", 36], ["Gossip Girl", 121], ["Desperate Housewives", 180, ["Mujeres desesperadas", "Esposas desesperadas", "Amas de casa desesperadas"]], ["House", 177, ["Dr. House", "House M.D."]], ["Supernatural", 327, ["Sobrenatural"]], ["ER", 331, ["Urgencias", "ER Emergencias", "Sala de urgencias"]], ["Mad Men", 92], ["The Wire", 60, ["Bajo escucha"]], ["Dexter", 96], ["Homeland", 96], ["The Walking Dead", 177], ["Downton Abbey", 52], ["The Crown", 60], ["Ozark", 44], ["Dark", 26], ["Squid Game", 22, ["El juego del calamar"]], ["Modern Family", 250], ["Parks and Recreation", 126], ["Brooklyn Nine-Nine", 153], ["Suits", 134], ["Vikings", 89, ["Vikingos"]], ["Gilmore Girls", 153, ["Las chicas Gilmore"]], ["Buffy the Vampire Slayer", 144, ["Buffy, cazavampiros", "Buffy"]], ["Smallville", 217], ["Lucifer", 93], ["The Vampire Diaries", 171, ["Cr\xF3nicas vamp\xEDricas", "Diarios de vampiros"]], ["Everybody Loves Raymond", 210, ["Todo el mundo quiere a Raymond", "Todos aman a Raymond"]], ["Cheers", 275], ["That '70s Show", 200, ["Aquellos maravillosos 70", "El show de los 70"]], ["M*A*S*H", 256, ["MASH"]], ["Dragon Ball Z", 291], ["Dragon Ball", 153], ["Dragon Ball Super", 131], ["Naruto", 220], ["Naruto Shippuden", 500], ["Bleach", 366], ["Death Note", 37], ["Fullmetal Alchemist: Brotherhood", 64], ["Avatar: The Last Airbender", 61, ["Avatar: la leyenda de Aang", "La leyenda de Aang"]], ["BoJack Horseman", 76], ["Succession", 39, ["Sucesi\xF3n"]], ["Band of Brothers", 10, ["Hermanos de sangre"]], ["Married... with Children", 259, ["Matrimonio con hijos", "Casados con hijos"]], ["Full House", 192, ["Padres forzosos", "Tres por tres"]], ["Frasier", 264], ["Bonanza", 431], ["Gunsmoke", 635, ["La ley del rev\xF3lver"]], ["Community", 110], ["New Girl", 146], ["Young Sheldon", 141, ["El joven Sheldon"]], ["The Good Place", 53], ["Schitt's Creek", 80], ["Glee", 121], ["One Tree Hill", 187, ["Los secretos de One Tree Hill"]], ["13 Reasons Why", 49, ["Por trece razones"]], ["Elite", 64, ["\xC9lite"]]] }
];
var ORDER = [0, 6, 1, 2, 3, 9, 8, 4, 7, 5];
var pad = (n) => String(n).padStart(2, "0");
var keyOf = (d) => d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
var idxOf = (k) => {
  const [y, m, d] = k.split("-").map(Number);
  return Math.round((Date.UTC(y, m - 1, d) - Date.UTC(2026, 11, 10)) / 864e5);
};
var rng = (s) => () => {
  s |= 0;
  s = s + 1831565813 | 0;
  let t = Math.imul(s ^ s >>> 15, 1 | s);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
  return ((t ^ t >>> 14) >>> 0) / 4294967296;
};
function solve(items, target) {
  const a = items.filter((x) => x[1] > 0).sort((p, q) => q[1] - p[1]);
  for (let k = 1; k <= 5; k++) {
    let res = null;
    (function dfs(i, s, p) {
      if (res) return;
      if (p.length === k) {
        if (s === 0) res = p.slice();
        return;
      }
      for (let j = i; j < a.length && !res; j++) if (a[j][1] <= s && a.length - j >= k - p.length) {
        p.push(a[j]);
        dfs(j + 1, s - a[j][1], p);
        p.pop();
      }
    })(0, target, []);
    if (res) return res;
  }
  return null;
}
var cache = {};
var PINNED = { "2026-12-14": 150, "2026-12-15": 197 };
function puzzle(k) {
  if (cache[k]) return cache[k];
  const n = idxOf(k), L = ORDER.length, c = CATS[ORDER[(n % L + L) % L]], R = rng(n * 7919 + 13);
  let s = c.r[1];
  let ok = false;
  for (let t = 0; t < 200; t++) {
    const v = c.r[0] + Math.floor(R() * (c.r[1] - c.r[0] + 1));
    const sol = v <= 300 && solve(c.i, v);
    if (sol && sol.length >= 3 && sol.length <= 4) {
      s = v;
      ok = true;
      break;
    }
  }
  if (!ok) {
    const R2 = rng(n * 104729 + 7);
    for (let t = 0; t < 200; t++) {
      const v = c.r[0] + Math.floor(R2() * (c.r[1] - c.r[0] + 1));
      const sol = v <= 300 && solve(c.i, v);
      if (sol && sol.length >= 2 && sol.length <= 4 && !c.i.some((x) => x[1] === v)) {
        s = v;
        break;
      }
    }
  }
  if (PINNED[k]) s = PINNED[k];
  return cache[k] = { n, c, start: s };
}
var norm = (s) => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]/g, "");
var namesOf = (x) => [x[0], ...x[2] || []];
function matchAll(c, text) {
  const q = norm(text);
  if (!q) return [];
  const exact = c.i.filter((x) => namesOf(x).some((n) => norm(n) === q));
  if (exact.length) return exact;
  return c.i.filter((x) => namesOf(x).some((n) => {
    const base = n.replace(/\s*\(.*\)$/, "");
    return norm(base.split(" ").pop()) === q || norm(base) === q || q.length >= 4 && norm(n).startsWith(q);
  }));
}
var remOf = (d) => d.th.reduce((r, t) => t[2] ? r : r - t[1], d.s);
var isDone = (d) => !!d && (d.th.length >= 5 || remOf(d) === 0);
var pts = (d) => {
  if (!d || !d.th.length) return 0;
  const r = remOf(d);
  return r === 0 ? 100 + 10 * (5 - d.th.length) : Math.max(0, 80 - r);
};

// src/server.js
var json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), { status, headers: { "content-type": "application/json", "cache-control": "no-store", ...headers } });
var bad = (error, status = 400) => json({ error }, status);
var hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
var unhex = (h) => new Uint8Array(h.match(/../g).map((x) => parseInt(x, 16)));
var rand = (n) => hex(crypto.getRandomValues(new Uint8Array(n)));
var COOKIE = "seabed_session";
async function hashPw(pw, salt) {
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(pw), "PBKDF2", false, ["deriveBits"]);
  return hex(await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt: unhex(salt), iterations: 1e5 }, key, 256));
}
function sameStr(a, b) {
  if (a.length !== b.length) return false;
  let r = 0;
  for (let i = 0; i < a.length; i++) r |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return r === 0;
}
var cookieOf = (req) => (req.headers.get("cookie") || "").split(/;\s*/).map((c) => c.split("=")).find(([k]) => k === COOKIE)?.[1];
var setCookie = (tok, age = 60 * 60 * 24 * 365) => `${COOKIE}=${tok}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${age}`;
async function currentUser(env, req) {
  const tok = cookieOf(req);
  if (!tok || !/^[0-9a-f]{64}$/.test(tok)) return null;
  return env.DB.prepare("SELECT u.id, u.username, u.nick FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.token = ?").bind(tok).first();
}
async function newSession(env, uid) {
  const tok = rand(32);
  await env.DB.prepare("INSERT INTO sessions (token, user_id, created) VALUES (?, ?, ?)").bind(tok, uid, Date.now()).run();
  return tok;
}
function validDay(day) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return false;
  const diff = idxOf(day) - idxOf(keyOf(/* @__PURE__ */ new Date()));
  return diff >= -1 && diff <= 1;
}
var summary = (d, withAnswers) => {
  const s = { rem: remOf(d), n: d.th.length, busts: d.th.filter((x) => x[2]).length, done: isDone(d), pts: isDone(d) ? pts(d) : null };
  if (withAnswers) s.th = d.th;
  return s;
};
async function body(req) {
  try {
    return await req.json();
  } catch {
    return {};
  }
}
var ready = false;
async function ensureTables(env) {
  if (ready) return;
  await env.DB.batch([
    "CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT NOT NULL UNIQUE COLLATE NOCASE, nick TEXT, pass_hash TEXT NOT NULL, salt TEXT NOT NULL, created INTEGER NOT NULL)",
    "CREATE TABLE IF NOT EXISTS sessions (token TEXT PRIMARY KEY, user_id INTEGER NOT NULL, created INTEGER NOT NULL)",
    "CREATE TABLE IF NOT EXISTS days (user_id INTEGER NOT NULL, day TEXT NOT NULL, start INTEGER NOT NULL, throws TEXT NOT NULL, updated INTEGER, PRIMARY KEY (user_id, day))",
    "CREATE TABLE IF NOT EXISTS parties (code TEXT PRIMARY KEY, name TEXT NOT NULL, owner INTEGER NOT NULL, created_day TEXT NOT NULL)",
    "CREATE TABLE IF NOT EXISTS members (code TEXT NOT NULL, user_id INTEGER NOT NULL, joined INTEGER NOT NULL, PRIMARY KEY (code, user_id))",
    "CREATE INDEX IF NOT EXISTS members_user ON members (user_id)",
    "CREATE INDEX IF NOT EXISTS sessions_user ON sessions (user_id)"
  ].map((s) => env.DB.prepare(s)));
  ready = true;
}
async function handleApi(req, env, path) {
  if (!env.DB) return bad("Database not connected: check the database_id in wrangler.jsonc.", 500);
  try {
    await ensureTables(env);
  } catch (e) {
    return bad("Couldn't open the database: check the database_id in wrangler.jsonc.", 500);
  }
  const M = req.method;
  try {
    if (path === "signup" && M === "POST") {
      const { username = "", password = "" } = await body(req);
      if (!/^[A-Za-z0-9_]{3,20}$/.test(username)) return bad("Usernames are 3\u201320 letters, numbers or _.");
      if (password.length < 6 || password.length > 100) return bad("Passwords need at least 6 characters.");
      if (await env.DB.prepare("SELECT 1 FROM users WHERE username = ? COLLATE NOCASE").bind(username).first()) return bad("That username is taken.");
      const salt = rand(16), h = await hashPw(password, salt);
      const r = await env.DB.prepare("INSERT INTO users (username, nick, pass_hash, salt, created) VALUES (?, ?, ?, ?, ?)").bind(username, username, h, salt, Date.now()).run();
      const tok = await newSession(env, r.meta.last_row_id);
      return json({ ok: true }, 200, { "set-cookie": setCookie(tok) });
    }
    if (path === "login" && M === "POST") {
      const { username = "", password = "" } = await body(req);
      const u = await env.DB.prepare("SELECT id, pass_hash, salt FROM users WHERE username = ? COLLATE NOCASE").bind(username).first();
      if (!u || !sameStr(await hashPw(password, u.salt), u.pass_hash)) return bad("Wrong username or password.", 401);
      const tok = await newSession(env, u.id);
      return json({ ok: true }, 200, { "set-cookie": setCookie(tok) });
    }
    if (path === "logout" && M === "POST") {
      const tok = cookieOf(req);
      if (tok) await env.DB.prepare("DELETE FROM sessions WHERE token = ?").bind(tok).run();
      return json({ ok: true }, 200, { "set-cookie": setCookie("", 0) });
    }
    if (path === "today" && M === "GET") {
      const day = new URL(req.url).searchParams.get("day") || "";
      if (!validDay(day)) return bad("That day isn't open for diving.");
      const P = puzzle(day);
      return json({ day, n: P.n + 1, title: P.c.t, about: P.c.u, start: P.start, names: P.c.i.map((x) => [x[0], ...x[2] || []]) });
    }
    const me = await currentUser(env, req);
    if (path === "me" && M === "GET") {
      if (!me) return json({ user: null });
      const days = {}, parties = [];
      (await env.DB.prepare("SELECT day, start, throws FROM days WHERE user_id = ?").bind(me.id).all()).results.forEach((r) => days[r.day] = { s: r.start, th: JSON.parse(r.throws) });
      (await env.DB.prepare("SELECT p.code, p.name, p.created_day FROM members m JOIN parties p ON p.code = m.code WHERE m.user_id = ? ORDER BY m.joined").bind(me.id).all()).results.forEach((r) => parties.push({ code: r.code, name: r.name, since: r.created_day }));
      return json({ user: { username: me.username, nick: me.nick }, days, parties });
    }
    if (!me) return bad("Please sign in first.", 401);
    if (path === "nick" && M === "POST") {
      const nick = String((await body(req)).nick || "").trim().slice(0, 24) || me.username;
      await env.DB.prepare("UPDATE users SET nick = ? WHERE id = ?").bind(nick, me.id).run();
      return json({ ok: true, nick });
    }
    if (path === "throw" && M === "POST") {
      const { day = "", answer = "" } = await body(req);
      if (!validDay(day)) return bad("That day isn't open for diving.");
      const P = puzzle(day);
      const row = await env.DB.prepare("SELECT start, throws FROM days WHERE user_id = ? AND day = ?").bind(me.id, day).first();
      const d = row ? { s: row.start, th: JSON.parse(row.throws) } : { s: P.start, th: [] };
      if (isDone(d)) return bad("You've finished today's dive.", 409);
      const all = matchAll(P.c, answer);
      if (all.length > 1) return bad("More than one answer matches that \u2014 pick the exact one from the suggestions. No dive used.");
      const hit = all[0];
      if (!hit) return bad("That's not in today's water \u2014 try another answer. No dive used.");
      if (d.th.some((t) => t[0] === hit[0])) return bad("You already used that one.");
      const before = JSON.stringify(d.th);
      d.th.push([hit[0], hit[1], hit[1] > remOf(d) ? 1 : 0]);
      const after = JSON.stringify(d.th);
      const r = row ? await env.DB.prepare("UPDATE days SET throws = ?, updated = ? WHERE user_id = ? AND day = ? AND throws = ?").bind(after, Date.now(), me.id, day, before).run() : await env.DB.prepare("INSERT OR IGNORE INTO days (user_id, day, start, throws, updated) VALUES (?, ?, ?, ?, ?)").bind(me.id, day, d.s, after, Date.now()).run();
      if (!r.meta.changes) return bad("Your dive was saved from another tab \u2014 refresh the page.", 409);
      return json({ day: d });
    }
    if (path === "solution" && M === "GET") {
      const day = new URL(req.url).searchParams.get("day") || "";
      if (!validDay(day)) return bad("That day isn't open for diving.");
      const row = await env.DB.prepare("SELECT start, throws FROM days WHERE user_id = ? AND day = ?").bind(me.id, day).first();
      if (!row || !isDone({ s: row.start, th: JSON.parse(row.throws) })) return bad("Finish your dive first.", 403);
      return json({ sol: solve(puzzle(day).c.i, row.start) || [] });
    }
    if (path === "party" && M === "POST") {
      const { name = "", day = "" } = await body(req);
      const n = String(name).trim().slice(0, 30);
      if (!n) return bad("Give your party a name first.");
      const count = await env.DB.prepare("SELECT COUNT(*) AS c FROM members WHERE user_id = ?").bind(me.id).first();
      if (count.c >= 20) return bad("You can be in up to 20 parties.");
      const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
      for (let tries = 0; tries < 5; tries++) {
        const code = [...crypto.getRandomValues(new Uint8Array(6))].map((b) => A[b % A.length]).join("");
        const r = await env.DB.prepare("INSERT OR IGNORE INTO parties (code, name, owner, created_day) VALUES (?, ?, ?, ?)").bind(code, n, me.id, validDay(day) ? day : keyOf(/* @__PURE__ */ new Date())).run();
        if (r.meta.changes) {
          await env.DB.prepare("INSERT INTO members (code, user_id, joined) VALUES (?, ?, ?)").bind(code, me.id, Date.now()).run();
          return json({ code });
        }
      }
      return bad("Couldn't make a code, try again.", 500);
    }
    if (path === "party/join" && M === "POST") {
      const code = String((await body(req)).code || "").trim().toUpperCase();
      const p = /^[A-Z0-9]{6}$/.test(code) && await env.DB.prepare("SELECT code FROM parties WHERE code = ?").bind(code).first();
      if (!p) return bad("No party with that code. Check it with your friend.", 404);
      const size = await env.DB.prepare("SELECT COUNT(*) AS c FROM members WHERE code = ?").bind(code).first();
      if (size.c >= 50) return bad("That party is full (50 divers).");
      await env.DB.prepare("INSERT OR IGNORE INTO members (code, user_id, joined) VALUES (?, ?, ?)").bind(code, me.id, Date.now()).run();
      return json({ ok: true });
    }
    if (path === "party/leave" && M === "POST") {
      const code = String((await body(req)).code || "");
      await env.DB.prepare("DELETE FROM members WHERE code = ? AND user_id = ?").bind(code, me.id).run();
      const left = await env.DB.prepare("SELECT COUNT(*) AS c FROM members WHERE code = ?").bind(code).first();
      if (!left.c) await env.DB.prepare("DELETE FROM parties WHERE code = ?").bind(code).run();
      return json({ ok: true });
    }
    const pm = path.match(/^party\/([A-Z0-9]{6})$/);
    if (pm && M === "GET") {
      const code = pm[1], day = new URL(req.url).searchParams.get("day") || keyOf(/* @__PURE__ */ new Date());
      const p = await env.DB.prepare("SELECT p.name, p.created_day FROM parties p JOIN members m ON m.code = p.code WHERE p.code = ? AND m.user_id = ?").bind(code, me.id).first();
      if (!p) return bad("You're not in that party.", 403);
      const mem = (await env.DB.prepare("SELECT u.id, u.nick, u.username FROM members m JOIN users u ON u.id = m.user_id WHERE m.code = ?").bind(code).all()).results;
      const rows = (await env.DB.prepare("SELECT user_id, day, start, throws FROM days WHERE user_id IN (SELECT user_id FROM members WHERE code = ?) AND day >= ?").bind(code, p.created_day < day ? p.created_day : day).all()).results;
      const members = mem.map((u) => ({ name: u.nick || u.username, me: u.id === me.id, days: {} }));
      const byId = Object.fromEntries(mem.map((u, i) => [u.id, members[i]]));
      for (const r of rows) {
        const d = { s: r.start, th: JSON.parse(r.throws) };
        byId[r.user_id].days[r.day] = summary(d, r.day === day && r.user_id === me.id);
      }
      return json({ code, name: p.name, since: p.created_day, members });
    }
    return bad("Not found", 404);
  } catch (e) {
    return bad("Something went wrong on the server.", 500);
  }
}
var PUBLIC = /* @__PURE__ */ new Set(["/", "/index.html"]);
var server_default = {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname.startsWith("/api/")) return handleApi(request, env, url.pathname.slice(5));
    if (!PUBLIC.has(url.pathname)) return Response.redirect(url.origin + "/", 302);
    return env.ASSETS.fetch(new Request(url.origin + "/", request));
  }
};
export {
  server_default as default
};
