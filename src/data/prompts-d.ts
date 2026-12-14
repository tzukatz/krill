import type { PromptDef } from '../game/bank';

export const PROMPTS_D: PromptDef[] = [
  {
    id: 'card-game',
    text: 'Name a game you play with cards',
    pearl: ['Mao', 'The rules are secret. New players only learn them by getting penalized for breaking them.'],
    shallows: 'Poker; Uno; Solitaire|patience; Go Fish',
    redHerring: '52 Pickup|fifty-two pickup|52 card pickup; Card house|house of cards',
    reef: `Blackjack|twenty-one|21; Rummy; Gin Rummy|gin; Bridge|contract bridge; Hearts; Spades; War; Crazy Eights|crazy 8s|crazy 8;
      Old Maid; Slapjack; Spoons; Euchre; Cribbage|crib; Canasta; Speed; Spit; Egyptian Ratscrew|egyptian rat screw|ERS;
      President|presidents|scum; Cheat|BS|I Doubt It; Baccarat; Texas Hold'em|texas holdem|hold em;
      Magic: The Gathering|Magic|MTG; Pokémon TCG|Pokemon|Pokemon cards|Pokemon trading card game; Yu-Gi-Oh!|yugioh;
      Cards Against Humanity; Exploding Kittens; Skip-Bo|skipbo; Phase 10; Pinochle; Snap; Memory|concentration|pairs; Kemps`,
    twilight: `Whist; Bezique; Piquet; Durak; Skat; Sheepshead|schafkopf; Belote; Tarot; Briscola; Scopa; Mus; Truco; Hanafuda;
      Big Two|big 2|deuces; Tiến lên|tien len; Pusoy Dos; Oh Hell|oh heck; Spite and Malice; Nertz|nerts;
      Spider Solitaire|spider; FreeCell; Klondike; Pyramid; Pai Gow; Faro; Three-card monte|three card monte; Seven card stud|stud;
      Hanabi; Sushi Go!|sushi go; Love Letter; Coup; The Mind; Bang!|bang; Munchkin; Fluxx; Dutch Blitz; Rook; Flinch;
      Happy Families; Top Trumps; Beggar My Neighbour|beggar your neighbor; Cuttle; Sevens|fan tan; Ninety-nine|99; Pitch|setback;
      Hand and Foot; Casino; Five Hundred|500; Gwent; Hearthstone; Bourré|bourre`,
    abyss: `Tichu; Bohnanza; Rack-O|racko; Mille Bornes; Pit; Set; Spot It!|spot it|dobble; Jass; Doppelkopf; Tarock; Écarté|ecarte;
      Pope Joan; Loo; Brag|three card brag; Primero; Ombre; Basset; Speculation; Klaverjas; Tute; Chinchón|chinchon; Tressette;
      Sueca; Tonk|tunk; Kalooki; Palace; Cuarenta; Bisca; Sixty-six|66; Mau-Mau|mau mau; Pişti|pishti|pisti; Batak; Kaiser;
      Bid whist; Karuta; Oicho-Kabu; Goofspiel|GOPS; Netrunner|Android: Netrunner; KeyForge; Lorcana; Flesh and Blood; Authors`,
  },
  {
    id: 'dance',
    text: 'Name a style of dance',
    pearl: ['Lindy Hop|lindy', "Legend says it's named after Charles Lindbergh's 1927 solo 'hop' across the Atlantic."],
    shallows: 'Ballet; Hip hop|hip-hop; Salsa; Tango',
    redHerring: 'Macarena; The Floss|floss|flossing; The Worm|worm; Moonwalk; Chicken dance; Dab|dabbing',
    reef: `Waltz; Tap|tap dance|tap dancing; Jazz|jazz dance; Contemporary; Breaking|breakdance|breakdancing|b-boying;
      Ballroom; Swing; Line dancing|line dance; Square dancing|square dance; Belly dance|belly dancing|raqs sharqi; Flamenco;
      Cha-cha|cha cha|cha-cha-cha; Rumba; Samba; Foxtrot; Irish dance|Irish dancing|step dancing|Riverdance; Bachata; Merengue;
      Polka; Twerking|twerk; Disco; Modern|modern dance; Hula; Zumba; Jive; Charleston; The Twist|twist; Pole dance|pole dancing;
      Krump|krumping; Popping; Locking; Voguing|vogue; Shuffle|cutting shapes; Paso doble|pasodoble; Quickstep; Mambo;
      Lambada; Capoeira; Clog dancing|clogging; K-pop dance|kpop`,
    twilight: `Bolero; Cumbia; Kizomba; Zouk; Reggaeton|perreo; Dancehall; Afrobeats|afro dance; Kathak; Bharatanatyam|Bharata Natyam;
      Bhangra; Bollywood; Odissi; Kuchipudi; Garba; Haka; Hora; Sirtaki|zorba; Tarantella; Morris dance|morris dancing; Ceilidh;
      Highland dance|highland fling; Cancan|can-can; Mazurka; Polonaise; Minuet; Gavotte; Quadrille; Contra dance; Cakewalk;
      Jitterbug; Boogie-woogie; Shag; Balboa; Hustle; Electric slide; Butoh; Fandango; Sevillanas; Jota; Kolo; Csárdás|csardas;
      Hopak|gopak; Lezginka; Dabke; Tinikling; Cueca; Forró|forro; Kuduro; Gumboot dance|gumboot; Jig; Reel; Hornpipe;
      Tutting; Waacking; House dance|house; Footwork|juke`,
    abyss: `Sardana; Kazachok; Marinera; Joropo; Frevo; Axé|axe; Pantsula; Gwara gwara; Azonto; Ndombolo; Coupé-décalé|coupe decale;
      Tsamiko; Polska; Schuhplattler; Ländler|landler; La volta|volta; Pavane; Galliard; Allemande; Courante; Sarabande;
      Strathspey; Stepping; Litefeet; Jerkin'|jerkin; Flexing|bone breaking; Turfing; Memphis jookin|jookin; Bugg; Collegiate shag;
      Carolina shag; West Coast Swing; East Coast Swing; Blues dance|blues; Zapateado; Danzón|danzon; Son jarocho;
      Bomba; Plena; Candombe; Chacarera; Zamba; Samba de roda; Maxixe; Carimbó|carimbo; Lundu; Mohiniyattam; Kathakali;
      Manipuri; Sattriya; Yangge; Lion dance; Dragon dance; Bon Odori; Nihon buyō|nihon buyo; Fan dance|buchaechum;
      Ramvong; Legong; Kecak; Saman; Tahitian dance|ori tahiti; Siva Samoa; Fire dance; Sword dance; Maypole dance; Cotillion;
      Lancers; Varsovienne; Schottische; Two-step|two step; Texas two-step; Cotton-Eyed Joe|cotton eye joe; Hokey cokey|hokey pokey`,
  },
  {
    id: 'car-part',
    text: 'Name a part of a car',
    pearl: ['Rumble seat|dickey seat|mother-in-law seat', 'A fold-out seat in the back of old cars, where passengers rode outside in the open air.'],
    shallows: 'Wheel; Engine|motor; Tire|tyre; Steering wheel; Door',
    redHerring: 'Flux capacitor; Fuzzy dice|furry dice; Air freshener',
    reef: `Brakes|brake; Seat; Seat belt|seatbelt|safety belt; Windshield|windscreen; Windshield wiper|wiper|windscreen wiper;
      Headlight|headlamp; Taillight|tail light|brake light; Bumper; Hood|bonnet; Trunk|boot; Mirror|rearview mirror|side mirror|wing mirror;
      Battery; Radiator; Transmission|gearbox; Gear stick|gear shift|gearstick|shifter|stick shift; Clutch;
      Accelerator|gas pedal|throttle; Horn; Exhaust|exhaust pipe|tailpipe|tail pipe; Muffler|silencer; Spark plug; Alternator; Axle;
      Airbag|air bag; Dashboard|dash; Speedometer; Fuel tank|gas tank|petrol tank; Window; Sunroof|moonroof; Cup holder;
      Glove box|glovebox|glove compartment; Hubcap; Rim; License plate|number plate|licence plate; Spoiler; Grille|grill; Piston;
      Carburetor|carburettor|carb; Turbocharger|turbo; Catalytic converter; Handbrake|parking brake|emergency brake|e-brake;
      Turn signal|indicator|blinker; Spare tire|spare tyre|spare wheel; Suspension; Shock absorber|shocks|dampers`,
    twilight: `Odometer; Fender|wing; Cylinder; Crankshaft; Camshaft; Timing belt|cambelt; Serpentine belt|fan belt|drive belt; Oil filter;
      Air filter; Fuel pump; Water pump; Starter motor|starter; Ignition; Antenna|aerial; Gas cap|fuel cap; Brake pad;
      Brake disc|rotor; Distributor; Fuse box; Tachometer|rev counter; Thermostat; Head gasket; Engine block; Cylinder head; Valve;
      Mud flap|mudflap|splash guard; Running board; Roof rack; Tow hitch|trailer hitch|hitch; Headrest|head rest; Armrest;
      Driveshaft|drive shaft|propshaft; Differential; Chassis|frame; Supercharger; Manifold|intake manifold|exhaust manifold;
      Fuel injector|injector; Flywheel; Dipstick; Oil pan|sump; Sun visor|sunvisor; Defroster|demister; Door handle;
      Lug nut|wheel nut; Strut|struts|MacPherson strut; Sway bar|anti-roll bar|stabilizer bar`,
    abyss: `Steering rack; Tie rod; Ball joint; CV joint; Leaf spring; Coil spring; Control arm|wishbone; Wheel bearing; Valve stem;
      Heater core; Condenser; AC compressor|compressor; Blower motor; Intercooler; Throttle body; Oxygen sensor|O2 sensor|lambda sensor;
      Mass airflow sensor|MAF sensor; Glow plug; Torque converter; PCV valve; EGR valve; Resonator; Crumple zone; Firewall;
      A-pillar|pillar; Quarter panel; Rocker panel|sill; Window crank|window winder; Child lock; Harmonic balancer; Rocker arm;
      Pushrod; Lifter|tappet; Timing chain; Solenoid; Voltage regulator; Idler pulley; Belt tensioner|tensioner;
      Brake caliper|caliper; Brake drum; Master cylinder; Brake booster; Bushing; Subframe; Transfer case;
      U-joint|universal joint; Half shaft; Coolant reservoir|expansion tank|overflow tank; Washer fluid reservoir`,
  },
  {
    id: 'bread',
    text: 'Name a type of bread',
    pearl: ['Pane carasau|carta da musica|sheet music bread', "Sardinian shepherds' flatbread, baked twice until paper-thin and dry so it keeps for months. Locals call it 'sheet music'."],
    shallows: 'White bread|white|sandwich bread|sliced bread; Sourdough; Baguette|French bread; Whole wheat|wholemeal|whole wheat bread|brown bread|whole grain',
    redHerring: 'Toast; Gingerbread; Shortbread; Texas toast',
    reef: `Rye|rye bread; Pita|pitta; Naan|nan; Ciabatta; Focaccia; Brioche; Bagel; Croissant; Tortilla; Cornbread|corn bread; Banana bread;
      Pumpernickel; Multigrain|seeded bread; Challah|challa; Garlic bread; English muffin; Biscuit; Roll|bread roll|dinner roll;
      Bun|burger bun|hot dog bun; Flatbread; Soda bread|Irish soda bread; Pretzel; Matzo|matzah|matza; Roti; Chapati|chapatti;
      Zucchini bread; Monkey bread; Potato bread`,
    twilight: `Paratha; Puri|poori; Bhatura; Lavash; Injera; Arepa; Pandesal|pan de sal; Concha|pan dulce; Bolillo; Kaiser roll;
      Hoagie roll|sub roll; Boule; Fougasse; Pain de mie; Stollen; Panettone; Pandoro; Babka; Bialy; Crumpet; Scone; Hot cross bun;
      Bannock; Frybread|fry bread; Sopaipilla; Lefse; Crispbread|knäckebrot|knackebrot; Simit; Pide; Khachapuri; Kulcha;
      Bao|baozi|steamed bun; Mantou; Milk bread|shokupan|Hokkaido milk bread; Melon pan|melonpan; Pan de muerto;
      Rosca de reyes; Grissini|breadsticks|breadstick; Piadina; Ezekiel bread|sprouted bread; Pão de queijo|pao de queijo|cheese bread;
      Spelt bread; Cottage loaf; Bloomer; Bap; Barm cake|barm`,
    abyss: `Ficelle; Bâtard|batard; Pain de campagne; Brötchen|brotchen; Vollkornbrot; Bara brith; Barmbrack; Damper; Bazlama; Anpan;
      Tsoureki; Pulla; Kalach; Karavai; Borodinsky bread|borodinsky; Pane toscano; Michetta|rosetta; Altamura bread;
      Salt-rising bread; Anadama bread; Amish friendship bread; Farl; Stottie cake|stottie; Cob; Taboon; Markook|saj bread;
      Ka'ak|kaak; Manakish|manoushe; Barbari|nan-e barbari; Sangak; Taftoon; Lahoh; Malawach; Kubaneh; Jachnun; Bammy;
      Coco bread; Hard dough bread; Dhalpuri|dhal puri; Chipa; Marraqueta; Hallulla; Teff bread; Pogača|pogaca; Lángos|langos;
      Pumpkin bread; Irish brown bread; Kesra; Khobz; Msemen; Mkate wa sinia; Chorek; Obi non; Tandyr nan`,
  },
  {
    id: 'state-capital',
    text: 'Name the capital city of a U.S. state',
    pearl: ['Montpelier', "Vermont's capital is the smallest state capital by population, and the only one without a McDonald's."],
    shallows: 'Austin; Boston; Atlanta; Denver',
    redHerring: 'Albany; Washington, D.C.|Washington DC|DC|District of Columbia',
    reef: `Sacramento; Phoenix; Nashville; Honolulu; Salt Lake City; Indianapolis; Columbus; Tallahassee; Springfield; Richmond; Raleigh;
      Juneau; Lansing; Harrisburg; Annapolis; Providence; Hartford; Santa Fe; Oklahoma City; Little Rock; Baton Rouge;
      Saint Paul|St Paul|St. Paul; Madison; Olympia; Salem; Carson City; Boise; Montgomery; Jackson; Columbia; Trenton`,
    twilight: 'Concord; Augusta; Dover; Charleston; Frankfort; Des Moines; Lincoln; Topeka; Jefferson City; Bismarck; Pierre; Helena; Cheyenne',
  },
  {
    id: 'planet-moon',
    text: 'Name a planet, dwarf planet or moon in our solar system',
    pearl: ['Miranda', 'This little moon of Uranus has Verona Rupes, a cliff roughly 20 km tall. It may be the tallest cliff in the solar system.'],
    shallows: 'Earth; Mars; Jupiter; Saturn; Moon|the moon|Luna',
    redHerring: 'Pluto',
    reef: 'Venus; Mercury; Neptune; Uranus; Titan; Europa; Io; Ganymede; Callisto; Phobos; Deimos; Enceladus; Triton; Charon; Ceres',
    twilight: `Eris; Makemake; Haumea; Mimas; Iapetus; Rhea; Dione; Tethys; Hyperion; Phoebe; Oberon; Titania; Umbriel; Ariel; Nereid;
      Amalthea; Proteus; Sedna; Quaoar; Gonggong; Orcus`,
    abyss: `Pan; Atlas; Prometheus; Pandora; Epimetheus; Janus; Helene; Telesto; Calypso; Methone; Pallene; Daphnis; Thebe; Metis;
      Adrastea; Himalia; Elara; Pasiphae; Sinope; Lysithea; Carme; Ananke; Leda; Puck; Caliban; Sycorax; Cordelia; Ophelia;
      Bianca; Cressida; Desdemona; Juliet; Portia; Rosalind; Belinda; Cupid; Mab; Perdita; Prospero; Setebos; Stephano;
      Trinculo; Francisco; Margaret; Ferdinand; Larissa; Galatea; Despina; Thalassa; Naiad; Halimede; Sao; Psamathe; Laomedeia;
      Neso; Hippocamp; Nix; Hydra; Kerberos; Styx; Dysnomia; Hiʻiaka|hiiaka; Namaka; Weywot; Vanth; Xiangliu; Ymir; Paaliaq;
      Kiviuq; Ijiraq; Siarnaq; Tarvos; Mundilfari; Albiorix; Skathi; Erriapus; Narvi; Bestla; Fenrir; Kari; Loge; Bergelmir;
      Hati; Callirrhoe; Themisto; Megaclite; Taygete; Kalyke; Harpalyke; Iocaste; Praxidike; Autonoe; Thyone; Hermippe; Aitne;
      Eurydome; Euanthe; Euporie; Orthosie; Sponde; Kale; Pasithee; Hegemone; Mneme; Aoede; Thelxinoe; Arche; Kallichore;
      Helike; Carpo; Eukelade; Cyllene; Kore; Herse`,
  },
  {
    id: 'tree-fruit',
    text: 'Name a fruit that grows on a tree',
    pearl: ['Cherimoya|chirimoya', "Mark Twain called it 'the most delicious fruit known to men'. It tastes like banana, pineapple and strawberry custard."],
    shallows: 'Apple; Orange; Cherry; Peach; Lemon',
    redHerring: 'Banana',
    reef: `Pear; Plum; Mango; Lime; Grapefruit; Apricot; Avocado; Coconut; Fig; Olive; Nectarine; Pomegranate; Papaya; Kumquat;
      Persimmon; Date; Tangerine; Mandarin; Clementine; Lychee|litchi; Guava; Starfruit|carambola|star fruit; Jackfruit; Durian;
      Breadfruit; Quince; Mulberry`,
    twilight: `Loquat; Pawpaw; Sapodilla|chico; Soursop|guanabana; Rambutan; Mangosteen; Longan; Tamarind; Jujube; Ackee|akee;
      Mamey sapote|mamey; Sugar apple|sweetsop; Star apple; Jabuticaba; Feijoa|pineapple guava; Yuzu; Bergamot; Pomelo; Citron;
      Blood orange; Key lime; Ugli fruit|ugli; Crabapple|crab apple; Damson; Greengage; Cacao|cocoa pod; Carob; Açaí|acai; Medlar;
      Asian pear|nashi; Atemoya`,
    abyss: `Breadnut; Marula; Baobab fruit|baobab; Noni; Wax apple|rose apple; Jamun|java plum; Bael; Wood apple; Amla|Indian gooseberry;
      Pequi; Cupuaçu|cupuacu; Buriti; Peach palm|pejibaye; Santol; Langsat|lanzones; Duku; Marang; Cempedak; Canistel|egg fruit;
      Black sapote|chocolate pudding fruit; White sapote; Ice cream bean; Kei apple; Mabolo|velvet apple; Bignay; Pulasan; Abiu;
      Lúcuma|lucuma; Biribá|biriba|rollinia; Ilama; Ume|Japanese apricot; Calamansi|calamondin; Sudachi; Kabosu; Finger lime;
      Bitter orange|Seville orange; Chinotto; Satsuma; Tangelo; Mirabelle; Sloe plum; Cornelian cherry; Sea grape; Mammee apple;
      Spondias|hog plum|ambarella; Gac; Salak|snake fruit; Miracle fruit`,
  },
];
