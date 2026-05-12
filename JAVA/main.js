var meals = [
  {
    name: "Creamy Spaghetti Carbonara",
    description: "A classic Italian pasta dish with eggs, cheese, and pancetta",
    img: "IMAGES/photo-1612874742237-6526221588e3.jpg", // صورتك الأصلية
    rating: 4.8,
    reviews: 234,
    level: "Intermediate",
    cuisine: "Italian",
    prep: 15,
    cook: 20,
    servings: 4,
    extendedTimePrep: false, // Boolean عشان التنبيه
    ingredients: [
      "400g spaghetti pasta",
      "200g pancetta or guanciale, diced",
      "4 large eggs",
      "100g Pecorino Romano cheese, grated",
      "Freshly ground black pepper"
    ],
    instructions: [
      "Boil pasta in salted water until al dente",
      "Fry pancetta in a large pan until crispy",
      "Whisk eggs and cheese in a bowl",
      "Combine everything with a splash of pasta water"
    ],
    nutrition: {
      calories: 580,
      protein: 40,
      carbs: 68,
      fat: 22
    },
    chefsTips: [
      "Use fresh eggs for the best sauce",
      "Don't add cream - the eggs make it creamy!",
      "Serve immediately on warm plates"
    ]
  },
  {
    name: "Slow Cooked Roast Beef",
    description: "Tender beef roasted slowly with aromatic herbs and vegetables.",
    img: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1000",
    rating: 4.9,
    reviews: 150,
    level: "Hard",
    cuisine: "British",
    prep: 30,
    cook: 180,
    extendedTimePrep: true, // وقت طويل (هيظهر التنبيه)
    ingredients: ["1kg Beef chuck", "5 Potatoes", "3 Carrots", "Rosemary", "Beef stock"],
    instructions: ["Season beef generously", "Sear in a hot pan", "Roast for 3 hours"],
    nutrition: { calories: 750, protein: 55, carbs: 45, fat: 35 },
    chefsTips: ["Rest the meat for 20 mins", "Use a sharp knife for thin slices"]
  },
  {
    name: "Garlic Butter Chicken",
    description: "Juicy chicken breasts cooked in a rich garlic butter sauce.",
    img: "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=1000",
    rating: 4.7,
    reviews: 320,
    level: "Easy",
    cuisine: "French",
    prep: 10,
    cook: 25,
    extendedTimePrep: false,
    ingredients: ["2 chicken breasts", "50g butter", "4 cloves garlic", "Fresh parsley"],
    instructions: ["Season chicken", "Pan fry in butter", "Add minced garlic at the end"],
    nutrition: { calories: 420, protein: 35, carbs: 5, fat: 28 },
    chefsTips: ["Don't overcook the chicken", "Use fresh garlic, not powder"]
  },
  {
    name: "Vegetarian Pizza",
    description: "Homemade dough topped with fresh vegetables and mozzarella.",
    img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=1000",
    rating: 4.6,
    reviews: 410,
    level: "Intermediate",
    cuisine: "Italian",
    prep: 45,
    cook: 15,
    extendedTimePrep: true,
    ingredients: ["Pizza dough", "Tomato sauce", "Mozzarella", "Bell peppers", "Olives"],
    instructions: ["Roll dough thin", "Add sauce and toppings", "Bake at 220°C"],
    nutrition: { calories: 510, protein: 18, carbs: 65, fat: 20 },
    chefsTips: ["Preheat your baking tray", "Don't overload with watery veggies"]
  }
];

var currentIndex = 0;
var lastIndex = -1;

function nextRecipe() {
  var meal = meals[currentIndex];

  document.getElementById('meal-name').innerText = meal.name;
  document.getElementById('meal-description').innerText = meal.description;
  document.getElementById('meal-img').src = meal.img;
  document.getElementById('meal-rating').innerText = meal.rating;
  document.getElementById('meal-reviews').innerText = meal.reviews;
  document.getElementById('meal-level').innerText = meal.level;
  document.getElementById('meal-cuisine').innerText = meal.cuisine;
  document.getElementById('prep-time').innerText = meal.prep + " min";
  document.getElementById('cook-time').innerText = meal.cook + " min";
  document.getElementById('servings').innerText = meal.servings + " people";
document.getElementById('meal-calories').innerText = meal.nutrition.calories;
    document.getElementById('meal-protein').innerText = meal.nutrition.protein;
    document.getElementById('meal-carbs').innerText = meal.nutrition.carbs;
    document.getElementById('meal-fat').innerText = meal.nutrition.fat;
  var alertBox = document.getElementById('extended-time-alert');
  if (meal.extendedTimePrep === true) {
    alertBox.classList.remove('d-none');
  } else {
    alertBox.classList.add('d-none');
  }

  var ingHTML = "";
  for (var i = 0; i < meal.ingredients.length; i++) {
    ingHTML += '<li class="recipe-step-item"><span class="step-number">' + (i + 1) + '</span><p class="step-text">' + meal.ingredients[i] + '</p></li>';
  }
  document.getElementById('ingredients-list').innerHTML = ingHTML;

  var instHTML = "";
  for (var j = 0; j < meal.instructions.length; j++) {
    instHTML += '<div class="recipe-step-item"><span class="step-number">' + (j + 1) + '</span><p class="step-text">' + meal.instructions[j] + '</p></div>';
  }
  document.getElementById('instructions-container').innerHTML = instHTML;

 
var tipsHTML = "";
for (var k = 0; k < meal.chefsTips.length; k++) {
    tipsHTML += 
        '<div class="chef-tip-item">' +
            '<span class="tip-check-icon"><i class="fa-solid fa-circle-check"></i></span>' +
            '<p class="tip-text">' + meal.chefsTips[k] + '</p>' +
        '</div>';
}
document.getElementById('tips-container').innerHTML = tipsHTML;
  currentIndex = (currentIndex + 1) % meals.length;
}