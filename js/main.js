const recipes = [
  {
    id: 1,
    name: "Greek Moussaka",
    description:
      "Traditional layered eggplant casserole with lamb and creamy béchamel.",
    image: "images8/photo-1601050690597-df0568f70950.jfif",
    rating: 4.8,
    reviews: 234,
    prepTime: 30,
    cookTime: 60,
    servings: 4,
    difficulty: "Intermediate",
    category: "Mediterranean",
    ingredients: [
      "3 large eggplants, sliced",
      "500g ground lamb",
      "400g canned tomatoes",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "500ml béchamel sauce",
      "100g parmesan cheese",
      "Cinnamon and oregano",
      "Olive oil",
    ],
    instructions: [
      "Slice eggplants, salt them, and let sit for 30 minutes. Rinse and pat dry.",
      "Brush eggplant slices with olive oil, grill or bake until softened.",
      "Cook ground lamb with onion and garlic. Add tomatoes, cinnamon, oregano. Simmer 20 minutes.",
      "Preheat oven to 180°C (350°F).",
      "Layer in baking dish: eggplant, meat sauce, eggplant, meat sauce. Top with béchamel and parmesan.",
      "Bake for 45 minutes until golden. Let rest 15 minutes before serving.",
    ],
    nutrition: {
      calories: "580 kcal",
      protein: "36g",
      carbs: "32g",
      fat: "32g",
      fiber: "8g",
      sodium: "820mg",
    },
    tips: [
      "Salt eggplant to remove bitterness.",
      "Don't skip the resting time - it helps set the layers.",
      "Use ground beef if lamb is unavailable.",
      "Make ahead and reheat for easier serving.",
    ],
  },

  {
    id: 2,
    name: "Teriyaki Chicken Bowl",
    description:
      "Sweet and savory teriyaki chicken served over rice with fresh vegetables.",
    image: "images8/photo-1546069901-eacef0df6022.jfif",
    rating: 4.7,
    reviews: 367,
    prepTime: 15,
    cookTime: 20,
    servings: 2,
    difficulty: "Easy",
    category: "Asian",
    ingredients: [
      "400g chicken thighs, sliced",
      "1/2 cup teriyaki sauce",
      "2 cups cooked rice",
      "1 broccoli head, florets",
      "1 carrot, julienned",
      "1 tablespoon sesame oil",
      "Sesame seeds",
      "Green onions, sliced",
    ],
    instructions: [
      "Heat sesame oil in a pan over medium heat.",
      "Add chicken and cook until browned on all sides.",
      "Pour in teriyaki sauce and simmer for 5 minutes until thickened.",
      "Steam broccoli and carrots until tender-crisp.",
      "Divide rice between serving bowls.",
      "Top with teriyaki chicken and vegetables.",
      "Garnish with sesame seeds and green onions before serving.",
    ],
    nutrition: {
      calories: "540 kcal",
      protein: "42g",
      carbs: "58g",
      fat: "14g",
      fiber: "4g",
      sodium: "1240mg",
    },
    tips: [
      "Use chicken thighs for juicier meat.",
      "Make homemade teriyaki sauce for better flavor control.",
      "Add edamame for extra protein.",
      "Meal prep by cooking rice and chicken ahead.",
    ],
  },
  {
    id: 3,
    name: "Classic Beef Burger",
    description: "Juicy homemade burger with all the fixings.",
    image: "images8/photo-1568901346375-23c9450c58cd.jfif",
    rating: 4.6,
    reviews: 421,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    difficulty: "Easy",
    category: "American",
    ingredients: [
      "500g ground beef (80/20)",
      "4 burger buns",
      "4 slices cheddar cheese",
      "Lettuce leaves",
      "Tomato slices",
      "Red onion, sliced",
      "Pickles",
      "Burger sauce or condiments",
    ],
    instructions: [
      "Divide ground beef into 4 equal portions and form into patties, making a small indent in the center.",
      "Season patties generously with salt and pepper on both sides.",
      "Heat a grill or skillet over high heat and cook patties for 4-5 minutes per side for medium doneness.",
      "Add cheese slices during the last minute of cooking and cover to allow the cheese to melt.",
      "Toast burger buns lightly on the grill or in a pan until golden.",
      "Assemble burgers with lettuce, tomato, onion, pickles, and your favorite sauce.",
    ],
    nutrition: {
      calories: "650 kcal",
      protein: "38g",
      carbs: "42g",
      fat: "35g",
      fiber: "2g",
      sodium: "920mg",
    },
    tips: [
      "Don't press down on burgers while cooking — it keeps them juicy.",
      "Make a small indent in the center to prevent the burger from puffing up.",
      "Let patties rest for 2-3 minutes before serving.",
      "Toast buns for better texture and flavor.",
    ],
  },
  {
    id: 4,
    name: "French Onion Soup",
    description:
      "Rich beef broth with caramelized onions, toasted baguette, and melted cheese.",
    image: "images8/photo-1547592166-23ac45744acd.jfif",
    rating: 4.7,
    reviews: 267,
    prepTime: 15,
    cookTime: 60,
    servings: 4,
    difficulty: "Intermediate",
    category: "Mediterranean",
    ingredients: [
      "4 large onions, thinly sliced",
      "4 tablespoons butter",
      "1 liter beef broth",
      "1/2 cup white wine",
      "2 bay leaves",
      "Fresh thyme",
      "Baguette slices",
      "200g Gruyère cheese, grated",
    ],
    instructions: [
      "Melt butter in a large pot over medium heat.",
      "Add onions and cook slowly for about 40 minutes, stirring occasionally until caramelized.",
      "Add white wine and deglaze the pot, scraping up brown bits.",
      "Pour in beef broth, add bay leaves and thyme, then simmer for 20 minutes.",
      "Toast baguette slices until golden.",
      "Ladle soup into oven-safe bowls, top with bread and cheese.",
      "Broil for 3-5 minutes until cheese is melted and bubbly. Serve hot.",
    ],
    nutrition: {
      calories: "380 kcal",
      protein: "18g",
      carbs: "36g",
      fat: "18g",
      fiber: "4g",
      sodium: "980mg",
    },
    tips: [
      "Patience is key - don't rush the onion caramelization.",
      "Use good quality beef broth for best flavor.",
      "Gruyère can be substituted with Swiss cheese.",
      "Watch carefully when broiling to avoid burning.",
    ],
  },

  {
    id: 5,
    name: "Chicken Stir-Fry",
    description: "Quick and healthy stir-fry with colorful vegetables",
    image: "images8/photo-1603133872878-684f208fb84b.jfif",
    rating: 4.5,
    reviews: 324,
    prepTime: 15,
    cookTime: 15,
    servings: 4,
    difficulty: "Easy",
    category: "Asian",
    ingredients: [
      "500g chicken breast, sliced",
      "2 bell peppers, sliced",
      "1 broccoli head, florets",
      "2 carrots, julienned",
      "3 tablespoons soy sauce",
      "2 tablespoons oyster sauce",
      "1 tablespoon sesame oil",
      "2 cloves garlic, minced",
      "Fresh ginger, grated",
      "Cooking oil",
    ],
    instructions: [
      "Mix soy sauce, oyster sauce, and sesame oil to prepare the sauce.",
      "Heat a wok over high heat with oil and cook chicken until golden, then remove and set aside.",
      "Add more oil if needed and stir-fry garlic and ginger for about 30 seconds.",
      "Add vegetables starting with carrots and broccoli and cook for 3–4 minutes.",
      "Return chicken to the wok, add bell peppers and sauce, and toss for 2 minutes.",
      "Serve immediately over steamed rice or noodles.",
    ],
    nutrition: {
      calories: "320 kcal",
      protein: "34g",
      carbs: "18g",
      fat: "12g",
      fiber: "5g",
      sodium: "840mg",
    },
    tips: [
      "Cut all ingredients before starting to cook.",
      "Keep the heat high for an authentic stir-fry texture.",
      "Don't overcrowd the wok or the vegetables will steam.",
      "Add cashews or peanuts for extra crunch.",
    ],
  },
  {
    id: 6,
    name: "Beef Tacos",
    description: "Flavorful Mexican tacos with seasoned ground beef",
    image: "images8/photo-1565299585323-38d6b0865b47.jfif",
    rating: 4.6,
    reviews: 278,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    difficulty: "Easy",
    category: "American",
    ingredients: [
      "500g ground beef",
      "8 taco shells",
      "1 onion, diced",
      "2 tablespoons taco seasoning",
      "Shredded lettuce",
      "Diced tomatoes",
      "Shredded cheddar cheese",
      "Sour cream",
      "Salsa",
    ],
    instructions: [
      "Heat a large skillet over medium-high heat. Cook ground beef until browned.",
      "Add diced onion and cook until softened, about 5 minutes.",
      "Stir in taco seasoning and 1/2 cup water. Simmer for 10 minutes.",
      "Warm taco shells according to package directions.",
      "Fill each shell with seasoned beef.",
      "Top with lettuce, tomatoes, cheese, sour cream, and salsa. Serve immediately.",
    ],
    nutrition: {
      calories: "420 kcal",
      protein: "26g",
      carbs: "32g",
      fat: "20g",
      fiber: "4g",
      sodium: "780mg",
    },
    tips: [
      "Drain excess fat from beef for healthier tacos.",
      "Warm shells in oven for better texture.",
      "Prepare all toppings before cooking beef.",
      "Use ground turkey for a lighter option.",
    ],
  },
  {
    id: 7,
    name: "Vegetable Curry",
    description: "Hearty vegetarian curry with coconut milk.",
    image: "images8/photo-1585032226651-759b368d7246.jfif",
    rating: 4.6,
    reviews: 289,
    prepTime: 20,
    cookTime: 30,
    servings: 4,
    difficulty: "Easy",
    category: "Asian",
    ingredients: [
      "2 potatoes, cubed",
      "1 cauliflower, cut into florets",
      "2 carrots, sliced",
      "1 can chickpeas",
      "400ml coconut milk",
      "3 tablespoons curry powder",
      "1 onion, diced",
      "3 cloves garlic, minced",
      "Fresh spinach",
    ],
    instructions: [
      "Heat oil in a large pot. Sauté onion until soft, add garlic and curry powder, cook for 1 minute.",
      "Add potatoes and carrots, cook for 5 minutes.",
      "Pour in coconut milk and 1 cup water. Bring to a simmer.",
      "Add cauliflower and chickpeas. Cook for 20 minutes until vegetables are tender.",
      "Stir in fresh spinach and cook until wilted.",
      "Serve hot over basmati rice or with naan bread.",
    ],
    nutrition: {
      calories: "380 kcal",
      protein: "14g",
      carbs: "48g",
      fat: "16g",
      fiber: "12g",
      sodium: "480mg",
    },
    tips: [
      "Add vegetables in order of cooking time needed.",
      "Adjust curry powder amount to taste.",
      "Use full-fat coconut milk for a creamier curry.",
      "Add protein like tofu or paneer if desired.",
    ],
  },
  {
    id: 8,
    name: "Creamy Spaghetti Carbonara",
    description:
      "A classic Italian pasta dish with eggs, cheese, and pancetta.",
    image: "images8/photo-1612874742237-6526221588e3.jfif",
    rating: 4.8,
    reviews: 234,
    prepTime: 15,
    cookTime: 20,
    servings: 4,
    difficulty: "Easy",
    category: "Italian",
    ingredients: [
      "400g spaghetti pasta",
      "200g pancetta or guanciale, diced",
      "4 large eggs",
      "100g Pecorino Romano cheese, grated",
      "50g Parmesan cheese, grated",
      "Freshly ground black pepper",
      "Salt for pasta water",
    ],
   instructions: [
  "Bring a large pot of salted water to a boil and cook spaghetti until al dente according to package directions.",
  "While pasta cooks, heat a large skillet over medium heat and cook pancetta until crispy, about 5-7 minutes.",
  "In a bowl, whisk together eggs, grated Pecorino Romano, Parmesan cheese, and plenty of freshly ground black pepper.",
  "Reserve 1 cup of pasta cooking water, then drain pasta and immediately add it to the skillet with pancetta.",
  "Remove skillet from heat and quickly pour in egg mixture while tossing pasta vigorously. Add reserved pasta water as needed to create a creamy sauce.",
  "Serve immediately with extra cheese and black pepper on top."
],

    nutrition: {
      calories: "520 kcal",
      protein: "28g",
      carbs: "62g",
      fat: "18g",
      fiber: "3g",
      sodium: "680mg",
    },
    tips: [
      "Use room temperature eggs for a smoother sauce consistency.",
      "Work quickly when mixing eggs with hot pasta to avoid scrambling.",
      "Reserve extra pasta water - it's the secret to perfect creaminess.",
      "Freshly grated cheese makes all the difference in flavor.",
      "Never add cream - authentic carbonara is made with eggs only.",
    ],
  },
];


