import type { PromptDef } from '../game/bank';

export const PROMPTS_A: PromptDef[] = [
  {
    id: 'africa-country',
    text: 'Name a country in Africa',
    pearl: ['São Tomé and Príncipe|Sao Tome|Sao Tome and Principe|Sao Tome & Principe', "Africa's second-smallest country is two volcanic islands sitting almost exactly on the equator."],
    shallows: 'Egypt; Nigeria; South Africa; Kenya',
    redHerring: 'Madagascar; Western Sahara; Somaliland',
    reef: `Morocco; Ethiopia; Ghana; Tanzania; Uganda; Algeria; Libya; Tunisia; Sudan; Zimbabwe; Somalia;
      Democratic Republic of the Congo|DRC|DR Congo|Congo Kinshasa|Zaire;
      Republic of the Congo|Congo|Congo Brazzaville|Republic of Congo;
      Rwanda; Senegal; Cameroon; Angola; Namibia; Botswana; Mozambique; Zambia; Ivory Coast|Côte d'Ivoire|Cote d Ivoire; Mali`,
    twilight: `Niger; Chad; Mauritania; Malawi; Lesotho; Liberia; Sierra Leone; Gambia|The Gambia; Guinea; Burkina Faso; Benin; Togo; Gabon;
      Eritrea; Djibouti; South Sudan; Burundi; Central African Republic|CAR; Cape Verde|Cabo Verde; Seychelles; Mauritius;
      Equatorial Guinea; Guinea-Bissau; Comoros`,
    abyss: 'Eswatini|Swaziland',
  },
  {
    id: 'element',
    text: 'Name a chemical element',
    pearl: ['Tennessine', 'Element 117 was first made in 2010 by firing calcium atoms at berkelium, and is named after the US state of Tennessee.'],
    shallows: 'Oxygen; Hydrogen; Carbon; Gold; Iron',
    redHerring: 'Oganesson',
    reef: `Nitrogen; Helium; Silver; Copper; Sodium; Calcium; Aluminium|Aluminum; Lead; Neon; Uranium; Zinc; Potassium; Chlorine;
      Sulfur|Sulphur; Magnesium; Platinum; Mercury; Lithium; Silicon; Tin; Plutonium; Titanium; Nickel; Phosphorus`,
    twilight: `Argon; Krypton; Xenon; Radon; Fluorine; Iodine; Bromine; Cobalt; Chromium; Manganese; Tungsten|Wolfram; Boron; Beryllium;
      Caesium|Cesium; Radium; Barium; Strontium; Arsenic; Bismuth; Palladium; Osmium; Iridium; Cadmium; Gallium; Germanium; Selenium;
      Americium; Einsteinium; Francium; Polonium; Vanadium; Rubidium; Antimony; Thorium; Tellurium`,
    abyss: `Scandium; Yttrium; Zirconium; Niobium; Molybdenum; Technetium; Ruthenium; Rhodium; Indium; Lanthanum; Cerium; Praseodymium;
      Neodymium; Promethium; Samarium; Europium; Gadolinium; Terbium; Dysprosium; Holmium; Erbium; Thulium; Ytterbium; Lutetium;
      Hafnium; Tantalum; Rhenium; Thallium; Astatine; Actinium; Protactinium; Neptunium; Curium; Berkelium; Californium; Fermium;
      Mendelevium; Nobelium; Lawrencium; Rutherfordium; Dubnium; Seaborgium; Bohrium; Hassium; Meitnerium; Darmstadtium;
      Roentgenium; Copernicium; Nihonium; Flerovium; Moscovium; Livermorium`,
  },
  {
    id: 'bone',
    text: 'Name a bone in the human body',
    pearl: ['Hyoid|Hyoid bone', "It's the only bone in your body that doesn't touch another bone. It hangs in your throat, held up by muscles."],
    shallows: 'Femur|thigh bone|thighbone; Skull|cranium; Rib|ribs|rib cage|ribcage; Vertebra|vertebrae|spine|backbone|spinal column',
    redHerring: 'Stapes|stirrup|stirrup bone',
    reef: `Tibia|shin bone|shinbone; Fibula; Humerus; Radius; Ulna; Pelvis|hip bone|hipbone|os coxae; Clavicle|collarbone|collar bone;
      Scapula|shoulder blade; Patella|kneecap|knee cap; Sternum|breastbone|breast bone; Mandible|jaw|jawbone|jaw bone;
      Coccyx|tailbone|tail bone; Phalanges|phalanx|finger bone|toe bone`,
    twilight: `Sacrum; Maxilla|upper jaw; Carpal|carpals|wrist bone; Tarsal|tarsals; Metacarpal|metacarpals; Metatarsal|metatarsals;
      Calcaneus|heel bone; Talus|ankle bone; Incus|anvil; Malleus|hammer; Ilium; Ischium; Pubis|pubic bone; Atlas; Axis;
      Zygomatic bone|zygomatic|cheekbone|cheek bone; Nasal bone|nasal; Sesamoid`,
    abyss: `Scaphoid; Lunate; Triquetrum; Pisiform; Trapezium; Trapezoid; Capitate; Hamate; Cuboid; Navicular; Cuneiform|cuneiforms;
      Frontal bone|frontal; Parietal bone|parietal; Temporal bone|temporal; Occipital bone|occipital; Sphenoid; Ethmoid; Lacrimal;
      Palatine; Vomer; Inferior nasal concha|turbinate; Manubrium; Xiphoid process|xiphoid; Thoracic vertebra; Lumbar vertebra;
      Cervical vertebra`,
  },
  {
    id: 'shakespeare',
    text: 'Name a play by William Shakespeare',
    pearl: ['Cymbeline', "Its heroine Imogen was probably meant to be 'Innogen'. A printer's slip turned it into a name people still use."],
    shallows: 'Romeo and Juliet|Romeo & Juliet; Hamlet; Macbeth',
    redHerring: 'Cardenio; Edward III',
    reef: `A Midsummer Night's Dream|Midsummer Night's Dream|Midsummer Nights Dream; Othello; King Lear|Lear; Julius Caesar;
      The Tempest; Much Ado About Nothing|Much Ado; Twelfth Night; The Merchant of Venice; The Taming of the Shrew`,
    twilight: `As You Like It; Antony and Cleopatra|Antony & Cleopatra; Richard III|Richard 3; Henry V|Henry 5; Titus Andronicus;
      The Comedy of Errors; The Winter's Tale|Winters Tale; Coriolanus; The Merry Wives of Windsor|Merry Wives; Measure for Measure;
      Troilus and Cressida; All's Well That Ends Well|All's Well; Love's Labour's Lost|Love's Labor's Lost|Loves Labours Lost;
      Timon of Athens; The Two Gentlemen of Verona|Two Gentlemen of Verona`,
    abyss: `Richard II|Richard 2; Henry IV Part 1|Henry IV|Henry 4|Henry IV part one; Henry IV Part 2|Henry IV part two;
      Henry VI Part 1|Henry VI|Henry 6; Henry VI Part 2; Henry VI Part 3; Henry VIII|Henry 8|All Is True; King John;
      Pericles|Pericles Prince of Tyre; The Two Noble Kinsmen`,
  },
  {
    id: 'flightless-bird',
    text: "Name a bird that can't fly",
    pearl: ['Kakapo|Kākāpō', "The world's heaviest parrot can't fly, comes out at night, and is said to smell faintly of honey."],
    shallows: 'Penguin; Ostrich; Emu',
    redHerring: 'Dodo; Chicken',
    reef: 'Kiwi; Cassowary; Rhea; Emperor penguin',
    twilight: `Moa; Takahe|Takahē; Weka; Great auk|auk; Elephant bird; Steamer duck; Flightless cormorant|Galapagos cormorant;
      King penguin; Kagu`,
    abyss: `Adelie penguin|Adélie penguin; Gentoo penguin; Chinstrap penguin; Macaroni penguin; Rockhopper penguin;
      Little penguin|fairy penguin|little blue penguin; African penguin|jackass penguin; Galapagos penguin; Humboldt penguin;
      Magellanic penguin; Yellow-eyed penguin; Inaccessible Island rail; Lord Howe woodhen; Guam rail; Tasmanian nativehen;
      Auckland Islands teal; Campbell teal; Terror bird|phorusrhacid; Adzebill; Dromornis|mihirung; Gastornis|Diatryma;
      Rodrigues solitaire; Hesperornis`,
  },
  {
    id: 'pasta',
    text: 'Name a shape or type of pasta',
    pearl: ['Strozzapreti', "The name means 'priest-strangler'. One story says greedy priests ate it so fast they choked."],
    shallows: 'Spaghetti; Penne; Macaroni|elbow macaroni|elbows; Lasagna|lasagne',
    redHerring: 'Orzo; Gnocchi',
    reef: `Fettuccine|fettucine|fettuccini; Linguine|linguini; Fusilli; Rotini; Ravioli; Rigatoni; Farfalle|bow tie|bowtie|bow tie pasta;
      Tortellini; Ziti; Shells|conchiglie|pasta shells; Angel hair|capellini; Cannelloni; Manicotti; Tagliatelle; Vermicelli`,
    twilight: `Orecchiette; Pappardelle; Bucatini; Ditalini; Radiatori; Cavatappi; Campanelle; Gemelli; Tortelloni; Agnolotti;
      Cavatelli; Paccheri; Bigoli; Mafaldine|mafalda; Stelline; Acini di pepe; Rotelle|wagon wheels|ruote; Lumache; Trofie;
      Mezze maniche; Anelli|anelletti; Spaghettini; Fideo|fideos; Pastina`,
    abyss: `Casarecce; Garganelli; Pici; Corzetti; Busiate; Malloreddus; Fregola|fregula; Lorighittas; Calamarata; Candele;
      Fazzoletti; Scialatielli; Lagane; Mostaccioli; Cappelletti; Cappellacci; Mezzelune; Anolini; Testaroli; Maltagliati;
      Tagliolini|taglierini; Bavette; Spaghettoni; Chitarra|spaghetti alla chitarra; Lanterne; Creste di gallo;
      Conchiglioni|jumbo shells; Lumaconi; Sedanini; Tortiglioni`,
  },
  {
    id: 'constellation',
    text: 'Name a constellation',
    pearl: ["Coma Berenices|Berenice's Hair|Berenices Hair", 'The only constellation named after a real person: Queen Berenice II of Egypt, whose sacrificed hair was said to be placed among the stars.'],
    shallows: 'Orion; Ursa Major|Great Bear',
    redHerring: 'Big Dipper|the plough|plough; Little Dipper; Summer Triangle',
    reef: `Aries; Taurus; Gemini; Cancer; Leo; Virgo; Libra; Scorpius|Scorpio; Sagittarius; Capricornus|Capricorn; Aquarius; Pisces;
      Cassiopeia; Ursa Minor|Little Bear; Draco; Pegasus; Andromeda; Perseus; Crux|Southern Cross`,
    twilight: `Cygnus; Lyra; Aquila; Hercules; Canis Major; Canis Minor; Hydra; Centaurus; Phoenix; Lepus; Boötes|Bootes; Cepheus;
      Corona Borealis; Ophiuchus; Auriga; Carina; Lupus; Monoceros; Pavo; Delphinus; Sagitta; Vulpecula; Cetus; Columba;
      Eridanus; Corvus; Crater`,
    abyss: `Antlia; Apus; Ara; Caelum; Camelopardalis; Canes Venatici; Chamaeleon; Circinus; Corona Australis; Dorado; Equuleus;
      Fornax; Grus; Horologium; Hydrus; Indus; Lacerta; Leo Minor; Lynx; Mensa; Microscopium; Musca; Norma; Octans; Pictor;
      Piscis Austrinus; Puppis; Pyxis; Reticulum; Sculptor; Scutum; Serpens; Sextans; Telescopium; Triangulum;
      Triangulum Australe; Tucana; Vela; Volans`,
  },
];
