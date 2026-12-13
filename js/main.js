"use strict";

// Replay the stars on hover
var stars = document.querySelector(".hero-stars");

if (stars) {
  var overStars = false;

  stars.addEventListener("mouseover", function () {
    if (!overStars) {
      overStars = true;
      if (stars.classList.contains("replay")) {
        stars.classList.remove("replay");
      } else {
        stars.classList.add("replay");
      }
    }
  });

  stars.addEventListener("mouseleave", function () {
    overStars = false;
  });
}

// Use each button's id for the photo filename
var hobbies = document.getElementsByClassName("hobby");
var photo = document.querySelector(".about-photo");
var caption = document.querySelector(".photo-caption");

function showHobby() {
  photo.setAttribute("src", "../img/" + this.id + ".jpg");
  photo.setAttribute("alt", this.textContent);
  caption.textContent = this.textContent;
}

function showPortrait() {
  photo.setAttribute("src", "../img/lexi.jpg");
  photo.setAttribute("alt", "Lexi Qiao");
  caption.textContent = "";
}

for (var i = 0; i < hobbies.length; i++) {
  hobbies[i].addEventListener("mouseover", showHobby);
  hobbies[i].addEventListener("mouseout", showPortrait);
  hobbies[i].addEventListener("focus", showHobby);
  hobbies[i].addEventListener("blur", showPortrait);
  hobbies[i].addEventListener("click", showHobby);
}

// show and hide content with buttons
var controls = document.querySelector(".comparison-controls");

if (controls) {
  var beforeButton = document.querySelector("#show-before");
  var afterButton = document.querySelector("#show-after");
  var beforeImage = document.querySelector("#qqtea-before");
  var afterImage = document.querySelector("#qqtea-after");

  function showVersion(button, image) {
    button.classList.add("selected");
    button.setAttribute("aria-expanded", "true");
    image.classList.remove("hidden");
  }

  function hideVersion(button, image) {
    button.classList.remove("selected");
    button.setAttribute("aria-expanded", "false");
    image.classList.add("hidden");
  }

  function showBefore() {
    showVersion(beforeButton, beforeImage);
    hideVersion(afterButton, afterImage);
  }

  function showAfter() {
    showVersion(afterButton, afterImage);
    hideVersion(beforeButton, beforeImage);
  }

  showBefore();
  controls.classList.remove("hidden");
  beforeButton.addEventListener("click", showBefore);
  afterButton.addEventListener("click", showAfter);
}