const elements = {
  image: document.getElementById("recipe-image"),
  name: document.getElementById("recipe-name"),
  desc: document.getElementById("recipe-description"),
  ratingAvg: document.getElementById("rating-average"),
  ratingQty: document.getElementById("rating-quantity"),
  prepTime: document.getElementById("prep-time-display"),
  cookTime: document.getElementById("cook-time-display"),
  servings: document.getElementById("servings-display"),
  difficulty: document.getElementById("difficulty-badge"),
  category: document.getElementById("category-badge"),
  warning: document.getElementById("time-warning"),
  ingredientsList: document.getElementById("ingredients-list"),
  instructionsList: document.getElementById("instructions-list"),
  nutritionGrid: document.getElementById("nutrition-grid"),
  tipsList: document.getElementById("tips-list"),
  btn: document.getElementById("try-another-btn"),
  tabButtons: document.querySelectorAll(".tab-btn"),
  tabContents: document.querySelectorAll(".content-pane"),
};

function getRandomRecipe() {
  const randomIndex = Math.floor(Math.random() * recipes.length);
  return recipes[randomIndex];
}

function renderIngredients(ingredients) {
  elements.ingredientsList.innerHTML = ingredients
    .map(
      (ing, index) => `
        <li class="d-flex align-items-start">
            <div class="ingredient-bullet me-3 mt-1">${index + 1}</div>
            <span class="text-dark">${ing}</span>
        </li>
    `
    )
    .join("");
}

