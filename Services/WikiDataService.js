//wiki data sparql endpoint
//used for getting qids and general information

const WIKIDATA_ENDPOINT = "https://query.wikidata.org/sparql";

// need this to get more detailed descriptions to fill out the page
const WIKIPEDIA_ENDPOINT = "https://en.wikipedia.org/w/api.php";


// note: the id in this field is the Qid provided by the wikidata api
export async function getBuildingDataById(qid) {

    //check if the wikidata id is valid
    if (!qid || !qid.startsWith("Q")) {
        throw new Error("Invalid Wikidata ID");
    }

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
    }`;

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
        exchars: "100000", // limit chars, in case its super long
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

    const pages = data .query.pages;
    const page = Object.values(pages)[0];

    return page?.extract || null;

}


// need to make sure the qid is actually a building, else user can type 
// whatever they want for the qid and it'll generate a page with the data
export async function isBuilding(qid) {

    //check if the wikidata id is valid
    if (!qid || !qid.startsWith("Q")) {
        throw new Error("Invalid Wikidata ID");
    }

    // verify that the qid is a building by checking if it falls in the category of buildings
    const query = `
    ASK {
      wd:${qid} wdt:P31/wdt:P279* wd:Q811979.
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

