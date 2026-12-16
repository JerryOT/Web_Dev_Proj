# Team JMMR - Historical Buildings Explorer <br> (CSCI 3230U - Group Project)

## Team Members

| Name | GitHub Username | Role / Interest |
| --- | --- | --- |
| Jerry Yang | JerryOT | Backend lead |
| Matthew Macdonald | mMacDonald0405 | Frontend lead |
| Muhammad Hassan | mtalhah8 | Quality lead |
| Rafay Farooqui| Faroooquii | Project Lead |

## Tentative Topic

Historical buildings.

We plan to build a web application where users can explore
historical buildings, view information about them, and save
buildings they are interested in.

Possible information includes the building's name, location,
country, architectural style, and construction date when available.

## Candidate Data Source

We are considering Wikidata Query Service as our public data source.

Documentation:
https://www.wikidata.org/wiki/Wikidata:Data_access

Query service:
https://query.wikidata.org/

We will test the available data before finalizing the source for
Milestone 1. Missing or uncertain information will be labelled
rather than assumed.

## Planned Features

- Browse historical buildings.
- Search buildings by name.
- Filter buildings by available fields, such as country or style.
- Sort buildings by name or date when available.
- Open a detail page for each building.
- Save favourite buildings.
- Use a controlled form, such as an advanced search form.

These features are tentative and will be refined for Milestone 1.

## Firebase Authentication Setup

The app supports email/password account creation, login, and logout through
Firebase Authentication.

1. Create a Firebase project and register a web app.
2. In Firebase Console, enable **Authentication → Sign-in method → Email/Password**.
3. Copy `.env.example` to `.env.local` and fill in the web app configuration values.
4. Restart the Vite development server.

Vite environment values are public in the browser bundle. Do not put private
service-account keys in `.env.local`.

## Public url
https://webdev-hbe.netlify.app/

## M3 - Presentation slides
https://docs.google.com/presentation/d/1uxQs3_acG5DjdwAqPAsZ9-eeyfw6jbiBDe3FdTviZBY

## M4 - Presentation slides
Uploaded to github

alternative
https://docs.google.com/presentation/d/1fLSaq4wDmn6UHu0OIhVYT7MtoYXBJ1Ua/edit?usp=sharing&ouid=108351657895759728972&rtpof=true&sd=true

## M4 - Tiktok Video
Uploaded to github

alternative
https://drive.google.com/file/d/1cKAXsKwtBqTO-VfCuk-tRuMd6YZQbq2l/view?usp=sharing