function renderInstructions(instructions) {
  elements.instructionsList.innerHTML = instructions
    .map(
      (inst, index) => `
        <div class="d-flex align-items-start">
            <div class="step-number me-3">${index + 1}</div>
            <div class="pt-2">
                <p class="text-secondary mb-0">${inst}</p>
            </div>
        </div>
    `
    )
    .join("");
}

function renderNutrition(nutrition) {
  const icons = {
    calories: "fire",
    protein: "dumbbell",
    carbs: "wheat-awn",
    fat: "droplet",
    fiber: "seedling",
    sodium: "cube",
  };
  const colors = {
    calories: "orange",
    protein: "primary",
    carbs: "warning",
    fat: "danger",
    fiber: "success",
    sodium: "secondary",
  };

  const html = Object.keys(nutrition)
    .map(
      (key) => `
        <div class="col-md-6">
            <div class="d-flex align-items-center justify-content-between p-3 bg-light rounded-3 border">
                <div class="d-flex align-items-center">
                    <div class="d-flex align-items-center justify-content-center rounded me-3" style="width:40px; height:40px; background-color: var(--bs-${colors[key]}-bg-subtle, #eee);">
                        <i class="fas fa-${icons[key]} text-${colors[key]}"></i>
                    </div>
                    <span class="text-capitalize text-muted fw-bold">${key}</span>
                </div>
                <span class="fw-bold text-dark fs-5">${nutrition[key]}</span>
            </div>
        </div>
    `
    )
    .join("");

  elements.nutritionGrid.innerHTML = html;
}

