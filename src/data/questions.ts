import { Question } from '../types';

export const STATIC_QUESTIONS: Question[] = [
  // === GLOBAL GENERAL KNOWLEDGE ===
  {
    id: 'g1', category: 'Geographie', region: 'global',
    question: 'Welches ist das größte Land der Welt (Fläche)?',
    choices: [{ id: 'a', text: 'Russland' }, { id: 'b', text: 'Kanada' }, { id: 'c', text: 'China' }, { id: 'd', text: 'USA' }],
    answerId: 'a',
  },
  {
    id: 'g2', category: 'Wissenschaft', region: 'global',
    question: 'Wer hat die Relativitätstheorie formuliert?',
    choices: [{ id: 'a', text: 'Isaac Newton' }, { id: 'b', text: 'Albert Einstein' }, { id: 'c', text: 'Galileo Galilei' }, { id: 'd', text: 'Max Planck' }],
    answerId: 'b',
  },
  {
    id: 'g3', category: 'Geographie', region: 'global',
    question: 'Welches ist das höchste Gebirge der Welt?',
    choices: [{ id: 'a', text: 'Himalaya' }, { id: 'b', text: 'Anden' }, { id: 'c', text: 'Rocky Mountains' }, { id: 'd', text: 'Alpen' }],
    answerId: 'a',
  },
  {
    id: 'g4', category: 'Wissenschaft', region: 'global',
    question: 'Welches chemische Element hat das Symbol "O"?',
    choices: [{ id: 'a', text: 'Gold' }, { id: 'b', text: 'Osmium' }, { id: 'c', text: 'Sauerstoff' }, { id: 'd', text: 'Silber' }],
    answerId: 'c',
  },
  {
    id: 'g5', category: 'Geschichte', region: 'global',
    question: 'In welchem Jahr fiel die Berliner Mauer?',
    choices: [{ id: 'a', text: '1987' }, { id: 'b', text: '1989' }, { id: 'c', text: '1991' }, { id: 'd', text: '1990' }],
    answerId: 'b',
  },
  {
    id: 'g6', category: 'Geographie', region: 'global',
    question: 'Welcher ist der längste Fluss der Welt?',
    choices: [{ id: 'a', text: 'Amazonas' }, { id: 'b', text: 'Nil' }, { id: 'c', text: 'Jangtse' }, { id: 'd', text: 'Mississippi' }],
    answerId: 'b',
  },
  {
    id: 'g7', category: 'Wissenschaft', region: 'global',
    question: 'Wie viele Planeten hat unser Sonnensystem?',
    choices: [{ id: 'a', text: '7' }, { id: 'b', text: '8' }, { id: 'c', text: '9' }, { id: 'd', text: '10' }],
    answerId: 'b',
  },
  {
    id: 'g8', category: 'Kultur', region: 'global',
    question: 'Wer malte die Mona Lisa?',
    choices: [{ id: 'a', text: 'Michelangelo' }, { id: 'b', text: 'Leonardo da Vinci' }, { id: 'c', text: 'Raphael' }, { id: 'd', text: 'Rembrandt' }],
    answerId: 'b',
  },
  {
    id: 'g9', category: 'Geographie', region: 'global',
    question: 'Welcher Ozean ist der größte?',
    choices: [{ id: 'a', text: 'Atlantik' }, { id: 'b', text: 'Indischer Ozean' }, { id: 'c', text: 'Pazifik' }, { id: 'd', text: 'Arktischer Ozean' }],
    answerId: 'c',
  },
  {
    id: 'g10', category: 'Geschichte', region: 'global',
    question: 'Wer war der erste Mensch auf dem Mond?',
    choices: [{ id: 'a', text: 'Buzz Aldrin' }, { id: 'b', text: 'Neil Armstrong' }, { id: 'c', text: 'Juri Gagarin' }, { id: 'd', text: 'John Glenn' }],
    answerId: 'b',
  },
  {
    id: 'g11', category: 'Wissenschaft', region: 'global',
    question: 'Was ist die Hauptfunktion der roten Blutkörperchen?',
    choices: [{ id: 'a', text: 'Infektionen bekämpfen' }, { id: 'b', text: 'Sauerstoff transportieren' }, { id: 'c', text: 'Blut gerinnen' }, { id: 'd', text: 'Nährstoffe speichern' }],
    answerId: 'b',
  },
  {
    id: 'g12', category: 'Kultur', region: 'global',
    question: 'In welcher Stadt steht das Kolosseum?',
    choices: [{ id: 'a', text: 'Athen' }, { id: 'b', text: 'Rom' }, { id: 'c', text: 'Istanbul' }, { id: 'd', text: 'Madrid' }],
    answerId: 'b',
  },
  {
    id: 'g13', category: 'Geographie', region: 'global',
    question: 'Welches Land hat die meisten Einwohner?',
    choices: [{ id: 'a', text: 'Indien' }, { id: 'b', text: 'USA' }, { id: 'c', text: 'China' }, { id: 'd', text: 'Indonesien' }],
    answerId: 'a',
  },
  {
    id: 'g14', category: 'Wissenschaft', region: 'global',
    question: 'Welches Gas macht den größten Teil der Erdatmosphäre aus?',
    choices: [{ id: 'a', text: 'Sauerstoff' }, { id: 'b', text: 'Kohlendioxid' }, { id: 'c', text: 'Stickstoff' }, { id: 'd', text: 'Wasserstoff' }],
    answerId: 'c',
  },
  {
    id: 'g15', category: 'Geschichte', region: 'global',
    question: 'Welches Imperium baute das Kolosseum in Rom?',
    choices: [{ id: 'a', text: 'Griechisches Reich' }, { id: 'b', text: 'Römisches Reich' }, { id: 'c', text: 'Osmanisches Reich' }, { id: 'd', text: 'Persisches Reich' }],
    answerId: 'b',
  },
  {
    id: 'g16', category: 'Kultur', region: 'global',
    question: 'Wer komponierte die "Neunte Symphonie"?',
    choices: [{ id: 'a', text: 'Mozart' }, { id: 'b', text: 'Bach' }, { id: 'c', text: 'Beethoven' }, { id: 'd', text: 'Haydn' }],
    answerId: 'c',
  },
  {
    id: 'g17', category: 'Wissenschaft', region: 'global',
    question: 'Wie heißt die Einheit für elektrischen Widerstand?',
    choices: [{ id: 'a', text: 'Volt' }, { id: 'b', text: 'Ampere' }, { id: 'c', text: 'Watt' }, { id: 'd', text: 'Ohm' }],
    answerId: 'd',
  },
  {
    id: 'g18', category: 'Geographie', region: 'global',
    question: 'Welche Wüste ist die größte der Welt?',
    choices: [{ id: 'a', text: 'Gobi' }, { id: 'b', text: 'Sahara' }, { id: 'c', text: 'Antarktische Wüste' }, { id: 'd', text: 'Kalahari' }],
    answerId: 'c',
  },

  // === EUROPEAN / GENERAL ===
  {
    id: 'e1', category: 'Europa', region: 'global',
    question: 'Wie viele Mitgliedstaaten hat die Europäische Union (2024)?',
    choices: [{ id: 'a', text: '25' }, { id: 'b', text: '27' }, { id: 'c', text: '28' }, { id: 'd', text: '30' }],
    answerId: 'b',
  },
  {
    id: 'e2', category: 'Europa', region: 'global',
    question: 'In welcher Stadt hat das Europäische Parlament seinen Hauptsitz?',
    choices: [{ id: 'a', text: 'Brüssel' }, { id: 'b', text: 'Straßburg' }, { id: 'c', text: 'Luxemburg' }, { id: 'd', text: 'Den Haag' }],
    answerId: 'b',
  },
  {
    id: 'e3', category: 'Europa', region: 'global',
    question: 'Welche Währung verwenden die meisten EU-Länder?',
    choices: [{ id: 'a', text: 'Dollar' }, { id: 'b', text: 'Pfund' }, { id: 'c', text: 'Euro' }, { id: 'd', text: 'Franc' }],
    answerId: 'c',
  },
  {
    id: 'e4', category: 'Geographie', region: 'global',
    question: 'Welches ist das kleinste Land Europas?',
    choices: [{ id: 'a', text: 'Monaco' }, { id: 'b', text: 'Vatikanstadt' }, { id: 'c', text: 'San Marino' }, { id: 'd', text: 'Liechtenstein' }],
    answerId: 'b',
  },
  {
    id: 'e5', category: 'Geographie', region: 'global',
    question: 'Durch wie viele Länder fließt die Donau?',
    choices: [{ id: 'a', text: '8' }, { id: 'b', text: '10' }, { id: 'c', text: '12' }, { id: 'd', text: '6' }],
    answerId: 'b',
  },

  // === AUSTRIA (AT) ===
  {
    id: 'at1', category: 'Österreich', region: 'AT',
    question: 'Welcher Fluss fließt durch Wien?',
    choices: [{ id: 'a', text: 'Donau' }, { id: 'b', text: 'Rhein' }, { id: 'c', text: 'Elbe' }, { id: 'd', text: 'Seine' }],
    answerId: 'a',
  },
  {
    id: 'at2', category: 'Österreich', region: 'AT',
    question: 'Wie viele Bundesländer hat Österreich?',
    choices: [{ id: 'a', text: '7' }, { id: 'b', text: '8' }, { id: 'c', text: '9' }, { id: 'd', text: '10' }],
    answerId: 'c',
  },
  {
    id: 'at3', category: 'Österreich', region: 'AT',
    question: 'Welche Stadt ist die Landeshauptstadt von Oberösterreich?',
    choices: [{ id: 'a', text: 'Linz' }, { id: 'b', text: 'Wels' }, { id: 'c', text: 'Steyr' }, { id: 'd', text: 'Vöcklabruck' }],
    answerId: 'a',
  },
  {
    id: 'at4', category: 'Österreich', region: 'AT',
    question: 'Welcher Berg ist der höchste in Österreich?',
    choices: [{ id: 'a', text: 'Dachstein' }, { id: 'b', text: 'Großglockner' }, { id: 'c', text: 'Wildspitze' }, { id: 'd', text: 'Zugspitze' }],
    answerId: 'b',
  },
  {
    id: 'at5', category: 'Österreich', region: 'AT',
    question: 'Welches bekannte Festival findet jährlich in Salzburg statt?',
    choices: [{ id: 'a', text: 'Wiener Festwochen' }, { id: 'b', text: 'Salzburger Festspiele' }, { id: 'c', text: 'Bregenzer Festspiele' }, { id: 'd', text: 'Donauinselfest' }],
    answerId: 'b',
  },
  {
    id: 'at6', category: 'Österreich', region: 'AT',
    question: 'Wann wurde Österreich Mitglied der EU?',
    choices: [{ id: 'a', text: '1990' }, { id: 'b', text: '1993' }, { id: 'c', text: '1995' }, { id: 'd', text: '1999' }],
    answerId: 'c',
  },
  {
    id: 'at7', category: 'Österreich', region: 'AT',
    question: 'Welches Gericht gilt als typisch österreichisch?',
    choices: [{ id: 'a', text: 'Currywurst' }, { id: 'b', text: 'Wiener Schnitzel' }, { id: 'c', text: 'Rösti' }, { id: 'd', text: 'Flammkuchen' }],
    answerId: 'b',
  },
  {
    id: 'at8', category: 'Österreich', region: 'AT',
    question: 'Welcher Komponist wurde in Salzburg geboren?',
    choices: [{ id: 'a', text: 'Beethoven' }, { id: 'b', text: 'Haydn' }, { id: 'c', text: 'Mozart' }, { id: 'd', text: 'Schubert' }],
    answerId: 'c',
  },
  {
    id: 'at9', category: 'Österreich', region: 'AT',
    question: 'Welcher See liegt an der Grenze zwischen Österreich und der Schweiz?',
    choices: [{ id: 'a', text: 'Wolfgangsee' }, { id: 'b', text: 'Bodensee' }, { id: 'c', text: 'Neusiedler See' }, { id: 'd', text: 'Attersee' }],
    answerId: 'b',
  },
  {
    id: 'at10', category: 'Österreich', region: 'AT',
    question: 'Welches Wahrzeichen steht am Wiener Stephansplatz?',
    choices: [{ id: 'a', text: 'Hofburg' }, { id: 'b', text: 'Stephansdom' }, { id: 'c', text: 'Schloss Belvedere' }, { id: 'd', text: 'Prater' }],
    answerId: 'b',
  },

  // === GERMANY (DE) ===
  {
    id: 'de1', category: 'Deutschland', region: 'DE',
    question: 'Wie viele Bundesländer hat Deutschland?',
    choices: [{ id: 'a', text: '14' }, { id: 'b', text: '16' }, { id: 'c', text: '15' }, { id: 'd', text: '13' }],
    answerId: 'b',
  },
  {
    id: 'de2', category: 'Deutschland', region: 'DE',
    question: 'Welche Stadt ist die Hauptstadt von Bayern?',
    choices: [{ id: 'a', text: 'Nürnberg' }, { id: 'b', text: 'München' }, { id: 'c', text: 'Augsburg' }, { id: 'd', text: 'Stuttgart' }],
    answerId: 'b',
  },
  {
    id: 'de3', category: 'Deutschland', region: 'DE',
    question: 'Welcher Fluss fließt durch Frankfurt?',
    choices: [{ id: 'a', text: 'Rhein' }, { id: 'b', text: 'Elbe' }, { id: 'c', text: 'Main' }, { id: 'd', text: 'Donau' }],
    answerId: 'c',
  },
  {
    id: 'de4', category: 'Deutschland', region: 'DE',
    question: 'Wann war die Deutsche Wiedervereinigung?',
    choices: [{ id: 'a', text: '1989' }, { id: 'b', text: '1990' }, { id: 'c', text: '1991' }, { id: 'd', text: '1988' }],
    answerId: 'b',
  },
  {
    id: 'de5', category: 'Deutschland', region: 'DE',
    question: 'Welches ist das größte Bundesland Deutschlands (Fläche)?',
    choices: [{ id: 'a', text: 'Niedersachsen' }, { id: 'b', text: 'Nordrhein-Westfalen' }, { id: 'c', text: 'Bayern' }, { id: 'd', text: 'Baden-Württemberg' }],
    answerId: 'c',
  },
  {
    id: 'de6', category: 'Deutschland', region: 'DE',
    question: 'Welches Fest wird jährlich in München gefeiert?',
    choices: [{ id: 'a', text: 'Karneval' }, { id: 'b', text: 'Oktoberfest' }, { id: 'c', text: 'Schützenfest' }, { id: 'd', text: 'Weinfest' }],
    answerId: 'b',
  },
  {
    id: 'de7', category: 'Deutschland', region: 'DE',
    question: 'Welcher deutsche Dichter schrieb "Faust"?',
    choices: [{ id: 'a', text: 'Schiller' }, { id: 'b', text: 'Goethe' }, { id: 'c', text: 'Heine' }, { id: 'd', text: 'Brecht' }],
    answerId: 'b',
  },

  // === SWITZERLAND (CH) ===
  {
    id: 'ch1', category: 'Schweiz', region: 'CH',
    question: 'Wie viele Amtssprachen hat die Schweiz?',
    choices: [{ id: 'a', text: '2' }, { id: 'b', text: '3' }, { id: 'c', text: '4' }, { id: 'd', text: '5' }],
    answerId: 'c',
  },
  {
    id: 'ch2', category: 'Schweiz', region: 'CH',
    question: 'Welche Stadt ist die Bundesstadt der Schweiz?',
    choices: [{ id: 'a', text: 'Zürich' }, { id: 'b', text: 'Genf' }, { id: 'c', text: 'Bern' }, { id: 'd', text: 'Basel' }],
    answerId: 'c',
  },
  {
    id: 'ch3', category: 'Schweiz', region: 'CH',
    question: 'Welcher Berg ist das Wahrzeichen der Schweiz?',
    choices: [{ id: 'a', text: 'Mont Blanc' }, { id: 'b', text: 'Matterhorn' }, { id: 'c', text: 'Jungfrau' }, { id: 'd', text: 'Eiger' }],
    answerId: 'b',
  },

  // === MORE GLOBAL ===
  {
    id: 'g19', category: 'Geschichte', region: 'global',
    question: 'Welches Land schenkte den USA die Freiheitsstatue?',
    choices: [{ id: 'a', text: 'England' }, { id: 'b', text: 'Frankreich' }, { id: 'c', text: 'Spanien' }, { id: 'd', text: 'Deutschland' }],
    answerId: 'b',
  },
  {
    id: 'g20', category: 'Wissenschaft', region: 'global',
    question: 'Welches Vitamin produziert der Körper bei Sonnenlicht?',
    choices: [{ id: 'a', text: 'Vitamin A' }, { id: 'b', text: 'Vitamin B12' }, { id: 'c', text: 'Vitamin C' }, { id: 'd', text: 'Vitamin D' }],
    answerId: 'd',
  },
  {
    id: 'g21', category: 'Kultur', region: 'global',
    question: 'Welches Instrument hat 88 Tasten?',
    choices: [{ id: 'a', text: 'Gitarre' }, { id: 'b', text: 'Klavier' }, { id: 'c', text: 'Orgel' }, { id: 'd', text: 'Akkordeon' }],
    answerId: 'b',
  },
  {
    id: 'g22', category: 'Geographie', region: 'global',
    question: 'Auf welchem Kontinent liegt Ägypten?',
    choices: [{ id: 'a', text: 'Asien' }, { id: 'b', text: 'Europa' }, { id: 'c', text: 'Afrika' }, { id: 'd', text: 'Südamerika' }],
    answerId: 'c',
  },
  {
    id: 'g23', category: 'Wissenschaft', region: 'global',
    question: 'Was ist H₂O?',
    choices: [{ id: 'a', text: 'Salzsäure' }, { id: 'b', text: 'Wasser' }, { id: 'c', text: 'Wasserstoffperoxid' }, { id: 'd', text: 'Ethanol' }],
    answerId: 'b',
  },
  {
    id: 'g24', category: 'Geschichte', region: 'global',
    question: 'In welchem Jahrhundert begann die Französische Revolution?',
    choices: [{ id: 'a', text: '17. Jahrhundert' }, { id: 'b', text: '18. Jahrhundert' }, { id: 'c', text: '19. Jahrhundert' }, { id: 'd', text: '16. Jahrhundert' }],
    answerId: 'b',
  },
  {
    id: 'g25', category: 'Kultur', region: 'global',
    question: 'Welche Sprache wird in Brasilien gesprochen?',
    choices: [{ id: 'a', text: 'Spanisch' }, { id: 'b', text: 'Portugiesisch' }, { id: 'c', text: 'Französisch' }, { id: 'd', text: 'Englisch' }],
    answerId: 'b',
  },
];
