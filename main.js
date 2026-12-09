function getFavourites() {
  var saved = localStorage.getItem("favourites");
  if (saved === null) {
    return [];
  }
  try {
    return JSON.parse(saved);
  } catch (error) {
    return [];
  }
}

function saveFavourites(list) {
  localStorage.setItem("favourites", JSON.stringify(list));
}

function updateFavCount() {
  $(".fav-count").text(getFavourites().length);
}

function setThemeButtonText() {
  if ($("body").hasClass("dark")) {
    $("#theme-btn").text("Light mode");
  } else {
    $("#theme-btn").text("Dark mode");
  }
}



var countersStarted = false;

function startCounters() {
  if (countersStarted || $(".counter").length === 0) {
    return;
  }

 
  var statsTop = $(".stats").offset().top;
  var screenBottom = $(window).scrollTop() + $(window).height();
  if (statsTop > screenBottom) {
    return;
  }

  countersStarted = true;

  $(".counter").each(function () {
    var box = $(this);
    var target = parseInt(box.data("target"), 10);

    $({ number: 0 }).animate({ number: target }, {
      duration: 1800,
      step: function (now) {
        box.text(Math.floor(now));
      },
      complete: function () {
        box.text(target);
      }
    });
  });
}



$(document).ready(function () {
  
  $(".menu-toggle").on("click", function () {
    var isOpen = $("#main-nav").toggleClass("open").hasClass("open");
    $(this).attr("aria-expanded", isOpen);
  });

  
  if (localStorage.getItem("theme") === "dark") {
    $("body").addClass("dark");
  }
  setThemeButtonText();

  $("#theme-btn").on("click", function () {
    $("body").toggleClass("dark");

    if ($("body").hasClass("dark")) {
      localStorage.setItem("theme", "dark");
    } else {
      localStorage.setItem("theme", "light");
    }
    setThemeButtonText();
  });

 
  $("#year").text(new Date().getFullYear());

  updateFavCount();

  startCounters();
  $(window).on("scroll", startCounters);

    
  $(".faq-question").on("click", function () {
    var answer = $(this).next(".faq-answer");
    answer.slideToggle(250);

    var expanded = $(this).attr("aria-expanded") === "true";
    $(this).attr("aria-expanded", !expanded);
  });
});
