// This file acts as our source of truth for the German states and major cities
// In a real production app with thousands of cities, this would come from an API/Database

export type CityData = {
  name: string;
  count: number;
  cities: string[];
};

export const germanStatesWithCities: CityData[] = [
  { 
    name: 'Baden-Württemberg', 
    count: 140, 
    cities: ["Stuttgart", "Karlsruhe", "Mannheim", "Freiburg im Breisgau", "Heidelberg", "Ulm", "Heilbronn", "Pforzheim", "Reutlingen", "Ludwigsburg", "Tübingen"] 
  },
  { 
    name: 'Bayern', 
    count: 85, 
    cities: ["München", "Nürnberg", "Augsburg", "Regensburg", "Ingolstadt", "Würzburg", "Fürth", "Erlangen", "Bamberg", "Bayreuth", "Aschaffenburg"] 
  },
  { 
    name: 'Berlin', 
    count: 1, 
    cities: ["Berlin"] 
  },
  { 
    name: 'Brandenburg', 
    count: 45, 
    cities: ["Potsdam", "Cottbus", "Brandenburg an der Havel", "Frankfurt (Oder)", "Oranienburg", "Falkensee", "Bernau bei Berlin", "Eberswalde"] 
  },
  { 
    name: 'Bremen', 
    count: 2, 
    cities: ["Bremen", "Bremerhaven"] 
  },
  { 
    name: 'Hamburg', 
    count: 1, 
    cities: ["Hamburg"] 
  },
  { 
    name: 'Hessen', 
    count: 75, 
    cities: ["Frankfurt am Main", "Wiesbaden", "Kassel", "Darmstadt", "Offenbach am Main", "Hanau", "Gießen", "Marburg", "Fulda", "Rüsselsheim am Main"] 
  },
  { 
    name: 'Mecklenburg-Vorpommern', 
    count: 30, 
    cities: ["Rostock", "Schwerin", "Neubrandenburg", "Stralsund", "Greifswald", "Wismar", "Güstrow"] 
  },
  { 
    name: 'Niedersachsen', 
    count: 95, 
    cities: ["Hannover", "Braunschweig", "Oldenburg", "Osnabrück", "Wolfsburg", "Göttingen", "Hildesheim", "Salzgitter", "Delmenhorst", "Lüneburg"] 
  },
  { 
    name: 'Nordrhein-Westfalen', 
    count: 120, 
    cities: ["Köln", "Düsseldorf", "Dortmund", "Essen", "Duisburg", "Bochum", "Wuppertal", "Bielefeld", "Bonn", "Münster", "Gelsenkirchen", "Mönchengladbach", "Aachen", "Braunschweig", "Krefeld", "Oberhausen"] 
  },
  { 
    name: 'Rheinland-Pfalz', 
    count: 65, 
    cities: ["Mainz", "Ludwigshafen am Rhein", "Koblenz", "Trier", "Kaiserslautern", "Worms", "Neu-Wied", "Neustadt an der Weinstraße", "Speyer"] 
  },
  { 
    name: 'Saarland', 
    count: 15, 
    cities: ["Saarbrücken", "Neunkirchen", "Homburg", "Völklingen", "Sankt Ingbert", "Saarlouis", "Merzig"] 
  },
  { 
    name: 'Sachsen', 
    count: 50, 
    cities: ["Leipzig", "Dresden", "Chemnitz", "Zwickau", "Plauen", "Görlitz", "Freiberg", "Bautzen", "Freital", "Pirna"] 
  },
  { 
    name: 'Sachsen-Anhalt', 
    count: 40, 
    cities: ["Halle (Saale)", "Magdeburg", "Dessau-Roßlau", "Wittenberg", "Weißenfels", "Halberstadt", "Stendal", "Bitterfeld-Wolfen"] 
  },
  { 
    name: 'Schleswig-Holstein', 
    count: 55, 
    cities: ["Kiel", "Lübeck", "Flensburg", "Neumünster", "Norderstedt", "Elmshorn", "Pinneberg", "Wedel", "Ahrensburg", "Itzehoe"] 
  },
  { 
    name: 'Thüringen', 
    count: 35, 
    cities: ["Erfurt", "Jena", "Gera", "Weimar", "Gotha", "Eisenach", "Nordhausen", "Ilmenau", "Suhl", "Mühlhausen/Thüringen"] 
  },
];
