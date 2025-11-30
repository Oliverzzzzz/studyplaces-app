// js/main.js

// FAVORITES
function toggleFavorite(id) {
  let fav = JSON.parse(localStorage.getItem("favorites")) || [];

  if (fav.includes(id)) {
    fav = fav.filter(item => item !== id);
    alert("Removed from favorites!");
  } else {
    fav.push(id);
    alert("Added to favorites!");
  }

  localStorage.setItem("favorites", JSON.stringify(fav));
}

// QUIET HOURS
function toggleQuietHours(placeName) {
  let subs = JSON.parse(localStorage.getItem("quietHours")) || [];

  if (subs.includes(placeName)) {
    subs = subs.filter(item => item !== placeName);
    alert(`Unsubscribed from Quiet Hours for ${placeName}`);
  } else {
    subs.push(placeName);
    alert(`Subscribed to Quiet Hours for ${placeName}`);
  }

  localStorage.setItem("quietHours", JSON.stringify(subs));
}
