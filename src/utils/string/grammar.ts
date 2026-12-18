/* Grammar string arrays from romfs/bin/message/grammar, with duplicates removed */
// English: VAR 1300-03 (VAR 1303-06 in MsgStd games)
export const grammarEN = [
  ["the "],          // DefArt
  ["The "],          // DefArtCap
  ["a ", "an ", ""], // IndArt
  ["A ", "An ", ""], // IndArtCap
];

// French: VAR 1400-0B (VAR 1403-0C,0F-10 in MsgStd games)
export const grammarFR = [
  ["le ", "l’", "la ", "les "],           // DefArt
  ["Le ", "L’", "La ", "Les "],           // DefArtCap
  ["un ", "une ", "des ", ""],            // IndArt
  ["Un ", "Une ", "Des ", ""],            // IndArtCap
  ["au ", "à l’", "à la ", "aux ", "à "], // A_DefArt
  ["Au ", "À l’", "À la ", "Aux ", "À "], // A_DefArtCap
  ["du ", "de l’", "de la ", "des "],     // De_DefArt
  ["Du ", "De l’", "De la ", "Des "],     // De_DefArtCap
  ["de ", "d’"],                          // De
  ["De ", "D’"],                          // DeCap
  ["que ", "qu’"],                        // Que
  ["Que ", "Qu’"],                        // QueCap
];

// Italian: VAR 1500-0F (VAR 1403-0C,10-15 in MsgStd games)
export const grammarIT = [
  ["il ", "l’", "lo ", "la ", "i ", "gli ", "le "],                                                // DefArt
  ["Il ", "L’", "Lo ", "La ", "I ", "Gli ", "Le "],                                                // DefArtCap
  ["un ", "uno ", "una ", "un’", "dei ", "degli ", "delle ", "del ", "dell’", "dello ", "della "], // IndArt
  ["Un ", "Uno ", "Una ", "Un’", "Dei ", "Degli ", "Delle ", "Del ", "Dell’", "Dello ", "Della "], // IndArtCap
  ["del ", "dell’", "dello ", "della ", "dei ", "degli ", "delle "],                               // Di_DefArt
  ["Del ", "Dell’", "Dello ", "Della ", "Dei ", "Degli ", "Delle "],                               // Di_DefArtCap
  ["sul ", "sull’", "sullo ", "sulla ", "sui ", "sugli ", "sulle "],                               // Su_DefArt
  ["Sul ", "Sull’", "Sullo ", "Sulla ", "Sui ", "Sugli ", "Sulle "],                               // Su_DefArtCap
  ["al ", "all’", "allo ", "alla ", "ai ", "agli ", "alle "],                                      // A_DefArt
  ["Al ", "All’", "Allo ", "Alla ", "Ai ", "Agli ", "Alle "],                                      // A_DefArtCap
  ["nel ", "nell’", "nello ", "nella ", "nei ", "negli ", "nelle "],                               // In_DefArt
  ["Nel ", "Nell’", "Nello ", "Nella ", "Nei ", "Negli ", "Nelle "],                               // In_DefArtCap
  ["e ", "ed "],                                                                                   // Ed
  ["E ", "Ed "],                                                                                   // EdCap
  ["a ", "ad "],                                                                                   // Ad
  ["A ", "Ad "],                                                                                   // AdCap
];

// German: VAR 1600-07 (VAR 1603-0A in MsgStd games)
export const grammarDE = [
  ["der ", "die ", "das "],        // DefArtNom
  ["Der ", "Die ", "Das "],        // DefArtNomCap
  ["ein ", "eine ", ""],           // IndArtNom
  ["Ein ", "Eine ", ""],           // IndArtNomCap
  ["den ", "die ", "das "],        // DefArtAcc
  ["Den ", "Die ", "Das "],        // DefArtAccCap
  ["einen ", "eine ", "ein ", ""], // IndArtAcc
  ["Einen ", "Eine ", "Ein ", ""], // IndArtAccCap
];

// Spanish: VAR 1700-0F (VAR 1703-0E,13-16 in MsgStd games)
export const grammarES = [
  ["el ", "la ", "los ", "las "],                  // DefArt
  ["El ", "La ", "Los ", "Las "],                  // DefArtCap
  ["un ", "una ", "unos ", "unas ", ""],           // IndArt
  ["Un ", "Una ", "Unos ", "Unas ", ""],           // IndArtCap
  ["del ", "de la ", "de los ", "de las "],        // De_DefArt
  ["Del ", "De la ", "De los ", "De las "],        // De_DefArtCap
  ["al ", "a la ", "a los ", "a las "],            // A_DefArt
  ["Al ", "A la ", "A los ", "A las "],            // A_DefArtCap
  ["el ", "la ", "los ", "las ", ""],              // DefArt_TrTypeAndName
  ["El ", "La ", "Los ", "Las ", ""],              // DefArtCap_TrTypeAndName
  ["al ", "a la ", "a los ", "a las ", "a "],      // A_DefArt_TrTypeAndName
  ["del ", "de la ", "de los ", "de las ", "de "], // De_DefArt_TrTypeAndName
  ["y ", "e "],                                    // y/e
  ["Y ", "E "],                                    // Y/E
  ["o ", "u "],                                    // o/u
  ["O ", "U "],                                    // O/U
];

// Korean: VAR 1900
export const particlesKO = [
  ['', ''], // none
  ['은', '는'], // 은/는, topic particle
  ['을', '를'], // 을/를, object particle
  ['이', '가'], // 이/가, subject particle
  ['과', '와'], // 과/와, formal conjunctive particle
  ['으', ''], // 으로/로, directional particle (also the instrumental particle)
  ['이', ''], // 이랑/랑, informal conjunctive particle (also used for 이다/이라고/이여/etc.)
  ['아', '야'], // 아/야, vocative particle
  ['이에', '예'], // 이에요/예요, informal polite copula
];
export const particlesKONames = ["none", "ha", "wo", "ga", "to", "ni", "ya", "san", "desu"];
export const particlesKONamesK = ["none", "eun_neun", "eul_reul", "i_ga", "gwa_wa", "eu_", "i_", "a_ya"]; // TCG Pocket, UNITE
