export interface City {
  name: string;
  slug: string;
  state: string;
  zipCodes: string[];
  neighborhoods: string[];
  buergeramtUrl: string;
  averageMovingCost: number;
  localChallenge: string;
}

export type StateData = {
  name: string;
  count: number;
  cities: City[];
};

export const germanStatesWithCities: StateData[] = [
  { 
    name: 'Baden-Württemberg', 
    count: 140, 
    cities: [
      { name: "Stuttgart", slug: "Stuttgart", state: "Baden-Württemberg", zipCodes: ["70173", "70569"], neighborhoods: ["Mitte", "Bad Cannstatt"], buergeramtUrl: "https://www.stuttgart.de/buergeramt", averageMovingCost: 850, localChallenge: "die Kessellage und viele steile Straßen" },
      { name: "Karlsruhe", slug: "Karlsruhe", state: "Baden-Württemberg", zipCodes: ["76131"], neighborhoods: ["Südstadt", "Durlach"], buergeramtUrl: "https://www.karlsruhe.de", averageMovingCost: 750, localChallenge: "die dichte fächerförmige Innenstadt" },
    ] 
  },
  { 
    name: 'Bayern', 
    count: 85, 
    cities: [
      { 
        name: "München", 
        slug: "München", 
        state: "Bayern",
        zipCodes: ["80331", "80802", "81379", "81541", "81675"], 
        neighborhoods: ["Schwabing", "Bogenhausen", "Haidhausen", "Glockenbachviertel", "Maxvorstadt"], 
        buergeramtUrl: "https://stadt.muenchen.de/buergerservice", 
        averageMovingCost: 1150, 
        localChallenge: "den enormen Parkdruck, fehlende Halteverbotszonen und teils sehr enge Altbautreppenhäuser" 
      },
      { name: "Nürnberg", slug: "Nürnberg", state: "Bayern", zipCodes: ["90402"], neighborhoods: ["Altstadt", "Gostenhof"], buergeramtUrl: "https://www.nuernberg.de", averageMovingCost: 800, localChallenge: "die verwinkelten Gassen in der Burganlage" },
    ] 
  },
  { 
    name: 'Berlin', 
    count: 1, 
    cities: [
      { 
        name: "Berlin", 
        slug: "Berlin", 
        state: "Berlin",
        zipCodes: ["10115", "10437", "10999", "12045", "14195"], 
        neighborhoods: ["Mitte", "Prenzlauer Berg", "Kreuzberg", "Neukölln", "Charlottenburg"], 
        buergeramtUrl: "https://service.berlin.de/dienstleistungen", 
        averageMovingCost: 950, 
        localChallenge: "fünfstöckige Altbauten ohne Aufzug in den Szenevierteln und der dichte Berufsverkehr" 
      }
    ] 
  },
  { 
    name: 'Nordrhein-Westfalen', 
    count: 120, 
    cities: [
      { 
        name: "Bochum", 
        slug: "Bochum", 
        state: "Nordrhein-Westfalen",
        zipCodes: ["44787", "44789", "44801", "44866", "44892"], 
        neighborhoods: ["Innenstadt", "Ehrenfeld", "Wattenscheid", "Querenburg", "Langendreer"], 
        buergeramtUrl: "https://www.bochum.de/Buergerbuero", 
        averageMovingCost: 700, 
        localChallenge: "stark befahrene Zonen rund um die Universität und dichte Wohnsiedlungen im Ruhrgebiet" 
      },
      { 
        name: "Essen", 
        slug: "Essen", 
        state: "Nordrhein-Westfalen",
        zipCodes: ["45127", "45130", "45276", "45326"], 
        neighborhoods: ["Rüttenscheid", "Holsterhausen", "Bredeney", "Altendorf", "Südviertel"], 
        buergeramtUrl: "https://www.essen.de/rathaus/aemter/ordnungsamt/buergeraemter.de.html", 
        averageMovingCost: 780, 
        localChallenge: "den dichten Berufsverkehr auf der A40 und die schwierige Parkplatzsituation im beliebten Rüttenscheid" 
      },
      { 
        name: "Dortmund", 
        slug: "Dortmund", 
        state: "Nordrhein-Westfalen",
        zipCodes: ["44135", "44137", "44139", "44265", "44309"], 
        neighborhoods: ["Kreuzviertel", "Hörde", "Kaiserviertel", "Brackel", "Klinikviertel"], 
        buergeramtUrl: "https://www.dortmund.de/dortmund-erleben/buergerdienste/", 
        averageMovingCost: 740, 
        localChallenge: "oft fehlende Parkmöglichkeiten für LKWs im Kreuzviertel sowie Einschränkungen durch den Stadionverkehr" 
      }
    ] 
  }
];

export function getCitiesByState(stateName: string): City[] {
  const state = germanStatesWithCities.find(s => s.name === stateName);
  return state?.cities || [];
}

export function getCityMetadata(stateName: string, cityName: string): City | null {
  const cities = getCitiesByState(stateName);
  return cities.find(c => c.name.toLowerCase() === cityName.toLowerCase()) || null;
}
