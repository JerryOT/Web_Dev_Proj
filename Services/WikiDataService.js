//wiki data sparql endpoint
//used for getting qids and general information

const WIKIDATA_ENDPOINT = "https://query.wikidata.org/sparql";

// need this to get more detailed descriptions to fill out the page
const WIKIPEDIA_ENDPOINT = "https://en.wikipedia.org/w/api.php";
const CURATED_BUILDING_IDS = [
    "Q2559480",
    "Q716667",
    "Q10285",
    "Q39054",
    "Q4152",
    "Q2981",
    "Q9141"
];

function validateWikidataId(qid) {
    if (typeof qid !== "string" || !/^Q\d+$/.test(qid)) {
        throw new Error("Invalid Wikidata ID");
    }
}

function getEnglishLabel(binding) {
    const label = binding?.value;
    return label && !/^Q\d+$/.test(label) ? label : null;
}

export async function getBuildings() {
    const curatedIds = CURATED_BUILDING_IDS.map((qid) => `wd:${qid}`).join(" ");
    const query = `
    SELECT DISTINCT
      ?building
      ?buildingLabel
      ?countryLabel
      ?locationLabel
      ?date
      ?image
    WHERE {
      {
        VALUES ?building { ${curatedIds} }
      }
      UNION
      {
        SELECT DISTINCT ?building WHERE {
          ?building wdt:P31/wdt:P279* wd:Q839954;
            wdt:P18 ?candidateImage.
        }
        LIMIT 40
      }

      OPTIONAL { ?building wdt:P17 ?country. }
      OPTIONAL { ?building wdt:P276 ?location. }
      OPTIONAL { ?building wdt:P571 ?date. }
      OPTIONAL { ?building wdt:P18 ?image. }

      SERVICE wikibase:label {
        bd:serviceParam wikibase:language "en".
      }
    }
  `;
    const params = new URLSearchParams({
        query,
        format: "json"
    });
    const response = await fetch(`${WIKIDATA_ENDPOINT}?${params}`, {
        headers: {
            Accept: "application/sparql-results+json"
        }
    });

    if (!response.ok) {
        throw new Error("Failed to retrieve buildings from Wikidata");
    }

    const data = await response.json();
    if (!Array.isArray(data?.results?.bindings)) {
        throw new Error("Wikidata returned an invalid building list");
    }

    const buildings = new Map();

    for (const binding of data.results.bindings) {
        const wikidataId = binding.building?.value.match(/\/(Q\d+)$/)?.[1];
        const name = getEnglishLabel(binding.buildingLabel);
        if (!wikidataId || !name) continue;

        const country = getEnglishLabel(binding.countryLabel) || "Unknown";
        const location = [
            getEnglishLabel(binding.locationLabel),
            country !== "Unknown" ? country : null
        ].filter((value, index, values) => value && values.indexOf(value) === index).join(", ");
        const dateYear = binding.date?.value?.match(/^([+-]?\d+)-/)?.[1];
        const building = {
            wikidataId,
            name,
            country,
            location: location || country,
            year: dateYear ? Number(dateYear) : null,
            image: binding.image?.value || ""
        };
        const current = buildings.get(wikidataId);
        const completeness = (entry) =>
            Number(entry.country !== "Unknown") +
            Number(entry.location !== entry.country) +
            Number(entry.year !== null) +
            Number(Boolean(entry.image));

        if (!current || completeness(building) > completeness(current)) {
            buildings.set(wikidataId, building);
        }
    }

    return [...buildings.values()];
}

// note: the id in this field is the Qid provided by the wikidata api
export async function getBuildingDataById(qid) {
    validateWikidataId(qid);

    const query = `
    SELECT
      ?buildingLabel
      ?description
      ?countryLabel
      ?locationLabel
      ?architectLabel
      ?styleLabel
      ?date
      ?image
      ?coordinate
      ?article
      ?articleTitle
      ?website
    WHERE {
      BIND(wd:${qid} AS ?building)

      OPTIONAL {
        ?building schema:description ?description.
        FILTER(LANG(?description) = "en")
      }

      OPTIONAL {
        ?article schema:about ?building;
        schema:isPartOf <https://en.wikipedia.org/>.
        BIND(STRAFTER(STR(?article), "https://en.wikipedia.org/wiki/") AS ?articleTitle)
      }


      OPTIONAL { ?building wdt:P17 ?country. }
      OPTIONAL { ?building wdt:P276 ?location. }
      OPTIONAL { ?building wdt:P84 ?architect. }
      OPTIONAL { ?building wdt:P149 ?style. }
      OPTIONAL { ?building wdt:P571 ?date. }
      OPTIONAL { ?building wdt:P18 ?image. }
      OPTIONAL { ?building wdt:P625 ?coordinate. }
      OPTIONAL { ?building wdt:P856 ?website. }

      SERVICE wikibase:label {
        bd:serviceParam wikibase:language "en".
      }
    }
  `;

    const params = new URLSearchParams({
        query,
        format: "json"
    });

    const response = await fetch(
        `${WIKIDATA_ENDPOINT}?${params}`,
        {
            headers: {
                Accept: "application/sparql-results+json"
            }
        }
    );

    if (!response.ok) {
        throw new Error("Failed to retrieve building details");
    }

    const data = await response.json();

    return data.results.bindings;


}


// need to make sure the qid is actually a building, else user can type 
// whatever they want for the qid and it'll generate a page with the data
export async function isBuilding(qid) {
    validateWikidataId(qid);

    // Include historic sites returned by the browse query as well as buildings.
    const query = `
    ASK {
      {
        wd:${qid} wdt:P31/wdt:P279* wd:Q811979.
      }
      UNION
      {
        wd:${qid} wdt:P31/wdt:P279* wd:Q839954.
      }
    }`;

    const params = new URLSearchParams({
        query,
        format: "json"
    });


    const response = await fetch(
        `${WIKIDATA_ENDPOINT}?${params.toString()}`,
        {
            headers: {
                Accept: "application/sparql-results+json"
            }
        }
    );

    if (!response.ok) {
        throw new Error("Verification Failed");
    }

    const data = await response.json();

    return data.boolean;

}

// wikidata can return the title of the corresponding wiki article for more details
// this function gets the wiki article, if the wikidata mentions one
export async function getBuildingArticle(title){

    if(!title){
        return null
    }
    

    // Parameters for the Wikipedia API
    const params = new URLSearchParams({
        action: "query",
        prop: "extracts",
        titles: title,
        explaintext: "1",
        exchars: "1000000", // limit chars, in case its super long
        format: "json",
        origin: "*"
    });

    const wikiArticleData = await fetch(
        `${WIKIPEDIA_ENDPOINT}?${params.toString()}`
    )

    if(!wikiArticleData.ok){        
        throw new Error("Problem fetching wiki article data")
    }

    const data = await wikiArticleData.json();

    const pages = data.query.pages;
    const page = Object.values(pages)[0];

    return page?.extract || null;

}




