import type { PromptDef } from '../game/bank';

export const PROMPTS_B: PromptDef[] = [
  {
    id: 'europe-capital',
    text: 'Name the capital city of a European country',
    pearl: ['Vaduz', 'Capital of Liechtenstein, one of only two countries on Earth that are surrounded entirely by other landlocked countries.'],
    shallows: 'Paris; London; Rome; Berlin; Madrid',
    redHerring: 'Vatican City|Vatican',
    reef: `Athens; Amsterdam; Vienna; Lisbon; Dublin; Brussels; Prague; Moscow; Stockholm; Oslo; Copenhagen; Warsaw; Budapest;
      Helsinki; Bern|Berne; Kyiv|Kiev; Reykjavik|Reykjavík`,
    twilight: `Bucharest; Sofia; Belgrade; Zagreb; Ljubljana; Bratislava; Tallinn; Riga; Vilnius; Minsk; Luxembourg|Luxembourg City;
      Valletta; Edinburgh; Cardiff; Belfast; Ankara; Nicosia; Tirana; Sarajevo; Skopje; Podgorica; Andorra la Vella;
      City of San Marino|San Marino; Monaco; Chișinău|Chisinau|Kishinev`,
    abyss: `Pristina|Prishtina; Tbilisi; Yerevan; Baku; Astana; Tórshavn|Torshavn; Douglas; St. Peter Port|Saint Peter Port;
      St. Helier|Saint Helier; Mariehamn; Gibraltar`,
  },
  {
    id: 'dog-breed',
    text: 'Name a breed of dog',
    pearl: ['Xoloitzcuintli|Xolo|Mexican hairless|Mexican hairless dog', "Say it 'show-low-eets-KWEENT-lee'. The Aztecs kept this hairless breed and tied it to Xolotl, a god who guided souls."],
    shallows: 'Labrador Retriever|Labrador|Lab; Golden Retriever; German Shepherd|Alsatian; Poodle; Bulldog|English Bulldog|British Bulldog',
    redHerring: 'Labradoodle; Goldendoodle; Cockapoo; Mutt|mongrel|mixed breed; Terrier; Spaniel; Retriever; Hound|hound dog; Sheepdog',
    reef: `Beagle; Chihuahua; Pug; Dachshund|wiener dog|weiner dog|sausage dog; Siberian Husky|husky; Rottweiler; Boxer;
      Corgi|Pembroke Welsh Corgi|Welsh Corgi; Shih Tzu; Yorkshire Terrier|Yorkie; Great Dane; Dalmatian; Border Collie;
      Pit Bull|pitbull|American Pit Bull Terrier; French Bulldog|Frenchie; Doberman|Dobermann|Doberman Pinscher; Pomeranian;
      Maltese; Greyhound; Australian Shepherd|Aussie; Bernese Mountain Dog; Saint Bernard|St Bernard; Collie|rough collie;
      Cocker Spaniel; Schnauzer; Jack Russell Terrier|Jack Russell; Shiba Inu|shiba; Akita; Chow Chow|chow; Bichon Frise|bichon;
      Basset Hound|basset; Bloodhound; Whippet`,
    twilight: `Samoyed; Alaskan Malamute|malamute; Newfoundland|newfie; Mastiff|English Mastiff; Weimaraner; Vizsla; Pointer|English Pointer;
      Irish Setter|red setter; English Setter; English Springer Spaniel|springer spaniel|springer;
      Cavalier King Charles Spaniel|cavalier|King Charles Spaniel; Bull Terrier; Staffordshire Bull Terrier|staffy|staffie;
      Boston Terrier; Scottish Terrier|scottie; West Highland White Terrier|westie; Cairn Terrier; Airedale Terrier|airedale;
      Papillon; Pekingese; Lhasa Apso; Afghan Hound; Basenji; Shar Pei; Great Pyrenees|Pyrenean Mountain Dog;
      Old English Sheepdog; Shetland Sheepdog|sheltie; Belgian Malinois|malinois; Rhodesian Ridgeback; Cane Corso; Bullmastiff;
      Irish Wolfhound; Italian Greyhound; Miniature Pinscher|min pin; Havanese; Australian Cattle Dog|blue heeler|red heeler|heeler;
      Leonberger; Saluki; Borzoi; Keeshond; Chinese Crested; Dogo Argentino; Komondor; Puli; Pharaoh Hound; Bedlington Terrier;
      Brittany|Brittany Spaniel; Coton de Tulear; Tibetan Mastiff; Portuguese Water Dog; German Shorthaired Pointer`,
    abyss: `Otterhound; Lagotto Romagnolo; Kooikerhondje|Nederlandse Kooikerhondje; Norwegian Lundehund|lundehund;
      Catahoula Leopard Dog|catahoula; Plott Hound|plott; Treeing Walker Coonhound; Bluetick Coonhound|bluetick;
      Redbone Coonhound|redbone; Azawakh; Sloughi; Mudi; Pumi; Bergamasco; Spinone Italiano|spinone; Kuvasz;
      Anatolian Shepherd; Kangal; Caucasian Shepherd|Caucasian Ovcharka; Thai Ridgeback; Canaan Dog; Finnish Spitz;
      Finnish Lapphund; Swedish Vallhund; Icelandic Sheepdog; Norwegian Elkhound|elkhound; Schipperke; Affenpinscher;
      Brussels Griffon|Griffon Bruxellois; Dandie Dinmont Terrier|Dandie Dinmont; Sealyham Terrier; Skye Terrier;
      Glen of Imaal Terrier; Lakeland Terrier; Manchester Terrier; Norfolk Terrier; Norwich Terrier; Border Terrier;
      Kerry Blue Terrier; Soft-coated Wheaten Terrier|wheaten terrier|wheaten; Clumber Spaniel; Sussex Spaniel; Field Spaniel;
      Boykin Spaniel; Chesapeake Bay Retriever|chessie; Flat-coated Retriever; Curly-coated Retriever;
      Nova Scotia Duck Tolling Retriever|toller; Wirehaired Pointing Griffon; German Wirehaired Pointer; Bracco Italiano;
      Stabyhoun; Tibetan Terrier; Tibetan Spaniel; Japanese Chin; Shikoku; Kai Ken; Kishu Ken; Jindo|Korean Jindo;
      Peruvian Inca Orchid|Peruvian hairless; Neapolitan Mastiff; Fila Brasileiro; Boerboel; Black Russian Terrier;
      Bouvier des Flandres|bouvier; Briard; Beauceron; Belgian Tervuren|tervuren; Belgian Sheepdog|Groenendael;
      Polish Lowland Sheepdog; Entlebucher Mountain Dog|entlebucher; Appenzeller Sennenhund|appenzeller;
      Greater Swiss Mountain Dog; Harrier; American Foxhound; English Foxhound|foxhound; Dogue de Bordeaux|French Mastiff;
      Toy Fox Terrier; Rat Terrier; American Eskimo Dog|eskie; Löwchen|lowchen; Bolognese; Cesky Terrier; Biewer Terrier`,
  },
  {
    id: 'olympic-sport',
    text: 'Name a sport that has been part of the Olympic Games',
    pearl: ['Skeleton', 'Sliders go head-first down an ice track at well over 120 km/h, with their chin a few centimetres above the ice.'],
    shallows: `Swimming; Gymnastics; Basketball; Soccer|football;
      Athletics|track and field|track|running|sprinting|marathon|hurdles|long jump|high jump|pole vault|javelin|discus|shot put|decathlon|heptathlon|relay`,
    redHerring: 'Tug of war; Art competitions|art|painting; Breaking|breakdancing|breakdance',
    reef: `Ice hockey|hockey; Field hockey; Figure skating; Volleyball; Tennis; Boxing; Wrestling; Diving; Cycling; Alpine skiing|skiing;
      Snowboarding; Fencing; Archery; Rowing; Golf; Weightlifting; Judo; Taekwondo; Surfing; Skateboarding; Baseball; Softball;
      Rugby|rugby sevens; Table tennis|ping pong; Badminton; Handball; Water polo; Equestrian|horse riding|show jumping|dressage|eventing;
      Curling; Bobsleigh|bobsled; Speed skating; Luge; Sailing; Shooting; Triathlon; Canoeing|kayaking|canoe|kayak; Biathlon; Karate;
      Sport climbing|climbing|rock climbing; Beach volleyball`,
    twilight: `Modern pentathlon|pentathlon; Artistic swimming|synchronized swimming|synchronised swimming; Trampoline; Rhythmic gymnastics;
      Ski jumping; Cross-country skiing; Nordic combined; Freestyle skiing|moguls|aerials; Short track speed skating|short track;
      BMX; Mountain biking; Canoe slalom; Marathon swimming|open water swimming; Lacrosse; Cricket; Squash; Flag football; Polo`,
    abyss: `Rackets|racquets; Jeu de paume|real tennis; Croquet; Roque; Basque pelota|pelota; Motorboating|powerboating;
      Live pigeon shooting; Rope climbing; Club swinging; Military patrol; Kitesurfing|kiteboarding; Ski mountaineering`,
  },
  {
    id: 'greek-roman-god',
    text: 'Name a Greek or Roman god or goddess',
    pearl: ['Janus', 'The two-faced Roman god of doorways and beginnings, looking back and forward at once. January is named after him.'],
    shallows: 'Zeus; Poseidon; Hades; Athena|Athene; Apollo',
    redHerring: 'Hercules|Heracles|Herakles; Kratos',
    reef: `Ares; Aphrodite; Hera; Hermes; Artemis; Dionysus|Dionysos; Demeter; Hephaestus|Hephaistos; Hestia; Persephone; Jupiter|Jove;
      Mars; Venus; Mercury; Neptune; Pluto; Minerva; Juno; Diana; Bacchus; Cupid; Eros; Vulcan; Saturn; Cronus|Kronos; Gaia|Gaea;
      Nike; Pan; Helios; Selene`,
    twilight: `Ceres; Vesta; Uranus|Ouranos; Rhea; Eos; Aurora; Nyx; Hypnos; Thanatos; Nemesis; Tyche; Fortuna; Morpheus; Iris;
      Hecate|Hekate; Atlas; Prometheus; Hyperion; Oceanus; Tethys; Themis; Mnemosyne; Asclepius|Asklepios; Hebe; Triton; Proteus;
      Boreas; Zephyrus|Zephyr; Aeolus; Erebus; Chaos; Plutus; Faunus; Sol; Luna; Somnus; Proserpina; Bellona; Victoria; Terminus; Charon`,
    abyss: `Nereus; Thetis; Amphitrite; Metis; Leto; Dione; Hemera; Aether; Tartarus; Phobos; Deimos; Harmonia; Hymen|Hymenaeus;
      Priapus; Ganymede; Pallas; Coeus; Crius; Iapetus; Phoebe; Theia; Eris; Discordia; Pax; Eirene; Bia; Zelus; Nox; Pomona;
      Flora; Vertumnus; Silvanus; Picus; Lares; Penates; Portunus; Robigus; Consus; Ops; Orcus; Dis Pater|Dis; Cardea; Lucina;
      Mefitis; Angerona; Asteria; Astraeus; Notus; Eurus; Achelous; Glaucus; Palaemon; Epimetheus; Menoetius; Styx; Mors; Liber;
      Quirinus`,
  },
  {
    id: 'string-instrument',
    text: 'Name a musical instrument that has strings',
    pearl: ['Hurdy-gurdy|hurdy gurdy', 'Turning a crank spins a rosined wheel that bows the strings, so you play it like a music box crossed with a violin.'],
    shallows: `Guitar|acoustic guitar|electric guitar|twelve-string guitar|12-string guitar; Violin|electric violin; Harp|Celtic harp|clarsach;
      Cello|violoncello; Bass|double bass|bass guitar|upright bass|contrabass|electric bass`,
    redHerring: 'Piano|grand piano|upright piano|pianoforte; Fiddle',
    reef: 'Viola; Ukulele|uke; Banjo; Mandolin; Sitar; Lute; Lyre; Harpsichord',
    twilight: `Zither; Dulcimer|hammered dulcimer|mountain dulcimer|Appalachian dulcimer; Koto; Shamisen; Erhu; Balalaika; Bouzouki; Oud;
      Autoharp; Pedal steel guitar|steel guitar|lap steel guitar|lap steel; Clavichord; Viola da gamba|viol|gamba; Guzheng; Pipa;
      Veena|vina; Sarod; Charango; Cavaquinho; Kora; Psaltery; Cimbalom; Santoor|santur; Theorbo; Resonator guitar|dobro; Sarangi;
      Tanpura|tambura; Banjolele`,
    abyss: `Rebab|rabab; Cittern; Mandola; Kantele; Gusli; Domra; Berimbau; Diddley bow; Washtub bass|gutbucket; Ektara; Guqin;
      Gayageum|kayagum; Biwa; Morin khuur|horsehead fiddle; Nyckelharpa; Hardanger fiddle; Crwth; Rebec; Lirone; Baryton;
      Arpeggione; Viola d'amore; Tromba marina; Tres; Cuatro; Requinto; Guitarrón|guitarron; Vihuela; Bajo sexto; Tiple;
      Laúd|laud; Bandurria; Bandura; Kobza; Bağlama|baglama|saz; Tar; Setar; Dutar; Tanbur; Rubab; Esraj; Dilruba; Swarmandal;
      Đàn bầu|dan bau; Valiha; Ngoni; Akonting; Gadulka; Gusle; Aeolian harp; Harp guitar; Octave mandolin; Clavinet`,
  },
  {
    id: 'board-game',
    text: 'Name a board game',
    pearl: ["The Landlord's Game|Landlords Game", "Patented by Lizzie Magie in 1904 to show how land monopolies hurt tenants. It's the uncredited ancestor of Monopoly."],
    shallows: 'Monopoly; Chess; Scrabble; Checkers|draughts; Clue|Cluedo',
    redHerring: 'Jenga; Twister; Jumanji; Ouija|Ouija board; Yahtzee; Dominoes|domino',
    reef: `Risk; Battleship; Candy Land|Candyland; Sorry!|sorry; The Game of Life|Life|Game of Life; Trouble; Operation; Backgammon;
      Catan|Settlers of Catan; Connect Four|Connect 4; Snakes and Ladders|Chutes and Ladders; Guess Who?|guess who; Mouse Trap|mousetrap;
      Pictionary; Trivial Pursuit; Stratego; Othello|Reversi; Mancala|kalah; Ticket to Ride; Pandemic; Parcheesi|Ludo|Pachisi;
      Chinese checkers; Hungry Hungry Hippos`,
    twilight: `Go|Weiqi|Baduk; Mastermind; Sequence; Boggle; Codenames; Carcassonne; Azul; Splendor; Dominion; Scattergories; Balderdash;
      Cranium; Axis & Allies|Axis and Allies; Diplomacy; Shogi; Xiangqi|Chinese chess; Mahjong|mah jong|mahjongg; Blokus; Labyrinth;
      Dixit; Wingspan; Gloomhaven; Terraforming Mars; Twilight Imperium; Agricola; Puerto Rico; Power Grid; Small World;
      King of Tokyo; 7 Wonders|Seven Wonders; Betrayal at House on the Hill; Arkham Horror; Scotland Yard; Rummikub; Scythe;
      Root; Everdell; Kingdomino; Camel Up; Sagrada; Cascadia; HeroQuest; Hive; Payday; Masterpiece`,
    abyss: `Spirit Island; Tsuro; Patchwork; Quoridor; Abalone; Pente; Nine Men's Morris|mill|morris; Senet; Royal Game of Ur|Game of Ur;
      Hnefatafl|tafl; Fox and Geese; Halma; Oware; Bao; Cathedral; Stone Age; The Castles of Burgundy|Castles of Burgundy;
      Brass|Brass Birmingham|Brass Lancashire; Gaia Project; Viticulture; Concordia; Through the Ages; Mysterium; Ark Nova; Clank;
      Lords of Waterdeep; El Grande; Tigris & Euphrates|Tigris and Euphrates; Acquire; Kingmaker; Cosmic Encounter; Fireball Island;
      Careers; Hotels; Kemet; Terra Mystica; Le Havre; Tzolk'in|tzolkin; Orleans; Eclipse; Twixt; Shut the Box;
      Hare and Hounds; Chaturanga; Liubo; Patolli; Mehen; Alquerque; Surakarta;
      Arimaa; Hex; Havannah; Tak; Onitama; Santorini; Photosynthesis; Takenoko; Tokaido; Jaipur; Lost Cities; Hanamikoji;
      Pandemic Legacy; Risk Legacy; Heat; Cartographers; Dune; War of the Ring; Inis; Blood Rage; Mansions of Madness`,
  },
  {
    id: 'underground-veg',
    text: 'Name a vegetable that grows underground',
    pearl: ['Oca', 'An Andean tuber grown since Inca times. It comes in bright pinks and yellows and tastes faintly of lemon.'],
    shallows: 'Potato; Carrot; Onion',
    redHerring: 'Peanut; Truffle',
    reef: `Sweet potato; Beet|beetroot; Radish; Turnip; Garlic; Ginger; Parsnip; Yam; Rutabaga|swede; Cassava|yuca|manioc; Shallot;
      Horseradish; Celeriac|celery root; Jerusalem artichoke|sunchoke; Taro; Jicama|yam bean; Daikon`,
    twilight: `Water chestnut; Turmeric; Burdock|gobo; Salsify; Lotus root; Arrowroot; Galangal; Wasabi; Ginseng; Malanga|yautia`,
    abyss: `Yacón|yacon; Ulluco; Mashua; Konjac; Scorzonera|black salsify; Tiger nut|chufa; Skirret; Crosne|Chinese artichoke;
      Parsley root|Hamburg parsley; Maca; Pignut|earthnut; Chicory root; Dandelion root; Black radish; Elephant foot yam; Achira;
      Arracacha; Camas; Bitterroot; Ahipa`,
  },
];
