const mapData = {
  academyBrand: "Amfix Academy",
  sourceListingName: "Amfix Academy",
  courseName: "AC Technician Career Course",
  locationArea: "Kolathur, Kerala",
  googleMapsSearchUrl:
    "https://www.google.com/maps/search/?api=1&query=Amfix+Academy+Kolathur+Kerala",
  googleMapsListingUrl:
    "https://www.google.com/maps/search/?api=1&query=Amfix+Academy+Kolathur+Kerala",
  ratingText: "Career-focused practical training",
  statusText: "Google Maps location available",
};

const fillText = (id, value) => {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
};

const fillLink = (id, href) => {
  const element = document.getElementById(id);
  if (element) element.href = href;
};

fillText("listingName", mapData.sourceListingName);
fillText("courseName", mapData.courseName);
fillText("listingArea", mapData.locationArea);
fillText("listingRating", mapData.ratingText);
fillText("listingStatus", mapData.statusText);
fillText("locationText", `${mapData.sourceListingName} - ${mapData.locationArea}`);
fillText("contactName", mapData.academyBrand);
fillText("contactArea", mapData.locationArea);
fillText("year", new Date().getFullYear().toString());

fillLink("mapSearchLink", mapData.googleMapsSearchUrl);
fillLink("directionsLink", mapData.googleMapsSearchUrl);
fillLink("contactMapsLink", mapData.googleMapsListingUrl);

const mapFrame = document.getElementById("mapFrame");
if (mapFrame) {
  mapFrame.src =
    "https://www.google.com/maps?q=Amfix+Academy+Kolathur+Kerala&output=embed";
}
