const SKETCHFAB_API =
  "https://api.sketchfab.com/v3/search";

export async function getSketchfabModels(buildingName) {

  const params = new URLSearchParams({
    q: buildingName,
    type: "models"
  });

  const response = await fetch(
    `${SKETCHFAB_API}?${params}`
  );

  if (!response.ok) {
    throw new Error("model id could not be found");
  }

  const data = await response.json();

  return data.results;
}