function renderTips(tips) {
  elements.tipsList.innerHTML = tips
    .map(
      (tip) => `
        <div class="d-flex align-items-start p-3 bg-warning-subtle rounded-3 border-start border-4 border-warning">
            <i class="fas fa-circle-check text-warning fs-5 me-3 mt-1"></i>
            <p class="text-dark mb-0">${tip}</p>
        </div>
    `
    )
    .join("");
}

function displayRecipe(recipe) {
  elements.image.src = recipe.image;
  elements.name.textContent = recipe.name;
  elements.desc.textContent = recipe.description;
  elements.ratingAvg.textContent = recipe.rating;
  elements.ratingQty.textContent = `(${recipe.reviews} reviews)`;
  elements.prepTime.textContent = `${recipe.prepTime} min`;
  elements.cookTime.textContent = `${recipe.cookTime} min`;
  elements.servings.textContent = `${recipe.servings} people`;
  elements.difficulty.textContent = recipe.difficulty;
  elements.category.textContent = recipe.category;

  const totalTime = recipe.prepTime + recipe.cookTime;
  if (totalTime > 45) {
    elements.warning.classList.remove("d-none");
  } else {
    elements.warning.classList.add("d-none");
  }
  renderIngredients(recipe.ingredients);
  renderInstructions(recipe.instructions);
  renderNutrition(recipe.nutrition);
  renderTips(recipe.tips);
}

function setupTabs() {
  elements.tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      elements.tabButtons.forEach((b) => b.classList.remove("active"));

      btn.classList.add("active");

      elements.tabContents.forEach((content) =>
        content.classList.add("d-none")
      );

      const targetId = btn.getAttribute("data-target") + "-tab";
      document.getElementById(targetId).classList.remove("d-none");
    });
  });
}

elements.btn.addEventListener("click", () => {
  const newRecipe = getRandomRecipe();
  displayRecipe(newRecipe);

  elements.btn.innerHTML =
    '<i class="fas fa-rotate me-2"></i> Try Another Recipe';

  elements.tabButtons[0].click();
});


setupTabs();
displayRecipe(recipes[0]);
