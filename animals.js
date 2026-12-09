var animals = [
  {
    id: 1, name: "Bella", type: "dog", breed: "Labrador cross", age: "3 years",
    gender: "Female", image: "images/bella.jpg", alt: "Photo of a tan Labrador cross wearing a green collar",
    about: "Bella is a happy, bouncy dog who loves a long walk and a ball even more. She is good with children and needs a garden to run in."
  },
  {
    id: 2, name: "Max", type: "dog", breed: "Spaniel", age: "6 years",
    gender: "Male", image: "images/max.jpg", alt: "Photo of a golden spaniel sitting in the grass with its tongue out",
    about: "Max is calm and gentle. He is a bit shy at first but becomes very loyal. He would suit a quiet home with someone who is around most days."
  },
  {
    id: 3, name: "Luna", type: "cat", breed: "Domestic shorthair", age: "2 years",
    gender: "Female", image: "images/luna.jpg", alt: "Photo of a tabby cat sitting on a wall",
    about: "Luna is playful and curious. She loves window seats and chasing feathers. She would be happiest in a home without other cats."
  },
  {
    id: 4, name: "Oliver", type: "cat", breed: "Ginger tabby", age: "5 years",
    gender: "Male", image: "images/oliver.jpg", alt: "Photo of a ginger tabby cat sitting outdoors",
    about: "Oliver is a big softy who purrs the moment you say hello. He gets on well with other cats and is fine with older children."
  },
  {
    id: 6, name: "Biscuit", type: "rabbit", breed: "Lop-eared rabbit", age: "4 years",
    gender: "Male", image: "images/biscuit.jpg", alt: "Photo of a white and cream lop-eared rabbit sitting on a cushion",
    about: "Biscuit is a laid back rabbit who likes being stroked. He is already litter trained and would suit a family with a safe outdoor run."
  },
  {
    id: 7, name: "Coco", type: "dog", breed: "Terrier mix", age: "1 year",
    gender: "Female", image: "images/coco.jpg", alt: "Photo of a small wiry terrier mix tilting its head",
    about: "Coco is full of energy and loves learning new tricks. She is still young, so she needs an owner who has time for training."
  },
  {
    id: 8, name: "Milo", type: "cat", breed: "Domestic longhair", age: "8 years",
    gender: "Male", image: "images/milo.jpg", alt: "Photo of a fluffy ginger and white longhair cat on a window sill",
    about: "Milo is a senior cat looking for a peaceful retirement home. He loves a warm lap and a regular routine."
  }
];

var currentType = "all";
var searchText = "";
var onlyFavourites = false;

function showAnimals() {
  var favourites = getFavourites();
  var html = "";
  var shown = 0;

  for (var i = 0; i < animals.length; i++) {
    var pet = animals[i];
    var isSaved = favourites.indexOf(pet.id) !== -1;

    
    if (currentType !== "all" && pet.type !== currentType) {
      continue;
    }
    if (onlyFavourites && !isSaved) {
      continue;
    }
    var searchable = (pet.name + " " + pet.breed).toLowerCase();
    if (searchText !== "" && searchable.indexOf(searchText) === -1) {
      continue;
    }

    shown++;

    html += '<article class="card">';
    html += '  <img src="' + pet.image + '" alt="' + pet.alt + '" onerror="this.onerror=null; this.src=\'' + 'images/logo.svg' + '\'">';
    html += '  <div class="card-body">';
    html += '    <h3>' + pet.name + '</h3>';
    html += '    <p class="card-meta">' + pet.breed + '</p>';
    html += '    <p>' + pet.age + ' &bull; ' + pet.gender + '</p>';
    html += '    <div class="card-actions">';
    html += '      <button class="btn btn-outline details-btn" data-id="' + pet.id + '">Meet ' + pet.name + '</button>';
    html += '      <button class="fav-btn' + (isSaved ? ' saved' : '') + '" data-id="' + pet.id + '" ';
    html += '        aria-label="Save ' + pet.name + ' to favourites" aria-pressed="' + isSaved + '">';
    html += (isSaved ? '&hearts;' : '&#9825;') + '</button>';
    html += '    </div>';
    html += '  </div>';
    html += '</article>';
  }

  if (shown === 0) {
    html = '<p class="empty-msg">No animals match your search. Try a different filter.</p>';
  }

  $("#animal-grid").html(html);
  $("#result-count").text("Showing " + shown + " of " + animals.length + " animals");
}

function findAnimal(id) {
  for (var i = 0; i < animals.length; i++) {
    if (animals[i].id === id) {
      return animals[i];
    }
  }
  return null;
}

function openModal(id) {
  var pet = findAnimal(id);
  if (pet === null) {
    return;
  }

  $("#modal-img").attr("src", pet.image).attr("alt", pet.alt);
  $("#modal-name").text(pet.name);
  $("#modal-meta").text(pet.breed + " | " + pet.age + " | " + pet.gender);
  $("#modal-about").text(pet.about);

  $("#modal").css("display", "flex").hide().fadeIn(200);
  $("#modal-close").focus();
}

function closeModal() {
  $("#modal").fadeOut(150);
}

$(document).ready(function () {
  showAnimals();

  
  $("#modal-img").on("error", function () {
    this.onerror = null; this.src = "images/logo.svg";
  });

  
  $(".filter-btn").on("click", function () {
    $(".filter-btn").removeClass("active");
    $(this).addClass("active");
    currentType = $(this).data("type");
    showAnimals();
  });

  
  $("#search").on("input", function () {
    searchText = $.trim($(this).val()).toLowerCase();
    showAnimals();
  });

  
  $("#fav-filter").on("click", function () {
    onlyFavourites = !onlyFavourites;
    $(this).toggleClass("active", onlyFavourites);
    $(this).attr("aria-pressed", onlyFavourites);
    showAnimals();
  });

  
  $("#animal-grid").on("click", ".fav-btn", function () {
    var id = parseInt($(this).data("id"), 10);
    var favourites = getFavourites();
    var position = favourites.indexOf(id);

    if (position === -1) {
      favourites.push(id);
    } else {
      favourites.splice(position, 1);
    }

    saveFavourites(favourites);
    updateFavCount();
    showAnimals();
  });

  $("#animal-grid").on("click", ".details-btn", function () {
    openModal(parseInt($(this).data("id"), 10));
  });

  
  $("#modal-close").on("click", closeModal);

  $("#modal").on("click", function (event) {
    if (event.target === this) {
      closeModal();
    }
  });

  $(document).on("keydown", function (event) {
    if (event.key === "Escape") {
      closeModal();
    }
  });
});
