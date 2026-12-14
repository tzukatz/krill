import type { PromptDef } from '../game/bank';

export const PROMPTS_C: PromptDef[] = [
  {
    id: 'currency',
    text: 'Name a currency, current or historical',
    pearl: ['Ngultrum', "Bhutan's money is pegged one-to-one to the Indian rupee, and rupees are happily accepted there too."],
    shallows: 'Dollar|US dollar|American dollar; Euro; Pound|pound sterling|British pound|sterling; Yen|Japanese yen',
    redHerring: 'Bitcoin|BTC; Cent|penny|pence',
    reef: `Peso; Rupee|Indian rupee; Yuan|renminbi|RMB|Chinese yuan; Franc|Swiss franc; Ruble|rouble; Won|Korean won;
      Real|Brazilian real; Canadian dollar|loonie; Australian dollar; Krona|Swedish krona; Krone|Danish krone|Norwegian krone;
      Lira|Turkish lira; Shekel|new shekel|Israeli shekel; Rand; Dinar; Dirham; Riyal|rial`,
    twilight: `Złoty|zloty; Forint; Koruna|Czech koruna; Baht; Ringgit; Rupiah; Dong; Naira; Shilling; Lev; Leu; Kuna; Hryvnia;
      Taka; Kip; Riel; Kyat; Tögrög|tugrik; Tenge; Lari; Dram; Manat; Som; Sol|Peruvian sol; Bolívar|bolivar; Colón|colon;
      Quetzal; Lempira; Córdoba|cordoba; Balboa; Guaraní|guarani; Boliviano; Escudo; Cedi; Kwacha; Kwanza; Birr; Pula; Ariary;
      Mark|Deutsche Mark|Deutschmark; Peseta; Drachma; Guilder|gulden; Florin`,
    abyss: `Paʻanga|paanga; Tala; Vatu; Kina; Afghani; Somoni; Pataca; Rufiyaa; Gourde; Ouguiya; Dalasi; Leone; Loti; Lilangeni; Nakfa;
      Denarius; Sestertius; Ducat; Doubloon; Piece of eight|pieces of eight; Thaler; Écu|ecu; Reichsmark; Crown; Talent; Obol;
      Sovereign; Groat; Farthing`,
  },
  {
    id: 'spice-herb',
    text: 'Name a spice or herb used in cooking',
    pearl: ['Grains of paradise|melegueta pepper|alligator pepper', 'A peppery West African seed that medieval spice sellers marketed as coming from the Garden of Eden.'],
    shallows: 'Pepper|black pepper|peppercorn; Cinnamon; Basil; Oregano',
    redHerring: 'Salt; Saffron',
    reef: `Paprika|smoked paprika; Cumin; Thyme; Rosemary; Parsley; Mint|peppermint|spearmint; Ginger; Garlic; Nutmeg;
      Cayenne|cayenne pepper; Chili powder|chilli powder|chili flakes|red pepper flakes; Turmeric; Dill; Cilantro;
      Coriander; Sage; Vanilla; Cloves|clove; Bay leaf|bay|bay leaves; Chives; Curry powder|curry; Allspice; Mustard|mustard seed;
      Lavender; Fennel|fennel seed; Cardamom|cardamon; Star anise`,
    twilight: `Anise|aniseed; Marjoram; Tarragon; Lemongrass; Sumac; Fenugreek; Caraway; Mace; Juniper|juniper berries; Za'atar|zaatar;
      Garam masala; Chervil; Lovage; Sorrel; Savory|summer savory|winter savory; Lemon balm; Sichuan pepper|Szechuan pepper;
      White pepper; Pink peppercorn; Celery seed; Poppy seed; Sesame|sesame seed; Nigella|black seed|kalonji; Asafoetida|hing;
      Ajwain|carom seeds; Makrut lime leaf|kaffir lime leaf|lime leaf; Curry leaf|curry leaves; Five-spice|Chinese five spice;
      Herbes de Provence; Ras el hanout; Berbere; Chipotle; Ancho; Wasabi; Horseradish; Galangal; Annatto|achiote; Epazote;
      Borage; Shiso|perilla; Culantro; Mahlab|mahleb; Long pepper; Cubeb; Amchur|amchoor|mango powder`,
    abyss: `Mastic; Filé powder|file powder|sassafras; Wattleseed; Lemon myrtle; Tasmanian pepper|pepperberry; Angelica; Sweet woodruff|woodruff;
      Costmary; Hyssop; Rue; Pandan; Vietnamese coriander|rau ram; Sansho; Kokum; Black cardamom; Black lime|loomi|dried lime;
      Aleppo pepper; Urfa biber; Cassia; Licorice root|liquorice root; Orris root; Zedoary; Fingerroot; Anardana; Kalpasi|black stone flower;
      Grains of Selim|selim pepper; Voatsiperifery; Timut pepper; Dukkah; Shichimi togarashi|shichimi; Gochugaru; Tansy`,
  },
  {
    id: 'sea-invertebrate',
    text: 'Name a sea creature that has no backbone',
    pearl: ['Mantis shrimp', 'Its club-like punch is one of the fastest strikes in the animal world, quick enough to crack aquarium glass.'],
    shallows: 'Jellyfish|jelly; Octopus; Starfish|sea star; Crab',
    redHerring: 'Coral; Sponge|sea sponge; Plankton',
    reef: `Squid; Lobster; Shrimp|prawn; Clam; Oyster; Mussel; Sea urchin|urchin; Sea anemone|anemone; Sea cucumber; Sea snail|snail; Krill;
      Scallop; Barnacle; Nautilus; Cuttlefish; Nudibranch|sea slug; Hermit crab; Conch; Sand dollar`,
    twilight: `Portuguese man o' war|man o war|man of war|bluebottle; Box jellyfish; Giant squid; Colossal squid; Vampire squid;
      Horseshoe crab; Sea pen; Crinoid|sea lily|feather star; Brittle star; Sea butterfly|pteropod; Siphonophore;
      Comb jelly|ctenophore; Salp; Sea squirt|tunicate; Copepod; Giant isopod|isopod; Abalone; Limpet; Whelk; Periwinkle; Cockle;
      Geoduck; Japanese spider crab|spider crab; King crab; Blue-ringed octopus; Dumbo octopus; Mimic octopus;
      Feather duster worm|feather duster; Christmas tree worm; Bristle worm|fireworm|polychaete; Giant tube worm|tube worm;
      Sea angel; Sea hare; Velella|by-the-wind sailor; Moon jellyfish; Lion's mane jellyfish; Sea spider; Amphipod;
      Pistol shrimp|snapping shrimp; Cleaner shrimp; Langoustine|scampi|Dublin Bay prawn; Fiddler crab; Ghost crab;
      Immortal jellyfish|Turritopsis; Cone snail; Cowrie; Sea fan|gorgonian`,
    abyss: `Chiton; Sea walnut; Sea gooseberry; Bobbit worm; Zombie worm|osedax; Yeti crab; Pom-pom crab|boxer crab; Decorator crab;
      Sea pig; Venus' flower basket|glass sponge; Argonaut|paper nautilus; Flamingo tongue snail; Triton snail|triton; Murex;
      Sea mouse; Peanut worm; Ribbon worm; Marine flatworm|flatworm; Hydroid; Lugworm; Tardigrade|water bear; Rotifer;
      Bryozoan|moss animal; Brachiopod|lamp shell; Sea wasp; Coconut octopus; Glass squid; Firefly squid; Humboldt squid;
      Bigfin squid; Sea apple; Basket star; Slipper lobster; Spiny lobster|rock lobster; Squat lobster;
      Coral shrimp; Harlequin shrimp; Ostracod|seed shrimp; Violet sea snail|janthina; Blue dragon|Glaucus atlanticus`,
  },
  {
    id: 'tree',
    text: 'Name a type of tree',
    pearl: ['Wollemi pine', 'Known only from fossils until 1994, when a ranger abseiled into a hidden Australian canyon and found living ones.'],
    shallows: 'Oak; Pine; Maple; Palm|palm tree',
    redHerring: 'Christmas tree; Banana|banana tree; Bamboo; Bonsai; Family tree',
    reef: `Birch; Willow|weeping willow; Elm; Cherry|cherry blossom; Apple; Redwood|sequoia|giant sequoia|coast redwood; Spruce; Fir|Douglas fir;
      Cedar; Ash; Beech; Cypress|bald cypress; Magnolia; Dogwood; Sycamore; Poplar; Aspen; Eucalyptus|gum tree; Baobab;
      Coconut|coconut palm; Olive; Orange; Lemon; Peach; Walnut; Chestnut; Hickory; Mahogany; Teak; Holly; Juniper; Hemlock;
      Larch; Yew; Ginkgo|ginkgo biloba|maidenhair tree; Joshua tree; Banyan; Acacia; Mango; Fig`,
    twilight: `Alder; Hawthorn; Rowan|mountain ash; Linden|lime tree|basswood; Hornbeam; Sweetgum|sweet gum; Tulip tree|tulip poplar;
      Catalpa; Locust|black locust|honey locust; Mulberry; Persimmon; Pecan; Hazel|hazelnut; Almond; Pear; Plum; Avocado;
      Jacaranda; Mimosa; Ebony; Rosewood; Balsa; Sandalwood; Cork oak; Monkey puzzle; Dragon's blood tree|dragon blood tree;
      Bristlecone pine; Kapok; Tamarind; Neem; Rubber tree; Cacao|cocoa; Date palm; Tamarack; Sassafras; Buckeye; Mangrove;
      Arborvitae|thuja; Cottonwood; Box elder|boxelder; Ironwood; Crabapple; Pawpaw; Osage orange|hedge apple; Horse chestnut|conker tree`,
    abyss: `Sausage tree; Quiver tree; Kauri; Rimu; Totara; Pōhutukawa|pohutukawa; Huon pine; Jarrah; Karri; Ghost gum; Bunya pine;
      Norfolk Island pine; Rainbow eucalyptus; Strangler fig; Upas; Manchineel; Sandbox tree; Silk floss tree; Cannonball tree;
      Royal poinciana|flamboyant|flame tree; Sacred fig|bodhi tree|bo tree; Deodar; Cedar of Lebanon; Wingnut; Katsura;
      Dove tree|handkerchief tree; Paulownia|empress tree; Hophornbeam; Yellowwood; Sourwood; Black tupelo|tupelo|blackgum;
      Kentucky coffeetree; Hackberry; Serviceberry|juneberry; Medlar; Quince; Loquat; Lychee; Durian; Jackfruit; Breadfruit;
      Moringa|drumstick tree; Brazil nut; Macadamia; Pistachio; Cashew; Lignum vitae; Brazilwood|pau brasil; Wenge; Zebrawood;
      Bubinga; Purpleheart; Greenheart; Snakewood; Hinoki; Sugi|Japanese cedar; Dawn redwood|metasequoia`,
  },
  {
    id: 'furniture',
    text: 'Name a piece of furniture',
    pearl: ['Davenport', 'In Britain it means a small slanted writing desk. In parts of the US, the same word means a big sofa.'],
    shallows: 'Chair; Table; Bed; Couch|sofa',
    redHerring: 'Throne; Beanbag|bean bag|beanbag chair; Hammock',
    reef: `Desk; Dresser|chest of drawers; Bookshelf|bookcase|shelf|shelves; Stool; Bench; Ottoman|footstool|pouffe|pouf;
      Wardrobe|armoire; Nightstand|bedside table|night table; Coffee table; Recliner|La-Z-Boy; Armchair; Cabinet;
      Rocking chair|rocker; Bunk bed; Crib|cot; Futon; Loveseat|love seat; Dining table; Sideboard|buffet; Vanity|dressing table;
      Cupboard; TV stand|entertainment center|media console; Filing cabinet|file cabinet; Sectional|sectional sofa; Hutch;
      Chaise longue|chaise lounge|chaise; High chair|highchair`,
    twilight: `Credenza; Bureau; Settee; Divan; Daybed; Chesterfield; Hope chest|blanket chest|trunk; Sofa bed|pull-out couch|sleeper sofa;
      Murphy bed; Four-poster bed|canopy bed|four poster; Bar stool|barstool; End table|side table; Console table;
      Coat rack|hall tree|coat stand; Folding screen|room divider; China cabinet; Curio cabinet; Étagère|etagere;
      Secretary desk|secretary; Escritoire; Writing desk; Rolltop desk|roll-top desk; Lectern|podium; Footrest; Pew; Settle;
      Tallboy|highboy; Lowboy; Commode; Washstand; Whatnot; Trundle bed|trundle; Waterbed|water bed; Wingback chair|wing chair;
      Club chair; Papasan chair|papasan; Egg chair; Windsor chair; Adirondack chair; Deck chair; Folding chair; Office chair|desk chair;
      Magazine rack; Shoe rack; Tuffet; Sleigh bed; Nesting tables|nest of tables; Gateleg table; Drop-leaf table; Pedestal table;
      Card table; Pool table|billiard table; Workbench; Kitchen island; Bassinet; Cradle; Changing table; Playpen|play yard`,
    abyss: `Fainting couch|fainting sofa; Récamier|recamier; Méridienne|meridienne; Klismos; Savonarola chair; Faldstool; Tansu; Chabudai;
      Kotatsu; Zaisu; Bergère|bergere; Fauteuil; Duchesse brisée|duchesse brisee; Canapé|canape; Torchère|torchere;
      Cheval mirror|cheval glass; Wellington chest; Campaign chest; Bachelor's chest; Canterbury; Tea trolley|tea cart;
      Butler's tray; Teapoy; Tabouret; Pier table; Credence; Huntboard; Hoosier cabinet; Pie safe; Jelly cupboard; Dry sink;
      Morris chair; Barcelona chair; Eames lounge chair|Eames chair; Tulip chair; Panton chair; Wassily chair; Ghost chair;
      Cassone; Chiffonier; Vargueño|vargueno; Tête-à-tête|tete a tete|conversation chair; Banquette; Cassapanca`,
  },
  {
    id: 'gem-mineral',
    text: 'Name a gemstone or a mineral',
    pearl: ['Benitoite', "California's state gem glows bright blue under UV light and is found in gem quality almost nowhere else on Earth."],
    shallows: 'Diamond; Ruby; Emerald; Sapphire',
    redHerring: 'Pearl; Halite|salt|rock salt; Geode',
    reef: `Amethyst; Topaz; Opal; Jade; Quartz; Garnet; Turquoise; Onyx; Aquamarine; Amber; Obsidian; Gold; Silver; Graphite; Jasper; Agate;
      Tanzanite; Peridot; Citrine; Moonstone; Lapis lazuli|lapis; Tourmaline; Rose quartz`,
    twilight: `Mica; Feldspar; Talc; Gypsum; Calcite; Fluorite; Pyrite|fool's gold|fools gold; Hematite; Magnetite; Malachite; Azurite;
      Bloodstone|heliotrope; Carnelian; Chalcedony; Alexandrite; Spinel; Zircon; Beryl; Morganite; Kunzite; Iolite; Labradorite;
      Sunstone; Tiger's eye|tigers eye|tiger eye; Jet; Corundum; Chrysoberyl; Rhodochrosite; Sodalite; Aventurine; Smoky quartz;
      Galena; Cinnabar; Sulfur|sulphur; Asbestos; Dolomite; Olivine; Serpentine; Apatite; Barite; Celestite; Selenite; Moissanite;
      Bornite|peacock ore; Chrysocolla; Larimar; Amazonite; Charoite; Howlite; Prehnite; Kyanite; Staurolite|fairy cross; Borax`,
    abyss: `Painite; Grandidierite; Taaffeite; Jeremejevite; Poudretteite; Musgravite; Red beryl|bixbite; Tsavorite; Demantoid;
      Paraíba tourmaline|paraiba; Padparadscha; Sphalerite; Titanite|sphene; Andalusite; Diopside; Enstatite; Hiddenite;
      Spodumene; Lepidolite; Muscovite; Biotite; Orthoclase; Plagioclase; Microcline; Albite; Anorthite; Nepheline; Leucite;
      Wollastonite; Tremolite; Actinolite; Hornblende; Augite; Epidote; Vesuvianite|idocrase; Axinite; Dumortierite; Sillimanite;
      Cordierite; Scapolite; Wulfenite; Vanadinite; Crocoite; Chalcopyrite; Cuprite; Stibnite; Realgar; Orpiment; Rutile;
      Ilmenite; Cassiterite; Wolframite; Scheelite; Molybdenite; Uraninite|pitchblende; Autunite; Torbernite; Carnotite;
      Smithsonite; Hemimorphite; Aragonite; Siderite; Rhodonite; Variscite; Ammolite; Moldavite; Petalite; Danburite;
      Euclase; Phenakite`,
  },
  {
    id: 'rhymes-cake',
    text: 'Name a word that rhymes with "cake"',
    pearl: ['Slake', 'An old word for quenching thirst. Pour water on quicklime and you get "slaked" lime, which is used in plaster.'],
    shallows: 'Bake; Lake; Make; Take; Snake',
    redHerring: 'Cake; Steak; Break',
    reef: `Fake; Shake; Rake; Wake; Brake; Flake; Stake; Quake; Sake; Ache; Drake; Mistake; Earthquake; Cupcake; Pancake; Awake;
      Snowflake; Milkshake; Cheesecake; Handshake; Headache; Heartbreak; Rattlesnake; Daybreak; Outbreak`,
    twilight: `Keepsake; Namesake; Heartache; Toothache; Retake; Remake; Intake; Outtake; Forsake; Partake; Overtake; Undertake; Uptake;
      Beefsteak; Fruitcake; Clambake; Jailbreak; Windbreak; Mandrake; Hake; Corncrake|crake; Opaque; Sweepstake|sweepstakes;
      Shortcake; Johnnycake; Oatcake; Fishcake|fish cake; Teacake; Mooncake; Earache; Stomachache|stomach ache|bellyache;
      Backache; Firebreak; Sheikh|sheik`,
    abyss: 'Unmake; Cornflake; Sheldrake; Firedrake; Muckrake; Grubstake; Spake; Strake; Jake; Wideawake',
  },
];
