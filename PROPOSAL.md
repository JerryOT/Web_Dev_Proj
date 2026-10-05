# TODO

# Team JMMR - Historical Buildings Explorer <br> (CSCI 3230U - Group Project)

## Topic

Our web application is a historical buildings explorer that allows users to discover and learn about historically and architecturally significant buildings from various historical locations. Users are able to browse buildings, search and filter by characteristics such as country, location, architectural style, and construction period, and select individual buildings to view more detailed information. Users can also save buildings that interest them to a personal collection for later viewing. The application is designed for students, tourists, history enthusiasts, architecture enthusiasts, and anyone interested in discovering historical architecture around the world.

## Data source

We plan to use the publicly available MaSS API, which provides data about historical and heritage sites.

- API: MaSS API
- Documentation: [MaSS API Documentation](https://mass.cultureelerfgoed.nl/api/)

The MaSS API provides JSON data for heritage sites and supports searching, listing, and retrieving individual records. It includes information such as a site's name, heritage type, coordinates, location, country, construction/commissioning year, and description.

### Endpoints

- Search: `GET https://mass.cultureelerfgoed.nl/api/v1/search/en/{searchterm}`
- Get a specific site: `GET https://mass.cultureelerfgoed.nl/api/v1/get/en/{id}`
- List sites: `GET https://mass.cultureelerfgoed.nl/api/v1/list/en/`

### Sample response

A trimmed example of the information returned by the API:

```json
{
  "id": 233,
  "code": "example-building",
  "name": "Example Historical Building",
  "type": "structure",
  "lat": 52.0907,
  "lon": 5.1214,
  "location": "Utrecht",
  "country": "Netherlands",
  "countrycode": "NL",
  "firstyear": 1737,
  "firstyearend": 1738,
  "body": "Description of the historical site..."
}
```

The API's detailed site endpoint also provides fields such as `firstdate`, `firstyear`, `country`, `location`, and an HTML description.

### Data used by our application

We will primarily use the following fields:

| API Field | Application Use            |
| --------- | -------------------------- |
| id        | Unique building identifier |
| name      | Building name              |
| location  | City/location              |
| country   | Country                    |
| lat / lon | Map/location information   |
| firstyear | Construction period        |
| type      | Heritage/building type     |
| body      | Building description       |

## Comparators

https://artsandculture.google.com/explore
How ours differs:

- We will have features that this site doesn’t such as being able to favourite buildings
- Ours is more so for discovering and comparing buildings rather than exploring more broad content
- we are specifically focused on historical significant buildings

https://whc.unesco.org/

- this site is more focused on World Heritage sites that are officially recognized meaning we have a more broad range
- we have different features compared to this site

https://www.archdaily.com/?ad_name=small-logo

- Focuses on a large range of architecture projects while our project is just about historical buildings
- we have different features like filtering or favouriting

## Scaled feature plan

- Browse historical buildings. - Rafay
- Search buildings by name.- Rafay
- Filter buildings by available fields, such as country or style. - Muhammad
- Sort buildings by name or date when available. - Muhammad
- Open a detail page for each building.- Matt
- Save favourite buildings. - Matt
- Use a controlled form, such as an advanced search form. - Jerry

## Wireframes

sketches of your key pages (hand-drawn, Figma, anything legible), committed to the repo

![alt text](image.png)

![alt text](image-1.png)

![alt text](image-2.png)
