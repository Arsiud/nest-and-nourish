// Recipes for every dish in the meal library (meals.js), keyed by the dish name.
// Written for this app: simple home-cook versions sized for a family of about 4.
//
// Each recipe: y serves, t total time, i ingredients, s steps, k tip for bringing it
// (packing, freezing, reheating). Loaded only when someone opens a recipe.

export const RECIPES = {
  // ---------- Breakfast ----------
  "Veggie egg scramble": { y: "Serves 4", t: "15 min",
    i: ["10 eggs", "1/4 cup milk", "1 tbsp butter", "1 bell pepper, diced", "2 big handfuls baby spinach", "1 cup shredded cheddar", "Salt and pepper"],
    s: ["Whisk the eggs, milk, 1/2 tsp salt and a few grinds of pepper.", "Melt the butter in a large nonstick pan over medium heat. Cook the pepper 3–4 minutes until soft, then add the spinach and stir until wilted.", "Turn the heat to low and pour in the eggs. Stir slowly with a spatula, pushing the curds from the edges, until just set but still glossy, 3–4 minutes.", "Take off the heat, fold in the cheddar and serve."],
    k: "Eggs keep cooking as they sit, so pull them a little early. Best brought warm in a covered dish with toast or tortillas on the side." },

  "Breakfast burritos": { y: "Makes 10", t: "45 min",
    i: ["1 lb breakfast pork sausage", "1 1/2 lb potatoes, diced small (or 4 cups frozen diced hash browns)", "2 tbsp oil", "12 eggs", "2 cups shredded cheddar", "10 large flour tortillas", "Salt, pepper, salsa for serving"],
    s: ["Brown the sausage in a large skillet, breaking it up, about 8 minutes. Move it to a bowl.", "Add the oil and potatoes to the same pan with a big pinch of salt. Cook, stirring now and then, until crisp and tender, 12–15 minutes.", "Whisk the eggs with salt and pepper and soft-scramble them in another pan over medium-low heat.", "Warm the tortillas so they fold without cracking. Fill each with potatoes, sausage, eggs and cheese. Fold in the sides and roll tightly.", "Let them cool completely, then wrap each in foil or parchment and bag them."],
    k: "To freeze: wrap cooled burritos in parchment then foil, up to 3 months. Reheat: unwrap the foil, wrap in a damp paper towel and microwave 2–3 minutes, turning once; or bake in foil at 375°F for 30 minutes from frozen." },

  "Overnight oats with chia and berries": { y: "Makes 4 jars", t: "10 min + overnight",
    i: ["2 cups old-fashioned oats", "2 cups milk", "1 cup plain or vanilla yogurt (optional, for creaminess)", "3 tbsp chia seeds", "3 tbsp maple syrup", "1/2 tsp vanilla", "Pinch of salt", "2 cups berries"],
    s: ["Stir the oats, milk, yogurt, chia, maple syrup, vanilla and salt together in a bowl.", "Divide into 4 jars and top each with berries.", "Cover and refrigerate at least 6 hours or overnight."],
    k: "Keeps 4 days in the fridge. Bring in jars with lids so she can grab one and eat it cold, one-handed." },

  "Lactation cookies": { y: "Makes about 30", t: "35 min",
    i: ["1 cup (2 sticks) butter, softened", "1 cup brown sugar", "1/2 cup white sugar", "2 eggs", "1 tsp vanilla", "1 1/2 cups flour", "3 tbsp brewer's yeast", "3 tbsp ground flaxseed", "1 tsp baking soda", "1/2 tsp salt", "3 cups old-fashioned oats", "1 1/2 cups chocolate chips"],
    s: ["Heat the oven to 350°F and line 2 baking sheets with parchment.", "Beat the butter and both sugars until fluffy. Beat in the eggs and vanilla.", "Stir in the flour, brewer's yeast, flaxseed, baking soda and salt, then the oats and chocolate chips.", "Scoop 2-tablespoon balls onto the sheets, 2 inches apart.", "Bake 10–12 minutes, until golden at the edges but still soft in the middle. Cool on the pan 5 minutes."],
    k: "Keeps a week in a tin, or freeze baked cookies (or scooped dough balls, bake from frozen 2 minutes longer). Brewer's yeast is bitter, so don't add more than the recipe calls for." },

  "Greek yogurt parfaits": { y: "Makes 4", t: "10 min",
    i: ["3 cups plain or vanilla Greek yogurt", "2 cups berries", "1 1/2 cups granola", "1/4 cup sliced almonds", "Honey to drizzle"],
    s: ["Spoon a layer of yogurt into 4 jars, then berries, then more yogurt and berries.", "Drizzle with honey.", "Pack the granola and almonds in a separate bag or small container so they stay crunchy."],
    k: "Keeps 3 days in the fridge. She adds the granola right before eating." },

  "Baked apple-cinnamon oatmeal": { y: "Serves 6–8", t: "50 min",
    i: ["3 cups old-fashioned oats", "1/2 cup chopped walnuts", "2 tsp cinnamon", "1 1/2 tsp baking powder", "1/2 tsp salt", "2 cups milk", "2 eggs", "1/3 cup maple syrup", "3 tbsp melted butter", "1 tsp vanilla", "2 apples, diced"],
    s: ["Heat the oven to 375°F and butter an 8x8 or 9x9 baking dish.", "Mix the oats, walnuts, cinnamon, baking powder and salt in a bowl.", "In another bowl whisk the milk, eggs, maple syrup, butter and vanilla.", "Scatter half the apples in the dish, add the oat mix, pour the milk mixture over and top with the rest of the apples.", "Bake 35–40 minutes until set and golden. Cool 10 minutes, then cut into squares."],
    k: "Keeps 5 days in the fridge; freeze squares up to 3 months. Reheat a square in the microwave 1 minute with a splash of milk." },

  "Spinach and feta egg muffins": { y: "Makes 12", t: "30 min",
    i: ["10 eggs", "1/4 cup milk", "2 cups baby spinach, chopped", "3/4 cup crumbled feta", "1/4 cup chopped sun-dried tomatoes or red pepper (optional)", "Salt and pepper", "Oil or cooking spray"],
    s: ["Heat the oven to 350°F and grease a 12-cup muffin tin well (or use silicone liners).", "Whisk the eggs, milk, 1/4 tsp salt and pepper.", "Divide the spinach, feta and tomatoes among the cups, then pour in the eggs about 3/4 full.", "Bake 20–22 minutes until puffed and set in the center. Cool 5 minutes, then run a knife around each to lift out."],
    k: "Keeps 4 days in the fridge or 2 months frozen. Microwave 30–45 seconds from the fridge, about 90 seconds from frozen." },

  "Banana-walnut muffins": { y: "Makes 12", t: "35 min",
    i: ["3 very ripe bananas", "1/3 cup melted butter", "2/3 cup brown sugar", "1 egg", "1 tsp vanilla", "1 tsp baking soda", "1/2 tsp cinnamon", "1/4 tsp salt", "1 1/2 cups flour", "3/4 cup chopped walnuts"],
    s: ["Heat the oven to 350°F and line a muffin tin.", "Mash the bananas in a bowl. Stir in the butter, sugar, egg and vanilla.", "Sprinkle in the baking soda, cinnamon and salt, then fold in the flour and walnuts until just combined.", "Fill the cups 3/4 full and bake 20–24 minutes, until a toothpick comes out clean."],
    k: "Freeze cooled muffins in a bag up to 3 months. Thaw on the counter or microwave 20–30 seconds." },

  "Sweet potato and black bean hash with eggs": { y: "Serves 4", t: "35 min",
    i: ["2 large sweet potatoes, cut in 1/2-inch cubes", "3 tbsp olive oil", "1 onion, diced", "1 bell pepper, diced", "1 can black beans, rinsed", "1 tsp cumin", "1 tsp smoked paprika", "4–8 eggs", "Salt, pepper, cilantro, salsa or hot sauce"],
    s: ["Heat the oil in a large skillet over medium-high heat. Add the sweet potatoes with 1/2 tsp salt; cover and cook 8 minutes, stirring once.", "Uncover, add the onion and pepper and cook until the potatoes are crisp-edged and tender, about 10 minutes more.", "Stir in the beans, cumin and paprika and cook 2 minutes.", "Make wells in the hash, crack in the eggs, cover and cook on low until the whites set, 4–6 minutes. Top with cilantro."],
    k: "If bringing it, pack the hash and cook the eggs fresh, or bring hard-boiled or jammy eggs on the side. The hash reheats well in a skillet." },

  "Warm oats with dates and ghee": { y: "Serves 4", t: "35 min",
    i: ["1 cup steel-cut oats", "3 cups water", "1 1/2 cups milk", "8 dates, pitted and chopped", "2 tbsp ghee", "1/2 tsp ground cardamom", "1/2 tsp cinnamon", "Pinch of salt", "Maple syrup or honey to taste"],
    s: ["Melt 1 tbsp ghee in a saucepan and toast the oats 2 minutes, stirring, until nutty.", "Add the water, milk, dates, cardamom, cinnamon and salt. Bring to a boil, then simmer on low, stirring now and then, 25–30 minutes until thick and creamy.", "Stir in the rest of the ghee and sweeten to taste."],
    k: "Keeps 5 days in the fridge and thickens as it sits. Reheat with a splash of milk or water. Warm, soft and gentle, which is the point." },

  "Chicken and ginger congee": { y: "Serves 4–6", t: "1 hr 15 min",
    i: ["1 cup jasmine rice, rinsed", "8 cups chicken broth (or water plus 2 tsp salt)", "1 lb boneless chicken thighs", "3-inch piece fresh ginger, half sliced, half cut in thin matchsticks", "3 scallions, sliced", "Sesame oil and white pepper to finish; a drizzle of soy sauce (optional, adds soy and wheat)"],
    s: ["Put the rice, broth, sliced ginger and whole chicken thighs in a big pot. Bring to a boil, then lower to a gentle simmer, partly covered.", "After 25 minutes, lift out the chicken, shred it and set aside.", "Keep simmering the rice, stirring every 10 minutes, until it breaks down into a silky porridge, 45–60 minutes total. Add water if it gets too thick.", "Stir the chicken back in and season with salt and white pepper. Serve topped with ginger matchsticks, scallions, a drizzle of soy sauce and sesame oil."],
    k: "Pack the toppings separately. Congee thickens in the fridge; reheat with a splash of broth or water. Freezes well for 2 months." },

  "Sausage, egg and hash brown casserole": { y: "Serves 8", t: "1 hr 10 min",
    i: ["1 lb breakfast pork sausage", "1 bag (30 oz) frozen shredded hash browns, thawed", "2 cups shredded cheddar", "10 eggs", "2 cups milk", "1 tsp dry mustard or dijon", "Salt and pepper"],
    s: ["Heat the oven to 350°F and grease a 9x13 dish.", "Brown the sausage, breaking it up, and drain.", "Spread the hash browns in the dish, then the sausage and 1 1/2 cups cheese.", "Whisk the eggs, milk, mustard, 1 tsp salt and 1/2 tsp pepper and pour over. Top with the rest of the cheese.", "Bake 50–55 minutes until the center is set and the top is golden. Rest 10 minutes before cutting."],
    k: "Can be assembled the night before and baked in the morning (add 10 minutes). Freeze baked squares up to 2 months; microwave 2 minutes or bake covered at 350°F." },

  "Avocado toast with eggs": { y: "Serves 2", t: "15 min",
    i: ["4 slices whole-grain bread", "2 ripe avocados", "1 lemon", "4 eggs", "Flaky salt, pepper, red pepper flakes or everything seasoning"],
    s: ["Lower the eggs into boiling water and cook 7 minutes, then move to ice water and peel.", "Toast the bread.", "Mash the avocados with a squeeze of lemon and a pinch of salt.", "Spread on the toast, top with halved eggs and sprinkle with salt, pepper and flakes."],
    k: "This is best made at her house. To bring it, pack the peeled eggs, whole avocados, a lemon and the bread so she can put it together in 2 minutes." },

  "Cottage cheese protein pancakes": { y: "Makes about 14", t: "25 min",
    i: ["1 cup cottage cheese", "4 eggs", "1 cup old-fashioned oats", "1/2 cup flour", "2 tsp baking powder", "1 tbsp maple syrup", "1 tsp vanilla", "Pinch of salt", "Butter for the pan"],
    s: ["Blend everything except the butter until smooth. Let it sit 5 minutes to thicken.", "Heat a nonstick pan or griddle over medium-low and add a little butter.", "Pour 1/4-cup scoops and cook until bubbles form and the edges look dry, about 2 minutes. Flip and cook 1–2 minutes more."],
    k: "Freeze cooled pancakes in a bag with parchment between them. Reheat in the toaster straight from frozen." },

  "Whole-wheat freezer waffles": { y: "Makes about 10", t: "30 min",
    i: ["2 cups whole-wheat flour (or half white)", "1 tbsp baking powder", "2 tbsp sugar", "1/2 tsp salt", "2 eggs", "1 3/4 cups milk", "1/2 cup melted butter", "1 tsp vanilla"],
    s: ["Heat the waffle iron.", "Whisk the flour, baking powder, sugar and salt. In another bowl whisk the eggs, milk, butter and vanilla.", "Stir the wet into the dry until just combined (a few lumps are fine).", "Cook in the greased waffle iron until golden and crisp.", "Cool on a rack in a single layer so they stay crisp."],
    k: "Freeze flat on a tray, then bag. She pops them in the toaster from frozen, like store-bought." },

  "Smoothie packs": { y: "Makes 6 packs", t: "15 min",
    i: ["6 big handfuls baby spinach", "4 bananas, sliced", "1 1/2 cups old-fashioned oats", "6 tbsp peanut butter (or freeze in small cups)", "3 cups frozen berries or mango (optional)", "Milk for blending (she adds this)"],
    s: ["Line up 6 freezer bags. Into each put a handful of spinach, sliced banana from 2/3 of a banana, 1/4 cup oats, 1/2 cup frozen fruit and 1 tbsp peanut butter.", "Press out the air, seal and lay flat in the freezer.", "Write on the bag: Empty into blender, add 1 to 1 1/2 cups milk, blend until smooth."],
    k: "Keeps 3 months frozen. Make sure she has a blender before you bring these." },

  "Tofu veggie scramble": { y: "Serves 3–4", t: "20 min",
    i: ["1 block (14 oz) firm tofu, drained", "2 tbsp olive oil", "1 small onion, diced", "1 bell pepper, diced", "2 handfuls spinach", "1/2 tsp turmeric", "1/2 tsp garlic powder", "1/2 tsp cumin", "2 tbsp nutritional yeast (optional)", "Salt and pepper"],
    s: ["Pat the tofu dry and crumble it into bite-size pieces with your hands.", "Heat the oil in a skillet over medium heat. Cook the onion and pepper 5 minutes until soft.", "Add the tofu, turmeric, garlic powder, cumin, 1/2 tsp salt and pepper. Cook 5–7 minutes, stirring, until heated through and a little golden.", "Stir in the spinach and nutritional yeast until the spinach wilts."],
    k: "Keeps 4 days in the fridge. Great tucked into tortillas with salsa. Reheats in a skillet or microwave." },

  "Quiche Lorraine": { y: "Serves 6–8", t: "1 hr 15 min",
    i: ["1 refrigerated or frozen deep-dish pie crust", "8 slices bacon, chopped", "1 small onion, diced", "1 1/2 cups shredded gruyère", "4 eggs", "1 1/2 cups heavy cream (or half-and-half)", "1/2 tsp salt", "1/4 tsp pepper", "Pinch of nutmeg"],
    s: ["Heat the oven to 375°F. Prick the crust and bake it 12 minutes; let it cool slightly.", "Cook the bacon until crisp, remove, then cook the onion in a spoonful of the fat until soft.", "Scatter the bacon, onion and cheese in the crust.", "Whisk the eggs, cream, salt, pepper and nutmeg and pour over.", "Bake 35–40 minutes until the center barely jiggles. Cool 15 minutes before slicing."],
    k: "Good warm or at room temperature. Freeze whole or in slices up to 2 months; reheat at 325°F for 15–20 minutes." },

  "Garden vegetable frittata": { y: "Serves 6", t: "35 min",
    i: ["10 eggs", "1/3 cup milk", "1/2 cup grated parmesan", "2 tbsp olive oil", "1 zucchini, diced", "1 cup cherry tomatoes, halved", "1/2 onion, diced", "2 tbsp chopped basil or parsley", "Salt and pepper"],
    s: ["Heat the oven to 375°F.", "Whisk the eggs, milk, parmesan, 1/2 tsp salt and pepper.", "Heat the oil in a 10-inch oven-safe skillet. Cook the onion and zucchini 5–6 minutes until tender. Add the tomatoes and herbs.", "Pour in the eggs and cook without stirring 2–3 minutes until the edges set.", "Move to the oven and bake 12–15 minutes until the center is set."],
    k: "Slice into wedges. Keeps 4 days in the fridge; good cold, warm or in a sandwich." },

  "Coconut chia pudding with mango": { y: "Makes 4 jars", t: "10 min + 4 hr",
    i: ["1 can (13.5 oz) coconut milk", "1 cup water or light coconut milk", "1/2 cup chia seeds", "3 tbsp maple syrup", "1/2 tsp vanilla", "Pinch of salt", "2 mangoes, diced (or 2 cups frozen mango, thawed)"],
    s: ["Whisk the coconut milk, beverage, chia, maple syrup, vanilla and salt.", "Let sit 10 minutes, then whisk again to break up clumps.", "Divide into jars, top with mango, cover and chill at least 4 hours."],
    k: "Keeps 4 days in the fridge. Dairy-free and nut-free." },

  "Bagels with lox and cream cheese": { y: "Serves 4", t: "10 min",
    i: ["4 bagels", "8 oz cream cheese", "8 oz smoked salmon (lox)", "2 tbsp capers", "1/2 red onion, very thinly sliced", "1 tomato, sliced", "1 cucumber, sliced", "Lemon wedges, fresh dill"],
    s: ["Slice the bagels.", "Arrange the salmon, onion, tomato, cucumber, capers and lemon on a platter or in containers.", "She toasts the bagels, spreads the cream cheese and builds her own."],
    k: "Pack everything cold. Choose cold-smoked salmon from a sealed package and keep it in the fridge; use within 2 days of opening." },

  "French toast bake": { y: "Serves 8", t: "1 hr + overnight",
    i: ["1 loaf brioche or challah (about 1 lb), cut in 1-inch cubes", "8 eggs", "2 1/2 cups milk", "1/2 cup brown sugar", "1/4 cup maple syrup, plus more to serve", "2 tsp cinnamon", "2 tsp vanilla", "1/4 tsp salt", "Topping: 1/3 cup flour, 1/3 cup brown sugar, 4 tbsp cold butter"],
    s: ["Butter a 9x13 dish and add the bread cubes.", "Whisk the eggs, milk, brown sugar, maple syrup, cinnamon, vanilla and salt. Pour over the bread and press down so it soaks. Cover and refrigerate overnight.", "In the morning heat the oven to 350°F. Rub the topping ingredients together into crumbs and sprinkle over.", "Bake 45–50 minutes until puffed and golden and the center is set. Serve with maple syrup."],
    k: "Bring it unbaked with baking directions, or baked and warm. Freeze baked squares; reheat in the microwave 1 minute." },

  "Peanut butter banana toast": { y: "Serves 2", t: "5 min",
    i: ["4 slices whole-grain bread", "4 tbsp peanut butter", "2 bananas, sliced", "Honey, cinnamon, a sprinkle of chia or hemp seeds (optional)"],
    s: ["Toast the bread.", "Spread with peanut butter, top with banana, drizzle with honey and sprinkle with cinnamon or seeds."],
    k: "Best made fresh. Bring a good loaf, a jar of peanut butter, a bunch of bananas and honey so she can make it in 2 minutes any time." },

  "Shakshuka with crusty bread": { y: "Serves 4", t: "35 min",
    i: ["2 tbsp olive oil", "1 onion, diced", "1 red bell pepper, diced", "3 cloves garlic, minced", "1 tsp cumin", "1 tsp paprika", "Pinch of chili flakes (optional)", "1 can (28 oz) crushed tomatoes", "6–8 eggs", "Salt, pepper, parsley or cilantro", "1 loaf crusty bread"],
    s: ["Heat the oil in a large skillet. Cook the onion and pepper 8 minutes until soft. Add the garlic and spices for 1 minute.", "Add the tomatoes and 1/2 tsp salt. Simmer 10 minutes until slightly thick.", "Make wells and crack in the eggs. Cover and cook on low 6–8 minutes until the whites set but the yolks are soft.", "Top with herbs and serve with bread for dipping."],
    k: "To bring it: pack the sauce (it keeps 4 days and freezes well) with a dozen eggs and the bread, and write: warm the sauce in a skillet, crack in eggs, cover 7 minutes." },

  "Breakfast sandwiches": { y: "Makes 8", t: "35 min",
    i: ["8 English muffins", "8 turkey sausage patties", "8 eggs", "1/4 cup milk", "8 slices cheddar", "Salt and pepper"],
    s: ["Heat the oven to 350°F and grease a 9x13 pan.", "Whisk the eggs, milk, salt and pepper, pour into the pan and bake 15–18 minutes until set. Cut into 8 squares.", "Cook the sausage patties according to the package.", "Split the muffins and layer egg, sausage and cheese.", "Cool, then wrap each in parchment or foil."],
    k: "Freeze up to 2 months. Reheat: unwrap, wrap in a paper towel and microwave 60–90 seconds, flipping halfway." },

  "Lactation energy bites": { y: "Makes about 24", t: "15 min + 30 min chill",
    i: ["1 1/2 cups old-fashioned oats", "1/2 cup peanut butter", "1/3 cup honey", "1/3 cup ground flaxseed", "2 tbsp brewer's yeast (optional)", "1/2 cup mini chocolate chips", "1 tsp vanilla", "Pinch of salt"],
    s: ["Stir everything together in a bowl until evenly mixed. If it's too dry add a spoon more peanut butter; too wet, a few more oats.", "Chill 30 minutes, then roll into 1-inch balls."],
    k: "Keeps 1 week in the fridge or 3 months frozen. Easy to eat one-handed while nursing." },

  "Cottage cheese fruit bowls": { y: "Makes 4", t: "10 min",
    i: ["3 cups cottage cheese", "2 peaches, sliced (or canned peaches, drained)", "1 cup berries", "1/2 cup toasted pecans", "Honey to drizzle", "Cinnamon"],
    s: ["Divide the cottage cheese into 4 containers.", "Top with fruit.", "Pack the pecans separately so they stay crunchy; she adds them with honey and a pinch of cinnamon."],
    k: "Keeps 3 days in the fridge." },

  "Hard-boiled eggs and fruit": { y: "Makes 4 boxes", t: "25 min",
    i: ["8–12 eggs", "4 cups cut fruit: melon, grapes, berries, pineapple", "Salt and pepper or everything seasoning in a little container", "Cheese sticks or nuts (optional)"],
    s: ["Lower the eggs into boiling water and cook 10–11 minutes for firm yolks (8 for slightly soft).", "Move to ice water for 10 minutes, then peel.", "Pack 2–3 eggs and a cup of fruit in each container, with a pinch of seasoning."],
    k: "Peeled eggs keep 5 days in the fridge; the fruit 3–4 days. Nothing to heat, nothing to cut." },

  "Fruit and cheese platter": { y: "Serves 4–6", t: "20 min",
    i: ["3–4 cheeses (cheddar, brie, gouda, havarti), sliced or cubed", "Grapes, apple or pear slices, berries", "Crackers", "Dried apricots, nuts or salami (optional)"],
    s: ["Slice the cheese and fruit. Toss apple and pear slices with a squeeze of lemon so they don't brown.", "Arrange on a platter or a lidded tray, with crackers in a separate bag."],
    k: "Keeps 2–3 days covered in the fridge. Great for grazing during night feeds." },

  "Homemade granola bars": { y: "Makes 12–16", t: "35 min + cooling",
    i: ["2 1/2 cups old-fashioned oats", "1 cup chopped almonds", "1/2 cup honey", "1/3 cup coconut oil", "1/4 cup brown sugar", "1 tsp vanilla", "1/2 tsp salt", "3/4 cup dried cranberries"],
    s: ["Heat the oven to 350°F. Toast the oats and almonds on a baking sheet 10 minutes.", "Line an 8x8 pan with parchment.", "Heat the honey, coconut oil and brown sugar in a saucepan until it bubbles, then simmer 1 minute. Stir in the vanilla and salt.", "Pour over the oats, almonds and cranberries and stir well.", "Press very firmly into the pan. Bake 15 minutes, cool completely, then cut into bars."],
    k: "Wrap bars individually. Keeps 1 week on the counter or 3 months frozen." },

  // ---------- Lunch ----------
  "Chicken salad croissants": { y: "Makes 6", t: "15 min",
    i: ["4 cups cooked chicken, chopped (a rotisserie chicken works)", "3/4 cup mayonnaise", "1 tsp dijon", "1 tbsp lemon juice", "2 ribs celery, diced", "1 cup red grapes, halved", "Salt and pepper", "6 croissants", "Lettuce leaves"],
    s: ["Stir the mayo, dijon and lemon juice together, then fold in the chicken, celery and grapes. Season with salt and pepper.", "Pack the chicken salad in a container and the croissants and lettuce separately."],
    k: "Keeps 3 days in the fridge. She fills the croissants when she's ready so they don't go soggy." },

  "Turkey avocado wraps": { y: "Makes 4", t: "10 min",
    i: ["4 large flour tortillas", "12 oz sliced deli turkey", "2 avocados", "4 slices provolone or cheddar", "2 cups lettuce or spinach", "1 tomato, sliced", "Mustard or ranch"],
    s: ["Spread each tortilla with a little mustard or ranch.", "Layer turkey, cheese, sliced avocado, lettuce and tomato.", "Fold in the sides, roll tightly and cut in half."],
    k: "Wrap each in foil or plastic. Best within a day (the avocado browns); a squeeze of lime on the avocado helps." },

  "Chicken noodle soup": { y: "Serves 6", t: "45 min",
    i: ["2 tbsp olive oil", "1 onion, diced", "3 carrots, sliced", "3 ribs celery, sliced", "2 cloves garlic, minced", "10 cups chicken broth", "1 1/2 lb boneless chicken thighs or breasts", "1 tsp dried thyme", "1 bay leaf", "3 cups egg noodles", "Salt, pepper, fresh parsley"],
    s: ["Heat the oil in a big pot. Cook the onion, carrots and celery 8 minutes until soft. Add the garlic for 1 minute.", "Add the broth, chicken, thyme and bay leaf. Simmer 20 minutes until the chicken is cooked.", "Lift out the chicken, shred it and return it to the pot.", "Add the noodles and simmer until tender, 6–8 minutes. Season and stir in parsley."],
    k: "To freeze, leave the noodles out (they go mushy) and pack a bag of dry noodles to cook in when reheating. Freezes 3 months." },

  "Lentil soup": { y: "Serves 6", t: "50 min",
    i: ["2 tbsp olive oil", "1 onion, diced", "2 carrots, diced", "2 ribs celery, diced", "3 cloves garlic, minced", "2 tsp cumin", "1 tsp smoked paprika", "1 1/2 cups brown or green lentils, rinsed", "1 can (14 oz) diced tomatoes", "8 cups vegetable broth", "2 big handfuls spinach", "1 lemon", "Salt and pepper"],
    s: ["Heat the oil in a big pot. Cook the onion, carrots and celery 8 minutes. Add the garlic, cumin and paprika for 1 minute.", "Add the lentils, tomatoes and broth. Simmer 30–35 minutes until the lentils are tender.", "Stir in the spinach and a big squeeze of lemon. Season well with salt and pepper."],
    k: "Thickens as it sits; thin with broth when reheating. Freezes 3 months." },

  "Black bean soup": { y: "Serves 6", t: "40 min",
    i: ["2 tbsp olive oil", "1 onion, diced", "1 bell pepper, diced", "4 cloves garlic, minced", "2 tsp cumin", "1 tsp chili powder", "1/2 tsp smoked paprika", "3 cans black beans, drained (keep 1 can's liquid)", "4 cups vegetable or chicken broth", "1 lime", "Salt", "Toppings: sour cream, avocado, cilantro, tortilla chips"],
    s: ["Heat the oil in a pot. Cook the onion and pepper 8 minutes. Add the garlic and spices for 1 minute.", "Add the beans, the reserved liquid and the broth. Simmer 20 minutes.", "Blend about half the soup (with a stick blender or in batches) so it's thick but still chunky.", "Stir in the juice of the lime and season with salt."],
    k: "Pack toppings separately. Freezes 3 months." },

  "White bean minestrone": { y: "Serves 6–8", t: "50 min",
    i: ["3 tbsp olive oil", "1 onion, diced", "2 carrots, diced", "2 ribs celery, diced", "1 zucchini, diced", "3 cloves garlic, minced", "1 can (28 oz) diced tomatoes", "8 cups vegetable broth", "2 cans white beans, rinsed", "1 tsp dried Italian herbs", "1 cup small pasta (ditalini or shells)", "2 handfuls spinach or kale", "Salt and pepper", "Parmesan to serve (optional)"],
    s: ["Heat the oil in a big pot. Cook the onion, carrots and celery 8 minutes. Add the zucchini and garlic for 3 minutes.", "Add the tomatoes, broth, beans and herbs. Simmer 20 minutes.", "Add the pasta and cook until tender, about 10 minutes. Stir in the greens and season."],
    k: "If freezing, cook the pasta separately and add when reheating. Freezes 3 months." },

  "Butternut squash soup with bread": { y: "Serves 6", t: "50 min",
    i: ["1 large butternut squash (about 3 lb), peeled and cubed (or 2 lb pre-cut)", "2 tbsp butter", "1 onion, diced", "2 cloves garlic", "1 apple, peeled and chopped (optional)", "4 cups vegetable or chicken broth", "1/2 cup heavy cream", "1/4 tsp nutmeg", "Salt and pepper", "1 loaf crusty bread"],
    s: ["Melt the butter in a pot. Cook the onion 6 minutes, then add the garlic.", "Add the squash, apple and broth. Simmer 20–25 minutes until the squash is very soft.", "Blend until smooth. Stir in the cream and nutmeg and season with salt and pepper."],
    k: "Freezes 3 months (add the cream after thawing if you can). Bring the bread whole, wrapped in a towel." },

  "Chickpea quinoa salad": { y: "Serves 6", t: "25 min",
    i: ["1 cup quinoa, rinsed", "1 can chickpeas, rinsed", "1 English cucumber, diced", "1 pint cherry tomatoes, halved", "1/4 red onion, finely diced", "3/4 cup crumbled feta", "1/4 cup chopped parsley", "Dressing: 1/4 cup olive oil, 3 tbsp lemon juice, 1 tsp dried oregano, 1 small garlic clove grated, salt, pepper"],
    s: ["Cook the quinoa in 2 cups salted water: simmer covered 15 minutes, rest 5, fluff and cool.", "Shake the dressing ingredients in a jar.", "Toss the quinoa with the chickpeas, vegetables, feta, parsley and dressing. Taste and add salt or lemon."],
    k: "Keeps 4 days in the fridge and tastes better the second day. Eaten cold." },

  "Grilled chicken Caesar salad": { y: "Serves 4", t: "30 min",
    i: ["1 1/2 lb chicken breasts", "1 tbsp olive oil", "1 tsp garlic powder", "Salt and pepper", "2 heads romaine, chopped", "1/2 cup shaved parmesan", "2 cups croutons", "Caesar dressing (bottled, or whisk 1/2 cup mayo, 2 tbsp lemon juice, 1 tsp dijon, 2 anchovy fillets mashed, 1 garlic clove, 1/3 cup parmesan)"],
    s: ["Rub the chicken with oil, garlic powder, salt and pepper. Grill or pan-sear over medium-high 5–7 minutes a side until 165°F inside. Rest 5 minutes and slice.", "Pack the romaine, chicken, parmesan, croutons and dressing in separate containers."],
    k: "She tosses it right before eating so nothing gets soggy. The chicken keeps 4 days." },

  "Tuna salad sandwiches": { y: "Makes 4", t: "10 min",
    i: ["2 cans (5 oz) light tuna, drained", "1/3 cup mayonnaise", "1 rib celery, finely diced", "1 tbsp pickle relish or chopped pickles", "1 tsp lemon juice", "Salt and pepper", "8 slices whole-grain bread", "Lettuce, tomato"],
    s: ["Mix the tuna, mayo, celery, relish and lemon juice. Season with salt and pepper.", "Pack the tuna salad, bread, lettuce and tomato separately."],
    k: "Use light (skipjack) tuna, which is lower in mercury. Keeps 3 days in the fridge." },

  "Hummus and veggie plate with pita": { y: "Serves 4", t: "15 min",
    i: ["2 cups hummus (homemade: 1 can chickpeas, 1/4 cup tahini, juice of 1 lemon, 1 garlic clove, 3 tbsp olive oil, salt, a splash of water; blend smooth)", "1 cucumber, sliced", "3 carrots, cut in sticks", "1 bell pepper, sliced", "Cherry tomatoes", "1/2 cup olives", "4 pitas, cut in wedges"],
    s: ["Make the hummus if homemade, or spoon store-bought into a container and drizzle with olive oil.", "Cut the vegetables and arrange them with the olives.", "Bag the pita wedges separately."],
    k: "Keeps 4 days. She warms the pita in a toaster or dry pan if she likes." },

  "Egg salad sandwiches": { y: "Makes 4", t: "25 min",
    i: ["8 eggs", "1/3 cup mayonnaise", "1 tsp dijon", "1 tbsp chopped chives or dill", "Salt and pepper", "Paprika", "8 slices bread", "Lettuce"],
    s: ["Lower the eggs into boiling water and cook 11 minutes. Move to ice water, then peel.", "Chop the eggs and mix with the mayo, dijon, herbs, salt and pepper. Sprinkle with paprika.", "Pack the egg salad, bread and lettuce separately."],
    k: "Keeps 3 days in the fridge." },

  "Ginger chicken and rice soup": { y: "Serves 6", t: "45 min",
    i: ["1 tbsp oil", "3-inch piece ginger, cut in thin matchsticks", "4 cloves garlic, sliced", "2 carrots, sliced", "10 cups chicken broth", "1 1/2 lb boneless chicken thighs", "3/4 cup jasmine rice", "Salt to taste", "Scallions, cilantro, lime"],
    s: ["Heat the oil in a pot. Sizzle the ginger and garlic 1–2 minutes until fragrant.", "Add the carrots, broth and chicken. Simmer 20 minutes, then lift out the chicken and shred it.", "Add the rice and simmer 15 minutes until tender.", "Return the chicken and season with salt. Top with scallions, cilantro and lime."],
    k: "The rice keeps soaking up broth; add more broth when reheating. Freezes 3 months." },

  "Beef and barley soup": { y: "Serves 6–8", t: "1 hr 45 min",
    i: ["1 1/2 lb beef chuck, cut in 1/2-inch cubes", "2 tbsp oil", "1 onion, diced", "3 carrots, diced", "3 ribs celery, diced", "3 cloves garlic, minced", "2 tbsp tomato paste", "8 cups beef broth", "1 tsp dried thyme", "2 bay leaves", "3/4 cup pearl barley", "Salt and pepper"],
    s: ["Season the beef with salt and pepper. Brown it in the oil in a big pot, in batches. Set aside.", "Cook the onion, carrots and celery 8 minutes. Add the garlic and tomato paste for 1 minute.", "Return the beef with the broth, thyme and bay leaves. Simmer covered 1 hour.", "Add the barley and simmer 35–40 minutes more until the beef and barley are tender. Season."],
    k: "Thickens a lot overnight; add broth or water when reheating. Freezes 3 months." },

  "Roasted veggie grain bowls": { y: "Serves 4", t: "45 min",
    i: ["1 1/2 cups brown rice", "2 sweet potatoes, cubed", "1 head broccoli, in florets", "1 can chickpeas, rinsed and patted dry", "3 tbsp olive oil", "1 tsp cumin", "1 tsp smoked paprika", "Salt and pepper", "Tahini sauce: 1/3 cup tahini, juice of 1 lemon, 1 small garlic clove, 1/4 cup water, salt"],
    s: ["Cook the rice according to the package.", "Heat the oven to 425°F. Toss the sweet potatoes, broccoli and chickpeas with oil, spices, salt and pepper on 2 sheet pans.", "Roast 25–30 minutes, stirring once, until golden.", "Whisk the tahini sauce until smooth, adding water until pourable.", "Divide rice and vegetables into 4 containers, with the sauce on the side."],
    k: "Keeps 4 days. Eat warm or cold." },

  "Turkey chili": { y: "Serves 6–8", t: "50 min",
    i: ["2 tbsp olive oil", "1 onion, diced", "1 bell pepper, diced", "3 cloves garlic, minced", "2 lb ground turkey", "2 tbsp chili powder (less for mild)", "2 tsp cumin", "1 tsp oregano", "1 can (28 oz) crushed tomatoes", "1 can (14 oz) diced tomatoes", "2 cans kidney beans, rinsed", "1 cup chicken broth", "Salt", "Toppings (optional): cheese, sour cream, scallions"],
    s: ["Heat the oil in a big pot. Cook the onion and pepper 6 minutes, then the garlic for 1.", "Add the turkey and cook, breaking it up, until no longer pink.", "Stir in the spices for 1 minute, then add the tomatoes, beans and broth.", "Simmer 30 minutes, stirring now and then. Season with salt."],
    k: "Pack toppings separately. Freezes 3 months." },

  "Baked mac and cheese": { y: "Serves 8", t: "45 min",
    i: ["1 lb elbow macaroni", "6 tbsp butter", "1/3 cup flour", "4 cups milk", "1 tsp dry mustard", "1/2 tsp garlic powder", "4 cups shredded sharp cheddar", "1 tsp salt, 1/4 tsp pepper", "Topping: 1 cup panko breadcrumbs mixed with 2 tbsp melted butter"],
    s: ["Heat the oven to 375°F. Boil the pasta 2 minutes less than the package says. Drain.", "Melt the butter in a large pot, whisk in the flour and cook 1 minute. Slowly whisk in the milk and cook, stirring, until thick, about 6 minutes.", "Off the heat stir in the mustard, garlic powder, salt, pepper and 3 1/2 cups of cheese until smooth.", "Stir in the pasta, pour into a 9x13 dish and top with the remaining cheese and the buttered crumbs.", "Bake 20–25 minutes until bubbling and golden."],
    k: "Freezes well before or after baking. From the fridge, bake covered at 350°F for 30 minutes; frozen, about 1 hour." },

  "Caprese paninis": { y: "Makes 4", t: "20 min",
    i: ["1 ciabatta loaf or 4 ciabatta rolls", "8 oz fresh mozzarella, sliced", "2 tomatoes, sliced", "Fresh basil leaves", "3 tbsp pesto (optional)", "Olive oil", "Balsamic glaze, salt and pepper"],
    s: ["Split the bread. Spread with pesto, layer mozzarella, tomatoes and basil and season.", "Brush the outside with olive oil.", "Cook in a panini press, or in a skillet with a heavy pan on top, 3–4 minutes a side until golden and melty.", "Drizzle with balsamic glaze."],
    k: "Best hot. To bring, assemble them unpressed and wrapped, and she toasts them in a skillet for 6 minutes." },

  "Bone broth with rice noodles and greens": { y: "Serves 4", t: "20 min",
    i: ["8 cups chicken bone broth", "2 slices ginger", "Salt to taste", "8 oz rice noodles", "4 baby bok choy, halved", "4 eggs", "Scallions, sesame oil, lime"],
    s: ["Simmer the broth with the ginger 10 minutes and season with salt.", "Cook the eggs in boiling water 6 1/2 minutes, chill in ice water and peel.", "Cook the noodles according to the package and rinse.", "Add the bok choy to the broth for 2–3 minutes.", "Serve noodles in bowls with hot broth, bok choy, a halved egg, scallions and a few drops of sesame oil."],
    k: "Pack broth, noodles, eggs and greens separately; she heats the broth and pours it over. The broth freezes 3 months." },

  "Falafel pitas with tzatziki": { y: "Serves 4", t: "40 min",
    i: ["Falafel: 2 cans chickpeas, rinsed and patted very dry; 1/2 onion; 3 cloves garlic; 1 cup parsley and cilantro; 1 tsp cumin; 1 tsp coriander; 1 tsp salt; 1/4 cup flour; 1 tsp baking powder; oil", "Tzatziki: 1 cup Greek yogurt, 1/2 cucumber grated and squeezed dry, 1 small garlic clove grated, lemon juice, dill, salt", "4 pitas", "Tomatoes, cucumber, lettuce"],
    s: ["Pulse the falafel ingredients (except the oil) in a food processor until it holds together when squeezed. Shape into 16 small patties.", "Heat the oven to 425°F, brush a sheet pan and the patties with oil, and bake 25 minutes, flipping halfway. (Or pan-fry 3 minutes a side.)", "Stir the tzatziki together.", "Fill warm pitas with falafel, vegetables and tzatziki."],
    k: "Falafel freeze well; reheat at 400°F for 10 minutes. Pack the tzatziki and vegetables separately." },

  "Salmon cakes with lemon yogurt sauce": { y: "Makes 8", t: "30 min",
    i: ["1 lb cooked salmon, flaked (or 2 cans salmon, drained)", "1 egg", "1/2 cup panko breadcrumbs", "2 tbsp mayonnaise", "1 tsp dijon", "2 scallions, sliced", "Zest of 1 lemon", "Salt and pepper", "Oil for the pan", "Sauce: 3/4 cup Greek yogurt, juice of 1/2 lemon, dill, salt"],
    s: ["Mix the salmon, egg, panko, mayo, dijon, scallions, zest, salt and pepper. Shape into 8 patties and chill 10 minutes if you can.", "Heat a thin layer of oil in a skillet over medium. Cook the cakes 3–4 minutes a side until golden.", "Stir the sauce ingredients together."],
    k: "Freeze cooked cakes up to 2 months. Reheat at 375°F for 10–15 minutes so they crisp again." },

  "Soba noodle salad with edamame": { y: "Serves 4", t: "20 min",
    i: ["8 oz soba noodles", "1 1/2 cups shelled edamame", "2 carrots, shredded", "1 cucumber, cut in matchsticks", "3 scallions, sliced", "Dressing: 3 tbsp soy sauce, 2 tbsp rice vinegar, 2 tbsp sesame oil, 1 tbsp honey, 1 tsp grated ginger", "Sesame seeds"],
    s: ["Cook the soba according to the package, adding the edamame for the last 2 minutes. Drain and rinse under cold water.", "Whisk the dressing.", "Toss the noodles and edamame with the vegetables and dressing. Sprinkle with sesame seeds."],
    k: "Eaten cold. Keeps 3 days in the fridge. Many soba noodles contain wheat; buy 100% buckwheat soba if she needs gluten-free." },

  "Chicken quesadillas": { y: "Serves 4", t: "25 min",
    i: ["3 cups cooked chicken, shredded", "1 bell pepper, sliced thin", "1/2 onion, sliced thin", "1 tsp cumin", "1/2 tsp chili powder", "8 flour tortillas", "3 cups shredded Mexican cheese", "Oil or butter", "Salsa, sour cream, guacamole"],
    s: ["Cook the pepper and onion in a little oil until soft. Stir in the chicken and spices.", "Sprinkle cheese on half of each tortilla, add the chicken mix and more cheese, and fold over.", "Cook in a lightly oiled skillet over medium 2–3 minutes a side until crisp and melted.", "Cut in wedges."],
    k: "To reheat, bake at 400°F for 8–10 minutes or re-crisp in a skillet (microwaving makes them soft). Pack the salsa and sour cream separately." },

  "Loaded baked potatoes": { y: "Serves 4", t: "1 hr 10 min",
    i: ["4 large russet potatoes", "Olive oil and coarse salt", "2 cups broccoli florets", "1 1/2 cups shredded cheddar", "1 cup sour cream", "Chives or scallions", "Cooked bacon bits (optional)"],
    s: ["Heat the oven to 425°F. Scrub the potatoes, prick with a fork, rub with oil and salt.", "Bake directly on the rack 50–60 minutes until a knife slides in easily.", "Steam the broccoli 4–5 minutes.", "Split the potatoes, fluff the insides and top with broccoli, cheese, sour cream and chives."],
    k: "Bring the potatoes already baked and the toppings in separate containers. She reheats a potato in the microwave 2–3 minutes and tops it." },

  "Split pea soup with ham": { y: "Serves 6–8", t: "1 hr 30 min",
    i: ["1 lb dried green split peas, rinsed", "1 meaty ham bone or 2 cups diced ham", "1 onion, diced", "2 carrots, diced", "2 ribs celery, diced", "2 cloves garlic", "8 cups water or low-salt chicken broth", "1 bay leaf", "1/2 tsp dried thyme", "Pepper; salt only at the end"],
    s: ["Put everything in a big pot and bring to a boil. Skim any foam.", "Simmer covered on low, stirring now and then so it doesn't stick, 1 to 1 1/2 hours until the peas break down.", "Remove the ham bone, pull off the meat and stir it back in. Remove the bay leaf.", "Taste before adding salt (ham is salty)."],
    k: "It gets very thick when cold; add water when reheating. Freezes 3 months." },

  "Spinach and ricotta stuffed shells": { y: "Serves 6", t: "1 hr",
    i: ["1 box (12 oz) jumbo pasta shells", "1 container (15 oz) ricotta", "1 package (10 oz) frozen spinach, thawed and squeezed very dry", "2 cups shredded mozzarella", "1/2 cup grated parmesan", "1 egg", "1 tsp garlic powder", "Salt and pepper", "1 jar (24 oz) marinara"],
    s: ["Heat the oven to 375°F. Cook the shells 2 minutes less than the package says. Drain and lay them out to cool.", "Mix the ricotta, spinach, 1 cup mozzarella, the parmesan, egg, garlic powder, salt and pepper.", "Spread 1 cup of marinara in a 9x13 dish. Fill each shell with a big spoonful and set them in the dish.", "Pour on the rest of the sauce and sprinkle with the remaining mozzarella.", "Cover with foil and bake 25 minutes, then uncover and bake 10 more until bubbly."],
    k: "Freezes beautifully unbaked. Bake from frozen covered at 375°F for about 1 hour, then uncover 10 minutes." },

  "Grilled chicken with roasted potatoes and green beans": { y: "Serves 4", t: "45 min",
    i: ["1 1/2 lb chicken breasts or thighs", "2 lb baby potatoes, halved", "1 lb green beans, trimmed", "4 tbsp olive oil", "2 tsp garlic powder", "1 tsp paprika", "1 tsp dried Italian herbs", "Salt and pepper", "1 lemon"],
    s: ["Heat the oven to 425°F. Toss the potatoes with 2 tbsp oil, salt and pepper and roast 20 minutes.", "Season the chicken with oil, garlic powder, paprika, herbs, salt and pepper.", "Toss the green beans with oil and salt and add them to the potato pan. Roast 15 minutes more.", "Meanwhile grill or pan-sear the chicken 5–7 minutes a side until 165°F inside. Rest and slice.", "Squeeze lemon over everything."],
    k: "Keeps 4 days. Reheat covered at 350°F for 15 minutes, or in the microwave." },

  // ---------- Dinner ----------
  "Classic beef lasagna": { y: "Serves 8–10", t: "1 hr 45 min",
    i: ["1 lb ground beef (or half Italian sausage)", "1 onion, diced", "3 cloves garlic, minced", "2 jars (24 oz) marinara", "12 lasagna noodles (regular or no-boil)", "1 container (15 oz) ricotta", "1 egg", "1/2 cup grated parmesan", "1 tsp dried Italian herbs", "4 cups shredded mozzarella", "Salt and pepper"],
    s: ["Heat the oven to 375°F. Boil the noodles if they're not no-boil.", "Brown the beef with the onion, then add the garlic. Drain, stir in the marinara and simmer 10 minutes.", "Mix the ricotta, egg, parmesan, herbs, salt and pepper.", "In a 9x13 dish spread 1 cup sauce, then layer noodles, half the ricotta, a third of the mozzarella and sauce. Repeat, then finish with noodles, sauce and mozzarella.", "Cover with greased foil and bake 45 minutes. Uncover and bake 15 minutes more. Rest 15 minutes before cutting."],
    k: "Freezes up to 3 months baked or unbaked. Thaw overnight in the fridge and bake covered at 375°F for 45–60 minutes; from frozen, about 1 1/2 hours." },

  "Vegetable lasagna": { y: "Serves 8–10", t: "1 hr 45 min",
    i: ["2 tbsp olive oil", "8 oz mushrooms, sliced", "2 zucchini, diced", "4 cups baby spinach", "3 cloves garlic, minced", "2 jars (24 oz) marinara", "12 lasagna noodles (regular or no-boil)", "1 container (15 oz) ricotta", "1 egg", "1/2 cup grated parmesan", "4 cups shredded mozzarella", "Salt and pepper"],
    s: ["Heat the oven to 375°F. Boil the noodles if they're not no-boil.", "Cook the mushrooms and zucchini in the oil until browned and their liquid cooks off, 10 minutes. Add the garlic and spinach until wilted. Season.", "Mix the ricotta, egg, parmesan, salt and pepper.", "Layer in a 9x13: sauce, noodles, ricotta, vegetables, mozzarella, sauce. Repeat, ending with noodles, sauce and mozzarella.", "Cover and bake 45 minutes, uncover and bake 15 more. Rest 15 minutes."],
    k: "Freezes like the beef version: bake covered from thawed 45–60 minutes, or from frozen about 1 1/2 hours." },

  "Beef stew": { y: "Serves 6–8", t: "2 hr 30 min",
    i: ["2 1/2 lb beef chuck, in 1 1/2-inch cubes", "1/4 cup flour", "3 tbsp oil", "1 onion, chopped", "3 cloves garlic", "2 tbsp tomato paste", "4 cups beef broth", "1 tbsp Worcestershire sauce", "1 tsp dried thyme", "2 bay leaves", "1 1/2 lb potatoes, cubed", "4 carrots, in chunks", "1 cup frozen peas", "Salt and pepper"],
    s: ["Season the beef with salt and pepper and toss with the flour.", "Brown it in the oil in a Dutch oven, in batches. Set aside.", "Cook the onion 5 minutes, then the garlic and tomato paste 1 minute.", "Add the broth, scraping the bottom, then the beef, Worcestershire, thyme and bay leaves. Cover and simmer on low (or in a 325°F oven) 1 1/2 hours.", "Add the potatoes and carrots and cook 45 minutes more until everything is tender. Stir in the peas for the last 5 minutes."],
    k: "Even better the next day. Freezes 3 months (potatoes get a little soft, which is fine). Slow cooker: brown, then cook everything 8 hours on low." },

  "Chicken pot pie": { y: "Serves 6", t: "1 hr 15 min",
    i: ["1 package refrigerated pie crusts (2 crusts)", "1/3 cup butter", "1 onion, diced", "2 carrots, diced", "2 ribs celery, diced", "1/3 cup flour", "1 3/4 cups chicken broth", "3/4 cup milk or cream", "3 cups cooked chicken, chopped", "1 cup frozen peas", "1/2 tsp dried thyme", "Salt and pepper", "2 tbsp milk for brushing"],
    s: ["Heat the oven to 400°F. Fit one crust into a deep 9-inch pie dish.", "Melt the butter and cook the onion, carrots and celery 8 minutes. Stir in the flour for 1 minute.", "Slowly add the broth and milk and cook, stirring, until thick. Stir in the chicken, peas, thyme, salt and pepper.", "Pour into the crust, top with the second crust, crimp the edges, cut a few slits and brush with milk.", "Bake 35–40 minutes until deep golden. Rest 15 minutes."],
    k: "To freeze, assemble without baking, wrap well, and bake from frozen at 400°F for about 1 hour 15 minutes (cover the edges with foil if they brown too fast)." },

  "Shepherd's pie": { y: "Serves 6", t: "1 hr 15 min",
    i: ["2 lb potatoes, peeled and cubed", "4 tbsp butter", "1/2 cup milk", "1 1/2 lb ground beef (or lamb)", "1 onion, diced", "2 carrots, diced", "2 cloves garlic", "2 tbsp tomato paste", "1 tbsp cornstarch", "1 cup beef broth", "1 tbsp Worcestershire sauce", "1 cup frozen peas", "1/2 tsp thyme", "Salt and pepper"],
    s: ["Boil the potatoes in salted water until tender, 15 minutes. Drain and mash with the butter, milk and salt.", "Heat the oven to 400°F.", "Brown the beef with the onion and carrots. Drain, then stir in the garlic and tomato paste for 1 minute.", "Whisk the cornstarch into the broth and add it with the Worcestershire and thyme and simmer until thick, 5 minutes. Stir in the peas and season.", "Spread in a 9x9 or 8x11 dish, top with the mash and rough it up with a fork.", "Bake 25 minutes until golden on top."],
    k: "Freezes 3 months. Bake from thawed at 375°F for 30–40 minutes, or from frozen covered for about 1 hour, then uncovered 15 minutes." },

  "Baked ziti": { y: "Serves 8", t: "1 hr",
    i: ["1 lb ziti or penne", "1 lb ground beef or Italian sausage", "1 onion, diced", "3 cloves garlic", "1 jar (24 oz) plus 1 cup marinara", "1 container (15 oz) ricotta", "1/2 cup grated parmesan", "3 cups shredded mozzarella", "1 tsp Italian herbs", "Salt and pepper"],
    s: ["Heat the oven to 375°F. Boil the pasta 2 minutes less than the package says and drain.", "Brown the beef with the onion, add the garlic, drain, and stir in the marinara and herbs.", "Mix the ricotta with the parmesan, salt and pepper.", "Toss the pasta with the meat sauce. Spread half in a 9x13 dish, dollop the ricotta over, sprinkle half the mozzarella, then add the rest of the pasta and mozzarella.", "Cover and bake 20 minutes, uncover and bake 10–15 more until bubbly."],
    k: "Freezes 3 months. Bake from frozen covered at 375°F for about 1 hour, then uncovered 15 minutes." },

  "Chicken enchiladas": { y: "Serves 6", t: "50 min",
    i: ["3 cups cooked chicken, shredded", "1 can (4 oz) diced green chiles", "1 tsp cumin", "2 1/2 cups shredded Monterey Jack or Mexican cheese", "1 can (28 oz) red enchilada sauce", "12 corn tortillas", "Sour cream, cilantro, avocado to serve"],
    s: ["Heat the oven to 375°F.", "Mix the chicken, chiles, cumin, 1 cup cheese and 1/2 cup enchilada sauce.", "Warm the tortillas (wrapped in a damp towel, 45 seconds in the microwave) so they roll without cracking.", "Spread 1/2 cup sauce in a 9x13 dish. Fill each tortilla, roll it up and lay it seam-side down.", "Pour the rest of the sauce over and sprinkle with the remaining cheese.", "Bake 20–25 minutes until bubbly."],
    k: "Freezes 3 months. Bake from thawed covered at 375°F for 30 minutes; from frozen about 1 hour." },

  "Sweet potato and black bean enchiladas": { y: "Serves 6", t: "1 hr",
    i: ["2 large sweet potatoes, peeled and diced small", "1 tbsp olive oil", "1 onion, diced", "1 can black beans, rinsed", "1 cup corn", "1 tsp cumin", "1 tsp chili powder", "2 1/2 cups shredded Mexican cheese", "1 can (28 oz) red enchilada sauce", "12 corn tortillas", "Salt"],
    s: ["Heat the oven to 400°F. Toss the sweet potatoes with oil and salt and roast 20 minutes until tender. Lower the oven to 375°F.", "Cook the onion in a little oil 5 minutes. Mix with the sweet potatoes, beans, corn, spices and 1 cup cheese.", "Warm the tortillas so they roll without cracking.", "Spread 1/2 cup sauce in a 9x13 dish, fill and roll the tortillas and lay them seam-side down.", "Cover with the rest of the sauce and cheese and bake 20–25 minutes."],
    k: "Freezes 3 months. Bake from thawed covered at 375°F for 30 minutes, from frozen about 1 hour." },

  "Salmon with rice and roasted broccoli": { y: "Serves 4", t: "30 min",
    i: ["4 salmon fillets (about 6 oz each)", "1 1/2 cups rice", "1 large head broccoli, in florets", "3 tbsp olive oil", "2 cloves garlic, minced", "1 lemon", "1 tsp dried dill or Italian herbs", "Salt and pepper"],
    s: ["Start the rice according to the package.", "Heat the oven to 425°F. Toss the broccoli with 2 tbsp oil, salt and pepper on a sheet pan and roast 10 minutes.", "Push the broccoli aside, add the salmon, brush with the rest of the oil and garlic, and season with herbs, salt, pepper and lemon zest.", "Roast 10–12 minutes until the salmon flakes easily. Squeeze lemon over everything."],
    k: "Keeps 3 days. Reheat gently (covered, 300°F for 15 minutes, or 1 minute in the microwave) so the salmon doesn't dry out. Also good cold over salad." },

  "Teriyaki chicken with rice and vegetables": { y: "Serves 4", t: "30 min",
    i: ["1 1/2 lb boneless chicken thighs, in bite-size pieces", "1 tbsp oil", "Sauce: 1/2 cup soy sauce, 1/4 cup water, 3 tbsp honey or brown sugar, 2 tbsp rice vinegar, 2 cloves garlic grated, 1 tsp grated ginger, 1 tbsp cornstarch", "1 head broccoli, in florets", "2 carrots, sliced thin", "1 1/2 cups rice", "Sesame seeds, scallions"],
    s: ["Start the rice.", "Whisk the sauce ingredients together.", "Heat the oil in a large skillet over medium-high. Cook the chicken until golden and cooked through, 6–8 minutes.", "Add the broccoli, carrots and a splash of water, cover and steam 3–4 minutes.", "Pour in the sauce and stir until thick and glossy, 1–2 minutes. Top with sesame seeds and scallions."],
    k: "Keeps 4 days and freezes well (freeze without the rice or with it, either works). Reheat in the microwave with a splash of water." },

  "Beef and broccoli with rice": { y: "Serves 4", t: "30 min",
    i: ["1 1/2 lb flank steak or sirloin, sliced thin against the grain", "1 tbsp cornstarch", "2 tbsp oil", "1 large head broccoli, in florets", "3 cloves garlic, minced", "1 tsp grated ginger", "Sauce: 1/3 cup soy sauce, 1/3 cup water, 2 tbsp brown sugar, 1 tbsp oyster sauce (optional), 1 tbsp cornstarch", "1 1/2 cups rice"],
    s: ["Start the rice. Toss the beef with the cornstarch.", "Whisk the sauce.", "Heat 1 tbsp oil in a large skillet over high heat. Sear the beef in batches, 1–2 minutes a side, and set aside.", "Add the rest of the oil, the broccoli and 3 tbsp water. Cover and steam 3 minutes. Add the garlic and ginger for 30 seconds.", "Return the beef, add the sauce and stir until glossy."],
    k: "Keeps 4 days. Reheat in a skillet or microwave." },

  "Spaghetti and meatballs": { y: "Serves 6–8", t: "1 hr",
    i: ["Meatballs: 2 lb ground beef (or half pork), 1 cup breadcrumbs, 1/2 cup milk, 2 eggs, 1/2 cup grated parmesan, 3 cloves garlic minced, 1/4 cup chopped parsley, 1 1/2 tsp salt, 1/2 tsp pepper", "2 jars (24 oz) marinara", "1 1/2 lb spaghetti", "Parmesan to serve"],
    s: ["Heat the oven to 400°F. Soak the breadcrumbs in the milk for 5 minutes.", "Mix in the rest of the meatball ingredients gently with your hands. Roll into about 30 balls.", "Bake on a lined sheet pan 18–20 minutes until browned.", "Simmer the meatballs in the marinara 15 minutes.", "Cook the spaghetti, drain and serve with meatballs, sauce and parmesan."],
    k: "Meatballs in sauce freeze 3 months. Bring the pasta dry with cooking directions, or cooked and tossed in a little olive oil." },

  "Chicken tikka masala with rice": { y: "Serves 6", t: "1 hr",
    i: ["2 lb boneless chicken thighs, in bite-size pieces", "Marinade: 1 cup plain yogurt, 1 tbsp lemon juice, 2 tsp garam masala, 1 tsp cumin, 1 tsp salt", "3 tbsp butter or ghee", "1 onion, finely diced", "4 cloves garlic, 1 tbsp ginger, both grated", "2 tsp garam masala, 1 tsp cumin, 1 tsp paprika, 1/2 tsp turmeric", "1 can (28 oz) crushed tomatoes", "1 cup heavy cream", "Salt, cilantro", "2 cups basmati rice"],
    s: ["Marinate the chicken in the yogurt mix at least 30 minutes (or overnight).", "Broil the chicken on a foil-lined sheet 10–12 minutes, turning once, until charred at the edges.", "Melt the butter in a large pot and cook the onion 8 minutes. Add the garlic, ginger and spices for 1 minute.", "Add the tomatoes and simmer 15 minutes. Stir in the cream and chicken and simmer 10 minutes. Season with salt.", "Cook the rice and top the curry with cilantro."],
    k: "Freezes 3 months (rice separately). Mild enough for most people; add cayenne if she likes heat." },

  "Chana masala": { y: "Serves 6", t: "45 min",
    i: ["3 tbsp oil", "1 large onion, finely diced", "4 cloves garlic and 1 tbsp ginger, grated", "1 green chile, minced (optional)", "2 tsp garam masala, 2 tsp cumin, 1 tsp coriander, 1/2 tsp turmeric", "1 can (28 oz) crushed tomatoes", "3 cans chickpeas, rinsed", "1 cup water", "1 lemon", "Salt, cilantro", "2 cups basmati rice"],
    s: ["Heat the oil and cook the onion until deep golden, 10–12 minutes.", "Add the garlic, ginger, chile and spices and stir 1 minute.", "Add the tomatoes, chickpeas, water and 1 1/2 tsp salt. Simmer 20 minutes, mashing a few chickpeas to thicken it.", "Finish with lemon juice and cilantro. Serve with rice."],
    k: "Vegan. Freezes 3 months and gets better the next day." },

  "Red lentil dal with rice": { y: "Serves 6", t: "40 min",
    i: ["1 1/2 cups red lentils, rinsed", "5 cups water", "1 tsp turmeric", "3 tbsp coconut oil", "1 onion, diced", "3 cloves garlic and 1 tbsp ginger, grated", "1 tsp cumin seeds (or ground cumin)", "1 tsp garam masala", "1 can (14 oz) diced tomatoes", "1 can coconut milk (optional, for creaminess)", "Salt, lemon, cilantro", "2 cups basmati rice"],
    s: ["Simmer the lentils, water and turmeric 20 minutes, stirring, until soft and falling apart.", "Meanwhile heat the coconut oil, add the cumin seeds until they sizzle, then the onion for 8 minutes. Add the garlic, ginger and garam masala for 1 minute, then the tomatoes for 5 minutes.", "Stir the onion mixture and coconut milk into the lentils. Season with salt and lemon.", "Serve over rice with cilantro."],
    k: "Gentle, warming and vegan. Freezes 3 months; thin with water when reheating." },

  "Thai chicken coconut curry": { y: "Serves 4–6", t: "35 min",
    i: ["1 tbsp oil", "3 tbsp red or yellow curry paste (less for mild)", "2 cans (13.5 oz) coconut milk", "1 1/2 lb chicken thighs, sliced", "1 bell pepper, sliced", "1 cup green beans or broccoli", "1 tbsp fish sauce", "1 tbsp brown sugar", "1 lime", "Basil or cilantro", "2 cups jasmine rice"],
    s: ["Start the rice.", "Heat the oil in a large pot and fry the curry paste 1 minute.", "Stir in the coconut milk and bring to a simmer. Add the chicken and cook 10 minutes.", "Add the vegetables and cook 5 minutes until tender.", "Season with fish sauce, sugar and lime juice. Top with herbs."],
    k: "Freezes 3 months (rice separately). Check the curry paste label for shellfish if that's on her list." },

  "Pulled pork sandwiches with coleslaw": { y: "Serves 8–10", t: "8–10 hr (slow cooker)",
    i: ["4 lb boneless pork shoulder", "Rub: 2 tbsp brown sugar, 1 tbsp paprika, 2 tsp salt, 1 tsp garlic powder, 1 tsp onion powder, 1/2 tsp pepper", "1 cup chicken broth or apple cider", "1 1/2 cups bbq sauce", "10 buns", "Slaw: 1 bag (14 oz) coleslaw mix, 1/2 cup mayonnaise, 2 tbsp apple cider vinegar, 1 tbsp sugar, salt and pepper"],
    s: ["Rub the pork all over with the spice mix and put it in the slow cooker with the broth.", "Cook on low 8–10 hours until it pulls apart easily.", "Shred with two forks, discard the fat and stir in the bbq sauce with a little of the cooking liquid.", "Whisk the slaw dressing and toss with the cabbage.", "Serve the pork on buns topped with slaw."],
    k: "Pulled pork freezes 3 months. Pack the slaw and buns separately; the slaw keeps 3 days." },

  "Slow-cooker beef chili": { y: "Serves 8", t: "6–8 hr (slow cooker)",
    i: ["2 lb ground beef", "1 onion, diced", "1 bell pepper, diced", "3 cloves garlic", "3 tbsp chili powder (less for mild)", "2 tsp cumin", "1 tsp oregano", "1 tsp salt", "2 cans (15 oz) kidney beans, rinsed", "1 can (28 oz) crushed tomatoes", "1 can (14 oz) diced tomatoes", "1 cup beef broth", "Toppings (optional): cheese, sour cream, scallions, chips"],
    s: ["Brown the beef with the onion and pepper and drain. Add the garlic and spices for 1 minute.", "Put everything in the slow cooker and stir.", "Cook on low 6–8 hours or high 3–4. Taste and add salt."],
    k: "Pack toppings separately. Freezes 3 months." },

  "White chicken chili": { y: "Serves 6", t: "40 min",
    i: ["1 tbsp oil", "1 onion, diced", "3 cloves garlic", "2 cans (4 oz) diced green chiles", "2 tsp cumin", "1 tsp oregano", "4 cups chicken broth", "2 cans white beans, rinsed", "1 1/2 lb boneless chicken breasts or thighs", "4 oz cream cheese, cubed", "1 cup corn (optional)", "Salt, lime, cilantro", "Toppings: shredded Monterey Jack, avocado, tortilla chips"],
    s: ["Heat the oil and cook the onion 5 minutes. Add the garlic, chiles and spices for 1 minute.", "Add the broth, beans and whole chicken. Simmer 20 minutes until the chicken is cooked.", "Lift out the chicken and shred it. Mash a cup of the beans against the pot to thicken.", "Return the chicken, stir in the cream cheese and corn until smooth. Season with salt and lime."],
    k: "Freezes 3 months (it may look grainy after thawing; stir well while reheating)." },

  "Roast chicken with root vegetables": { y: "Serves 4–6", t: "1 hr 45 min",
    i: ["1 whole chicken (4–5 lb)", "3 tbsp olive oil (or softened butter)", "1 lemon", "4 cloves garlic", "Fresh thyme or rosemary", "1 lb carrots, in chunks", "3 parsnips, in chunks", "1 1/2 lb potatoes, in chunks", "1 onion, in wedges", "2 tbsp olive oil", "Salt and pepper"],
    s: ["Heat the oven to 425°F. Pat the chicken dry and season it well inside and out with salt and pepper.", "Rub the oil over the skin. Put the halved lemon, garlic and herbs inside.", "Toss the vegetables with oil, salt and pepper in a roasting pan and set the chicken on top.", "Roast 1 hour 15 minutes to 1 1/2 hours, until the thigh reaches 165°F and the juices run clear.", "Rest 15 minutes before carving."],
    k: "Bring it carved, on top of the vegetables. Keeps 4 days. Save the carcass for her to make broth if she wants." },

  "Pot roast": { y: "Serves 6–8", t: "4 hr (or 8 hr slow cooker)",
    i: ["3–4 lb beef chuck roast", "2 tbsp oil", "1 onion, in wedges", "3 cloves garlic", "2 tbsp tomato paste", "2 cups beef broth", "1 tbsp Worcestershire sauce", "2 sprigs rosemary or 1 tsp dried thyme", "1 1/2 lb potatoes, in chunks", "1 lb carrots, in chunks", "Salt and pepper"],
    s: ["Heat the oven to 300°F. Season the roast all over with salt and pepper.", "Sear it in the oil in a Dutch oven until deeply browned on all sides. Set aside.", "Cook the onion 3 minutes, then the garlic and tomato paste 1 minute. Add the broth and Worcestershire and scrape the bottom.", "Return the roast with the herbs. Cover and bake 2 1/2 hours.", "Add the potatoes and carrots around it and bake 1 hour more until fork-tender."],
    k: "Slow cooker: after searing, cook everything on low 8–10 hours. Freezes 3 months in its juices." },

  "Turkey meatloaf with mashed potatoes": { y: "Serves 6", t: "1 hr 20 min",
    i: ["2 lb ground turkey", "3/4 cup breadcrumbs", "1/2 cup milk", "2 eggs", "1 small onion, grated", "2 cloves garlic, minced", "2 tbsp Worcestershire sauce", "1 tsp salt, 1/2 tsp pepper", "Glaze: 1/2 cup ketchup, 2 tbsp brown sugar, 1 tbsp vinegar", "Mash: 3 lb potatoes, 4 tbsp butter, 3/4 cup warm milk, salt"],
    s: ["Heat the oven to 375°F. Soak the breadcrumbs in the milk 5 minutes.", "Mix in the turkey, eggs, onion, garlic, Worcestershire, salt and pepper gently. Shape into a loaf on a lined sheet pan.", "Stir the glaze together and spread half on top. Bake 50 minutes, add the rest of the glaze and bake 10–15 more until 165°F inside.", "Meanwhile boil the peeled, cubed potatoes until tender, drain and mash with the butter, milk and salt.", "Rest the meatloaf 10 minutes before slicing."],
    k: "Freeze sliced meatloaf and mash in portions up to 3 months. Leftovers make great sandwiches." },

  "Stuffed peppers": { y: "Makes 6", t: "1 hr 10 min",
    i: ["6 bell peppers, tops cut off and seeded", "1 lb ground beef", "1 onion, diced", "2 cloves garlic", "1 can (14 oz) diced tomatoes", "1 cup tomato sauce", "1 1/2 cups cooked rice", "1 tsp Italian herbs", "1 1/2 cups shredded mozzarella or cheddar", "Salt and pepper"],
    s: ["Heat the oven to 375°F.", "Brown the beef with the onion, then add the garlic. Drain.", "Stir in the tomatoes, half the tomato sauce, the rice, herbs, 1 cup cheese, salt and pepper.", "Stand the peppers in a baking dish, fill them, and pour the rest of the sauce around them with 1/4 cup water.", "Cover and bake 40 minutes, then top with the remaining cheese and bake uncovered 10 minutes."],
    k: "Freezes 3 months. Reheat covered at 350°F for 30 minutes from thawed." },

  "Chicken and wild rice soup": { y: "Serves 6–8", t: "1 hr 15 min",
    i: ["1 cup wild rice blend", "4 tbsp butter", "1 onion, diced", "3 carrots, diced", "3 ribs celery, diced", "3 cloves garlic", "1/3 cup flour", "8 cups chicken broth", "1 1/2 lb boneless chicken", "1 tsp dried thyme", "1 cup heavy cream or half-and-half", "Salt and pepper"],
    s: ["Melt the butter in a big pot. Cook the onion, carrots and celery 8 minutes, then the garlic for 1.", "Stir in the flour for 1 minute, then slowly whisk in the broth.", "Add the rice, whole chicken and thyme. Simmer covered 40–45 minutes until the rice is tender.", "Lift out the chicken, shred it and return it. Stir in the cream and season."],
    k: "Freezes 3 months. Thicken or thin with broth when reheating." },

  "Shrimp tacos": { y: "Serves 4", t: "25 min",
    i: ["1 1/2 lb peeled, deveined shrimp", "1 tsp chili powder, 1 tsp cumin, 1/2 tsp garlic powder, 1/2 tsp salt", "1 tbsp oil", "12 corn tortillas", "3 cups shredded cabbage", "Lime crema: 1/2 cup sour cream, juice of 1 lime, pinch of salt", "Avocado, cilantro, lime wedges"],
    s: ["Toss the shrimp with the spices.", "Cook in the hot oil over medium-high 1–2 minutes a side until pink.", "Stir the crema together.", "Warm the tortillas and fill with cabbage, shrimp, crema, avocado and cilantro."],
    k: "Best made fresh. To bring, pack the seasoned raw shrimp (cold), toppings and tortillas so she can cook it in 5 minutes; or bring cooked shrimp to eat within a day." },

  "Fish tacos with cabbage slaw": { y: "Serves 4", t: "25 min",
    i: ["1 1/2 lb cod, tilapia or mahi-mahi", "1 tbsp oil", "1 tsp chili powder, 1 tsp cumin, 1/2 tsp garlic powder, 1/2 tsp salt", "12 corn tortillas", "Slaw: 3 cups shredded cabbage, 1/4 cup cilantro, juice of 1 lime, 1 tbsp olive oil, salt", "Avocado, salsa, lime wedges"],
    s: ["Heat the oven to 425°F. Lay the fish on an oiled sheet, brush with oil and sprinkle with the spices.", "Bake 10–12 minutes until it flakes easily.", "Toss the slaw ingredients together.", "Warm the tortillas, flake the fish into them and top with slaw, avocado and salsa."],
    k: "Pack fish, slaw and tortillas separately. Eat within 2 days." },

  "Pasta primavera": { y: "Serves 4–6", t: "30 min",
    i: ["1 lb penne or farfalle", "3 tbsp olive oil", "1 zucchini, sliced", "1 bell pepper, sliced", "1 cup cherry tomatoes, halved", "1 cup frozen peas", "3 cloves garlic, minced", "1 lemon", "3/4 cup grated parmesan", "Salt, pepper, basil"],
    s: ["Boil the pasta in salted water. Save 1 cup of pasta water before draining.", "Meanwhile cook the zucchini and pepper in the oil over medium-high 5 minutes. Add the tomatoes, peas and garlic for 3 minutes.", "Toss the pasta with the vegetables, lemon zest and juice, parmesan and enough pasta water to make it silky. Season and top with basil."],
    k: "Keeps 4 days. Reheat with a splash of water or eat cold like a pasta salad." },

  "Pesto chicken pasta": { y: "Serves 4–6", t: "30 min",
    i: ["1 lb pasta (penne, fusilli)", "1 1/2 lb chicken breast, in bite-size pieces", "1 tbsp olive oil", "1 cup basil pesto (with pine nuts)", "1 pint cherry tomatoes, halved", "1/2 cup grated parmesan", "Salt and pepper"],
    s: ["Boil the pasta. Save 1/2 cup pasta water before draining.", "Season the chicken and cook in the oil over medium-high until golden and cooked through, 6–8 minutes.", "Toss the pasta, chicken, tomatoes and pesto, adding pasta water to loosen. Top with parmesan."],
    k: "Keeps 4 days; good warm or cold. Pesto usually contains pine nuts and cheese, so check for nut allergies." },

  "Eggplant parmesan": { y: "Serves 6", t: "1 hr 30 min",
    i: ["2 large eggplants, sliced 1/2 inch thick", "Salt", "1 cup flour", "3 eggs, beaten", "2 cups Italian breadcrumbs", "1/2 cup grated parmesan", "Olive oil", "1 jar (24 oz) marinara", "3 cups shredded mozzarella", "Basil"],
    s: ["Salt the eggplant slices and let them sit 20 minutes; pat dry.", "Heat the oven to 425°F. Dredge each slice in flour, egg, then breadcrumbs mixed with half the parmesan.", "Lay on oiled sheet pans, drizzle with oil and bake 25 minutes, flipping halfway, until golden.", "Lower the oven to 375°F. In a 9x13 dish layer sauce, eggplant, mozzarella and parmesan; repeat, ending with sauce and cheese.", "Bake 25–30 minutes until bubbly. Rest 10 minutes."],
    k: "Freezes 3 months. Bake from thawed covered at 375°F for 30 minutes." },

  "Chicken parmesan": { y: "Serves 4", t: "45 min",
    i: ["2 large chicken breasts, halved horizontally into 4 cutlets", "1/2 cup flour", "2 eggs, beaten", "1 1/2 cups panko or Italian breadcrumbs", "1/2 cup grated parmesan", "Oil for frying", "2 cups marinara", "1 1/2 cups shredded mozzarella", "1 lb spaghetti", "Salt and pepper"],
    s: ["Heat the oven to 425°F. Season the cutlets and dredge in flour, egg, then crumbs mixed with parmesan.", "Fry in 1/4 inch of oil over medium-high 3 minutes a side until golden.", "Put them in a baking dish, spoon marinara over each and top with mozzarella.", "Bake 12–15 minutes until the cheese bubbles and the chicken is 165°F.", "Serve with spaghetti and extra sauce."],
    k: "Freezes 2 months. Reheat in the oven (375°F, 20 minutes) to keep it crisp." },

  "Stuffed sweet potatoes": { y: "Serves 4", t: "1 hr",
    i: ["4 sweet potatoes", "1 can black beans, rinsed", "1 cup corn", "1 tsp cumin", "1/2 tsp chili powder", "1 cup salsa", "Toppings: avocado, cilantro, lime, plain yogurt or sour cream (optional)", "Salt"],
    s: ["Heat the oven to 400°F. Prick the sweet potatoes and bake on a lined pan 45–55 minutes until very soft.", "Warm the beans and corn with the spices and a pinch of salt.", "Split the potatoes and fill with the bean mix and salsa. Add toppings."],
    k: "Bring baked potatoes and the filling in separate containers. Reheat a potato 2 minutes in the microwave." },

  "Tofu stir-fry with peanut sauce": { y: "Serves 4", t: "35 min",
    i: ["1 block (14 oz) extra-firm tofu, pressed and cubed", "2 tbsp cornstarch", "3 tbsp oil", "1 head broccoli, in florets", "1 bell pepper, sliced", "Peanut sauce: 1/3 cup peanut butter, 3 tbsp soy sauce, 2 tbsp maple syrup, 2 tbsp rice vinegar, 1 garlic clove grated, 1 tsp ginger, 1/3 cup hot water", "1 1/2 cups rice", "Scallions, chopped peanuts"],
    s: ["Start the rice. Whisk the sauce until smooth.", "Toss the tofu with the cornstarch and a pinch of salt. Fry in 2 tbsp oil over medium-high, turning, until crisp on all sides, 10 minutes. Set aside.", "Add the rest of the oil, the broccoli, pepper and 3 tbsp water. Cover and cook 4 minutes.", "Return the tofu, pour in the sauce and toss until coated. Top with scallions and peanuts."],
    k: "Keeps 4 days. The tofu softens in the fridge but still tastes great." },

  "Taco night kit": { y: "Serves 4–6", t: "25 min",
    i: ["2 lb ground beef", "2 packets taco seasoning (or 2 tbsp chili powder, 2 tsp cumin, 1 tsp each garlic powder, onion powder, paprika, salt)", "2/3 cup water", "12 hard taco shells and/or 8 soft tortillas", "2 cups shredded cheddar", "Shredded lettuce, diced tomatoes, sour cream, salsa", "Lime, cilantro"],
    s: ["Brown the beef and drain.", "Stir in the seasoning and water and simmer until thick, 5 minutes.", "Pack the beef in a container, and each topping in its own container."],
    k: "She warms the beef and the shells (350°F for 5 minutes) and everyone builds their own. Seasoned beef freezes 3 months." },

  "Chicken fajitas": { y: "Serves 4", t: "30 min",
    i: ["1 1/2 lb chicken breasts or thighs, sliced", "3 bell peppers, sliced", "1 onion, sliced", "3 tbsp oil", "Seasoning: 2 tsp chili powder, 1 tsp cumin, 1 tsp paprika, 1/2 tsp garlic powder, 1 tsp salt", "1 lime", "8 flour tortillas", "Salsa, guacamole; sour cream and cheese (optional)"],
    s: ["Toss the chicken with half the oil and seasoning.", "Cook in a hot skillet 5–7 minutes until cooked through. Set aside.", "Add the rest of the oil, the peppers, onion and seasoning. Cook 6–8 minutes until soft with charred edges.", "Return the chicken, squeeze in the lime and serve with warm tortillas and toppings."],
    k: "Pack the filling, tortillas and toppings separately. Filling keeps 4 days." },

  "Moroccan chickpea stew": { y: "Serves 6", t: "50 min",
    i: ["2 tbsp olive oil", "1 onion, diced", "3 cloves garlic", "1 tbsp grated ginger", "2 tsp cumin, 1 tsp cinnamon, 1 tsp paprika, 1/2 tsp turmeric", "2 sweet potatoes, cubed", "1 can (28 oz) diced tomatoes", "2 cans chickpeas, rinsed", "1/2 cup dried apricots, chopped", "3 cups vegetable broth", "2 handfuls spinach", "Lemon, cilantro, salt", "Rice or quinoa to serve (or couscous, which has wheat)"],
    s: ["Heat the oil and cook the onion 6 minutes. Add the garlic, ginger and spices for 1 minute.", "Add the sweet potatoes, tomatoes, chickpeas, apricots and broth. Simmer 25–30 minutes until the sweet potatoes are tender.", "Stir in the spinach, a squeeze of lemon and salt. Top with cilantro."],
    k: "Vegan. Freezes 3 months." },

  "Seaweed soup (miyeok-guk)": { y: "Serves 4", t: "45 min",
    i: ["1 oz (about 1 cup) dried miyeok (wakame) seaweed", "8 oz beef brisket or sirloin, thinly sliced", "1 tbsp sesame oil", "3 cloves garlic, minced", "2 tbsp soy sauce (Korean soup soy sauce if you can find it; tamari for gluten-free)", "8 cups water", "Salt", "Rice to serve"],
    s: ["Soak the seaweed in cold water 20 minutes until soft. Drain, squeeze and cut into bite-size pieces.", "Heat the sesame oil in a pot and cook the beef and garlic 2–3 minutes.", "Add the seaweed and 1 tbsp soy sauce and stir 2 minutes.", "Add the water, bring to a boil, then simmer 20–30 minutes.", "Season with the rest of the soy sauce and salt."],
    k: "Traditionally eaten every day for weeks after birth in Korea. Keeps 4 days, freezes 2 months. Serve with rice." },

  "Sesame oil ginger chicken": { y: "Serves 4", t: "45 min",
    i: ["2 lb bone-in chicken pieces (thighs and drumsticks), chopped in chunks", "1/4 cup toasted sesame oil", "1 large piece ginger (4 inches), thinly sliced", "1 cup Shaoxing rice wine (or 1/2 cup wine and 1/2 cup water, or all broth)", "1 cup water or chicken broth", "1 tsp sugar", "Salt", "Rice to serve"],
    s: ["Heat the sesame oil over medium-low. Fry the ginger slowly until the edges curl and turn golden, about 5 minutes.", "Turn up the heat, add the chicken and brown it 5 minutes.", "Add the rice wine, water and sugar. Cover and simmer 25 minutes until the chicken is tender.", "Uncover and simmer a few minutes to reduce the sauce. Season with salt."],
    k: "A classic Taiwanese and Chinese postpartum dish. Simmering cooks off most of the alcohol, but if she'd rather avoid it completely use broth. Keeps 4 days." },

  "Pozole rojo": { y: "Serves 8", t: "2 hr 30 min",
    i: ["3 lb boneless pork shoulder, in 2-inch chunks", "1 onion, halved", "6 cloves garlic", "2 bay leaves", "1 tbsp salt", "3 dried guajillo chiles and 2 ancho chiles, stemmed and seeded", "1 tsp oregano, 1 tsp cumin", "2 cans (25 oz) white hominy, drained", "To serve: shredded cabbage, sliced radishes, lime, diced onion, tortilla chips"],
    s: ["Simmer the pork in 12 cups of water with the onion, 4 garlic cloves, bay leaves and salt, skimming the foam, 1 1/2 hours.", "Meanwhile soak the chiles in hot water 20 minutes. Blend with 2 garlic cloves, oregano, cumin and 1 cup of soaking water until smooth. Strain.", "Stir the chile sauce and hominy into the pot and simmer 30–45 minutes more until the pork is very tender.", "Shred the pork a little in the pot. Season."],
    k: "Pack the garnishes separately. Freezes 3 months." },

  "Jambalaya": { y: "Serves 6–8", t: "1 hr",
    i: ["2 tbsp oil", "12 oz andouille sausage, sliced", "1 lb boneless chicken thighs, in pieces", "1 onion, 1 bell pepper, 2 ribs celery, diced", "3 cloves garlic", "2 tsp Cajun seasoning (less for mild)", "1 can (14 oz) diced tomatoes", "1 1/2 cups long-grain rice", "3 cups chicken broth", "1 lb peeled shrimp", "Scallions, hot sauce"],
    s: ["Brown the sausage in the oil, then the chicken. Set aside.", "Cook the onion, pepper and celery 6 minutes. Add the garlic and Cajun seasoning.", "Add the tomatoes, rice, broth, sausage and chicken. Bring to a boil, cover and simmer on low 20 minutes.", "Lay the shrimp on top, cover and cook 5–8 minutes more until pink and the rice is tender. Stir and top with scallions."],
    k: "Keeps 3 days. Freezes 2 months (the shrimp gets a little firmer). Leave the shrimp out if shellfish is a concern." },

  "Sheet-pan sausage, peppers and potatoes": { y: "Serves 4", t: "45 min",
    i: ["1 1/2 lb Italian sausage links, cut in chunks", "1 1/2 lb baby potatoes, halved", "3 bell peppers, in strips", "1 onion, in wedges", "3 tbsp olive oil", "1 tsp Italian herbs", "1 tsp garlic powder", "Salt and pepper"],
    s: ["Heat the oven to 425°F.", "Toss the potatoes with half the oil, salt and pepper and roast 15 minutes.", "Add the sausage, peppers and onion tossed with the rest of the oil and seasonings.", "Roast 25 minutes more, stirring once, until the sausage is browned and cooked through."],
    k: "Keeps 4 days. Reheat at 400°F for 10 minutes to crisp it back up." },

  "Mushroom risotto": { y: "Serves 4", t: "45 min",
    i: ["6 cups vegetable or chicken broth, kept warm", "4 tbsp butter", "1 tbsp olive oil", "1 lb mushrooms, sliced", "1 shallot or small onion, minced", "2 cloves garlic", "1 1/2 cups arborio rice", "1/2 cup white wine (optional)", "3/4 cup grated parmesan", "Salt, pepper, parsley"],
    s: ["Brown the mushrooms in the oil and 1 tbsp butter over medium-high, 8 minutes. Season and set aside.", "In the same pot melt 1 tbsp butter and cook the shallot 3 minutes, then the garlic.", "Add the rice and stir 2 minutes. Add the wine and stir until absorbed.", "Add the warm broth a ladle at a time, stirring often and waiting until each is absorbed, about 20 minutes, until creamy and tender.", "Stir in the mushrooms, the rest of the butter and the parmesan. Season."],
    k: "Risotto thickens as it sits; reheat with a splash of broth. Leftovers can be rolled into balls and pan-fried." },

  "Pierogi with onions and sour cream": { y: "Serves 4", t: "30 min",
    i: ["2 boxes (16 oz) frozen potato-cheese pierogi", "4 tbsp butter", "2 onions, thinly sliced", "Sour cream", "Chives or dill", "Salt and pepper"],
    s: ["Melt 2 tbsp butter in a large skillet and cook the onions slowly over medium-low 15–20 minutes until golden and sweet. Set aside.", "Boil the pierogi 3–4 minutes until they float. Drain.", "Melt the rest of the butter in the skillet and pan-fry the pierogi 2–3 minutes a side until golden.", "Top with the onions, sour cream and chives."],
    k: "Bring a box of frozen pierogi with the caramelized onions (they keep a week) and sour cream so she can make it fresh in 10 minutes." },

  "Chicken and dumplings": { y: "Serves 6", t: "1 hr",
    i: ["4 tbsp butter", "1 onion, diced", "3 carrots, sliced", "3 ribs celery, sliced", "1/3 cup flour", "6 cups chicken broth", "3 cups cooked chicken, shredded", "1 tsp dried thyme", "1/2 cup milk or cream", "Dumplings: 2 cups flour, 1 tbsp baking powder, 1 tsp salt, 4 tbsp cold butter, 3/4 cup milk"],
    s: ["Melt the butter in a Dutch oven and cook the vegetables 8 minutes. Stir in the flour for 1 minute.", "Slowly whisk in the broth. Add the chicken and thyme and simmer 10 minutes. Stir in the milk.", "For the dumplings, mix the dry ingredients, cut in the butter, then stir in the milk until just combined.", "Drop spoonfuls onto the simmering stew. Cover and cook 15 minutes without lifting the lid, until the dumplings are fluffy."],
    k: "Best within 3 days. Freezing works but the dumplings get denser." },

  "Homemade pizza night": { y: "Makes 2 pizzas", t: "35 min",
    i: ["2 lb pizza dough (store-bought or from a pizzeria)", "1 cup pizza sauce", "3 cups shredded mozzarella", "Toppings: pepperoni, cooked sausage, peppers, mushrooms, olives", "Olive oil, flour or cornmeal for the pan"],
    s: ["Heat the oven to 475°F. Let the dough sit at room temperature 30 minutes.", "Stretch each ball on an oiled, cornmeal-dusted sheet pan.", "Spread the sauce, add cheese and toppings.", "Bake 12–15 minutes until the crust is browned and the cheese bubbles."],
    k: "Bring baked pizzas, or a kit: dough, sauce, cheese and toppings with these directions. Baked slices freeze; reheat in a skillet with a lid." },

  // ---------- Quick and flavorful: breakfast ----------
  "Jammy eggs with buttered toast soldiers": { y: "Serves 2", t: "10 min",
    i: ["4 eggs", "4 slices good bread", "Butter", "Flaky salt", "Everything bagel seasoning"],
    s: ["Bring a pot of water to a boil. Lower in the eggs straight from the fridge and cook 6 1/2 minutes.", "Move them to ice water for 2 minutes, then peel.", "Toast and butter the bread and cut it into strips.", "Halve the eggs, sprinkle with salt and seasoning, and dip the toast into the yolks."],
    k: "Make a batch of jammy eggs (peeled) and bring them in a container: they keep 4 days and she can eat them on toast, rice or ramen." },

  "Ham and cheese breakfast sliders": { y: "Makes 12", t: "30 min",
    i: ["1 package (12) Hawaiian sweet rolls", "8 eggs, scrambled soft", "8 oz sliced ham", "6 slices swiss cheese", "Butter topping: 4 tbsp melted butter, 1 tbsp dijon, 1 tbsp honey, 1 tsp poppy or sesame seeds"],
    s: ["Heat the oven to 350°F.", "Slice the rolls in half as one slab without separating them. Put the bottoms in a baking dish.", "Layer the ham, eggs and swiss, then the roll tops.", "Whisk the butter topping and brush it over. Cover with foil and bake 15 minutes, then uncover 5 minutes until golden."],
    k: "Freeze the assembled sliders wrapped in foil; bake from frozen covered at 350°F for 30 minutes." },

  "Sheet-pan blueberry pancakes": { y: "Serves 6", t: "25 min",
    i: ["2 cups flour", "2 tbsp sugar", "1 tbsp baking powder", "1/2 tsp salt", "2 eggs", "1 3/4 cups milk", "4 tbsp melted butter, plus more for the pan", "1 tsp vanilla", "1 1/2 cups blueberries", "Maple syrup"],
    s: ["Heat the oven to 425°F. Butter a rimmed half sheet pan (18x13) well.", "Whisk the dry ingredients. Whisk the eggs, milk, butter and vanilla, then stir into the dry until just combined.", "Spread in the pan and scatter the blueberries on top.", "Bake 15–18 minutes until golden and springy. Cut into squares."],
    k: "Freeze squares with parchment between them; reheat in the toaster or microwave." },

  "One-bowl banana bread": { y: "Makes 1 loaf", t: "1 hr 10 min",
    i: ["3 very ripe bananas", "1/3 cup melted butter", "3/4 cup brown sugar", "1 egg", "1 tsp vanilla", "1 tsp baking soda", "1 tsp cinnamon", "1/4 tsp salt", "1 1/2 cups flour"],
    s: ["Heat the oven to 350°F and butter a 9x5 loaf pan.", "Mash the bananas in a big bowl. Stir in the butter, sugar, egg and vanilla.", "Sprinkle in the baking soda, cinnamon and salt, then fold in the flour until just combined.", "Bake 55–65 minutes until a toothpick comes out clean. Cool 10 minutes in the pan."],
    k: "Slice before freezing so she can pull out one piece at a time. Keeps 4 days wrapped on the counter." },

  "Pumpkin chocolate chip muffins": { y: "Makes 12", t: "35 min",
    i: ["1 can (15 oz) pumpkin puree", "2 eggs", "1/2 cup oil or melted butter", "3/4 cup brown sugar", "1 tsp vanilla", "1 3/4 cups flour", "1 tsp baking soda", "2 tsp cinnamon (or pumpkin pie spice)", "1/2 tsp salt", "1 cup chocolate chips"],
    s: ["Heat the oven to 375°F and line a muffin tin.", "Whisk the pumpkin, eggs, oil, sugar and vanilla.", "Stir in the flour, baking soda, spice and salt until just combined. Fold in the chips.", "Fill the cups and bake 20–22 minutes until a toothpick comes out clean."],
    k: "Freeze cooled muffins in a bag up to 3 months." },

  "Egg and cheese breakfast tacos": { y: "Serves 4", t: "15 min",
    i: ["8 eggs", "1 tbsp butter", "1 cup shredded cheddar", "8 corn tortillas", "Salsa", "Avocado, cilantro (optional)", "Salt and pepper"],
    s: ["Whisk the eggs with salt and pepper.", "Melt the butter in a nonstick pan over medium-low and scramble the eggs slowly until soft. Fold in the cheese.", "Warm the tortillas in a dry skillet or wrapped in a damp towel in the microwave.", "Fill with eggs and top with salsa and avocado."],
    k: "To bring: wrap filled tacos in foil and keep warm, or pack the eggs and tortillas separately to reheat. Best eaten the same day." },

  "Chorizo and potato breakfast skillet": { y: "Serves 4", t: "30 min",
    i: ["12 oz fresh Mexican chorizo, casings removed", "1 1/2 lb potatoes, diced small", "1 onion, diced", "1 tbsp oil", "4 eggs", "Cilantro, salsa, tortillas"],
    s: ["Cook the chorizo in a large skillet, breaking it up, until browned, 6–8 minutes. Set aside, leaving the fat.", "Add the oil, potatoes and onion with a pinch of salt. Cover and cook 8 minutes, then uncover and cook until crisp, 8 more.", "Stir the chorizo back in.", "Make wells, crack in the eggs, cover and cook until the whites set. Top with cilantro."],
    k: "The hash reheats well in a skillet; pack eggs separately to fry fresh if bringing it." },

  "Biscuits and sausage gravy": { y: "Serves 4–6", t: "25 min",
    i: ["1 can (16 oz) large refrigerated biscuits (or frozen)", "1 lb breakfast pork sausage", "1/4 cup flour", "3 cups milk", "1/2 tsp black pepper (more to taste)", "Salt"],
    s: ["Bake the biscuits according to the package.", "Brown the sausage in a large skillet, breaking it into small pieces. Don't drain.", "Sprinkle the flour over and stir 1 minute.", "Slowly pour in the milk, stirring, and simmer until thick, 5–7 minutes. Season with plenty of pepper and salt.", "Split the biscuits and spoon gravy over."],
    k: "Pack biscuits and gravy separately. Gravy keeps 3 days; reheat with a splash of milk. Gravy freezes 2 months." },

  "Strawberry cream cheese French toast roll-ups": { y: "Makes 12", t: "25 min",
    i: ["12 slices soft white bread, crusts removed", "6 oz cream cheese, softened", "1 cup strawberries, finely diced", "2 eggs", "3 tbsp milk", "1/3 cup sugar mixed with 1 tsp cinnamon", "Butter for the pan"],
    s: ["Flatten each slice with a rolling pin.", "Spread with cream cheese, sprinkle with strawberries and roll up tightly.", "Whisk the eggs and milk. Dip each roll quickly.", "Cook in butter over medium, turning, until golden on all sides, 3–4 minutes.", "Roll in cinnamon sugar while warm."],
    k: "Best warm. Reheat in a toaster oven or 350°F oven for 5–8 minutes." },

  "Cottage cheese and tomato toast": { y: "Serves 2", t: "5 min",
    i: ["2 thick slices sourdough or whole-grain bread", "1 cup cottage cheese", "1 large ripe tomato, sliced (or cherry tomatoes, halved)", "Good olive oil", "Flaky salt and black pepper", "Basil or everything seasoning (optional)"],
    s: ["Toast the bread.", "Spread thickly with cottage cheese.", "Top with tomato, drizzle with olive oil and season well with salt and pepper."],
    k: "Make it at her house, or bring the bread, a tub of cottage cheese and tomatoes so she can make it any time." },

  "Sardines on buttered toast with lemon": { y: "Serves 2", t: "5 min",
    i: ["2 tins (about 4 oz) sardines in olive oil", "2 slices sourdough", "Butter", "1 lemon", "Parsley, flaky salt, black pepper, chili flakes (optional)"],
    s: ["Toast the sourdough and butter it generously.", "Lay the sardines on top and drizzle with a little of their oil.", "Squeeze lemon over and top with parsley, salt and pepper."],
    k: "Sardines are low in mercury and high in omega-3s. Bring a few tins, a loaf and lemons as a pantry gift." },

  "Apple pie overnight oats": { y: "Makes 4 jars", t: "10 min + overnight",
    i: ["2 cups old-fashioned oats", "2 cups milk", "1/2 cup plain yogurt (optional)", "2 apples, grated", "2 tbsp brown sugar or maple syrup", "1 1/2 tsp cinnamon", "1/2 tsp vanilla", "Pinch of salt", "Chopped walnuts or pecans to top (optional)"],
    s: ["Stir everything except the nuts together.", "Divide into 4 jars, cover and refrigerate at least 6 hours.", "Top with nuts before eating."],
    k: "Keeps 4 days. Can be warmed in the microwave if she wants it hot." },

  "Peanut butter chocolate overnight oats": { y: "Makes 4 jars", t: "10 min + overnight",
    i: ["2 cups old-fashioned oats", "2 1/4 cups milk", "1/3 cup peanut butter", "3 tbsp cocoa powder", "3 tbsp maple syrup", "2 tbsp chia seeds", "1/2 tsp vanilla", "Pinch of salt", "Sliced banana to top"],
    s: ["Whisk the milk, peanut butter, cocoa, maple syrup, vanilla and salt until smooth.", "Stir in the oats and chia.", "Divide into jars and refrigerate at least 6 hours. Top with banana."],
    k: "Keeps 4 days." },

  "Strawberry banana yogurt smoothies": { y: "Makes 4 bottles", t: "10 min",
    i: ["3 cups strawberries (fresh or frozen)", "2 bananas", "1 1/2 cups plain or vanilla yogurt", "1 1/2 cups milk", "2 tbsp honey"],
    s: ["Blend everything until smooth, adding more milk if too thick.", "Pour into bottles or jars with lids and refrigerate."],
    k: "Keeps 2 days in the fridge; shake before drinking. Or freeze in jars and thaw overnight." },

  "Mango lassi smoothies": { y: "Makes 4 bottles", t: "10 min",
    i: ["3 cups mango chunks (frozen works) or 1 1/2 cups canned mango pulp", "2 cups plain yogurt", "1 cup milk", "2 tbsp honey or sugar", "1/4 tsp ground cardamom"],
    s: ["Blend everything until smooth.", "Taste and add more honey if needed. Pour into bottles and chill."],
    k: "Keeps 2 days in the fridge; shake before drinking." },

  "Cheesy grits with a fried egg": { y: "Serves 4", t: "25 min",
    i: ["1 cup quick or old-fashioned grits", "2 cups milk and 2 cups water", "1 tsp salt", "1 1/2 cups shredded sharp cheddar", "3 tbsp butter", "4 eggs", "Pepper, scallions, hot sauce"],
    s: ["Bring the milk, water and salt to a simmer. Whisk in the grits slowly.", "Cook on low, stirring often, until thick and creamy: 5–7 minutes for quick grits, 20 for old-fashioned.", "Stir in the cheese and 2 tbsp butter.", "Fry the eggs in the rest of the butter until the whites set but the yolks run. Serve on top of the grits."],
    k: "Grits firm up when cold; reheat with a splash of milk, whisking. Fry the eggs fresh." },

  "Hash brown egg nests": { y: "Makes 12", t: "45 min",
    i: ["4 cups frozen shredded hash browns, thawed and squeezed dry", "3 tbsp melted butter", "1/2 tsp salt", "12 eggs", "1 cup shredded cheddar", "Pepper, chives"],
    s: ["Heat the oven to 425°F and grease a 12-cup muffin tin well.", "Toss the hash browns with the butter and salt. Press into the cups, up the sides, to make nests.", "Bake 20 minutes until the edges are golden.", "Sprinkle in cheese, crack an egg into each, and season.", "Lower to 350°F and bake 12–15 minutes until the whites are set."],
    k: "Keeps 4 days; freezes 2 months. Reheat in the microwave 45–60 seconds or oven at 350°F for 10 minutes." },

  "Warm coconut rice pudding": { y: "Serves 4–6", t: "40 min",
    i: ["3/4 cup jasmine or arborio rice", "1 can (13.5 oz) coconut milk", "2 cups water or milk", "1/4 cup maple syrup", "1/2 tsp ground cardamom", "1/2 tsp cinnamon", "Pinch of salt", "1/2 tsp vanilla", "Mango or toasted coconut to top"],
    s: ["Put the rice, coconut milk, water, maple syrup, spices and salt in a saucepan. Bring to a simmer.", "Cook on low, stirring often, 25–30 minutes until the rice is very soft and creamy.", "Stir in the vanilla. Serve warm with fruit."],
    k: "Thickens in the fridge; warm with a splash of milk. Keeps 4 days." },

  "Honey butter cornbread muffins": { y: "Makes 12", t: "30 min",
    i: ["1 cup cornmeal", "1 cup flour", "1 tbsp baking powder", "1/2 tsp salt", "1/4 cup sugar", "1 cup milk", "2 eggs", "1/3 cup melted butter", "1/4 cup honey", "Honey butter: 4 tbsp soft butter mixed with 2 tbsp honey"],
    s: ["Heat the oven to 400°F and grease or line a muffin tin.", "Whisk the dry ingredients. Whisk the milk, eggs, butter and honey, then stir into the dry until just combined.", "Fill the cups and bake 15–17 minutes until golden.", "Brush or serve with the honey butter."],
    k: "Freeze cooled muffins up to 3 months. Great with any soup or chili on the menu." },

  "Ricotta toast with honey and berries": { y: "Serves 2", t: "5 min",
    i: ["4 slices good bread", "1 cup whole-milk ricotta", "Honey", "1 cup berries", "Pinch of flaky salt", "Lemon zest (optional)"],
    s: ["Stir the ricotta with a pinch of salt and a little lemon zest until fluffy.", "Toast the bread and spread thickly with ricotta.", "Top with berries and a drizzle of warm honey."],
    k: "Bring the ricotta, berries, honey and bread so she can make it in minutes." },

  "Warm apple compote over yogurt": { y: "Makes 4", t: "20 min",
    i: ["4 apples, peeled and diced", "2 tbsp butter (or water)", "2 tbsp maple syrup", "1 tsp cinnamon", "Pinch of salt", "1/4 cup water", "3 cups full-fat yogurt", "Granola or nuts (optional)"],
    s: ["Put the apples, butter, maple syrup, cinnamon, salt and water in a saucepan.", "Cover and cook over medium-low 10–15 minutes, stirring now and then, until soft.", "Spoon warm over yogurt."],
    k: "The compote keeps a week in the fridge and freezes well. She warms a scoop for 30 seconds." },

  "Huevos rancheros": { y: "Serves 4", t: "25 min",
    i: ["8 corn tortillas", "Oil", "1 can black or pinto beans, warmed with a pinch of cumin", "8 eggs", "1 1/2 cups salsa or ranchero sauce, warmed", "1/2 cup crumbled cotija or feta", "Avocado, cilantro"],
    s: ["Crisp the tortillas in a little oil in a skillet, 1 minute a side.", "Fry the eggs in the same pan until the whites set.", "Put 2 tortillas on each plate, spread with beans, top with 2 eggs, warm salsa, cheese, avocado and cilantro."],
    k: "Bring the beans and salsa in containers with tortillas and eggs; it comes together in 10 minutes at her house." },

  "Egg drop soup": { y: "Serves 4", t: "15 min",
    i: ["6 cups chicken broth", "3 slices ginger", "1/2 tsp salt", "2 tbsp cornstarch mixed with 3 tbsp water", "4 eggs, beaten", "3 scallions, sliced", "1 tsp sesame oil", "White pepper, salt"],
    s: ["Simmer the broth with the ginger 5 minutes. Remove the ginger.", "Stir in the cornstarch mix and simmer until slightly thick.", "Stir the soup in a circle and slowly pour in the eggs in a thin stream; they'll set into ribbons.", "Turn off the heat, add the scallions, sesame oil and white pepper. Season."],
    k: "Keeps 3 days. Reheat gently. Bring it in a thermos if she wants it right away." },

  "Maple turkey sausage patties": { y: "Makes 12", t: "25 min",
    i: ["2 lb ground turkey", "2 tbsp maple syrup", "1 1/2 tsp dried sage", "1 tsp salt", "1/2 tsp pepper", "1/2 tsp garlic powder", "1/4 tsp red pepper flakes (optional)", "Oil for the pan"],
    s: ["Mix everything gently and shape into 12 thin patties.", "Cook in a lightly oiled skillet over medium 4–5 minutes a side until 165°F inside."],
    k: "Freeze cooked patties up to 3 months. Microwave 60 seconds or warm in a skillet. You can also freeze them raw between parchment." },

  "Pumpkin spice chia pudding": { y: "Makes 4 jars", t: "10 min + 4 hr",
    i: ["2 cups milk", "3/4 cup pumpkin puree", "1/2 cup chia seeds", "3 tbsp maple syrup", "1 1/2 tsp pumpkin pie spice (or cinnamon)", "1/2 tsp vanilla", "Pinch of salt", "Whipped cream or yogurt and pecans to top (optional)"],
    s: ["Whisk everything together until smooth.", "Wait 10 minutes and whisk again.", "Divide into jars and chill at least 4 hours."],
    k: "Keeps 4 days in the fridge." },

  "Soft scrambled eggs with smoked salmon": { y: "Serves 2", t: "10 min",
    i: ["5 eggs", "2 tbsp cream cheese, in small pieces", "1 tbsp butter", "3 oz smoked salmon, torn", "Chives", "Pepper; toast to serve"],
    s: ["Whisk the eggs with a pinch of salt.", "Melt the butter over low heat, add the eggs and stir slowly and constantly until creamy and just set, 4–5 minutes.", "Take off the heat and fold in the cream cheese and salmon. Top with chives and pepper."],
    k: "Best made fresh at her house. Bring the salmon, cream cheese, chives and a dozen eggs." },

  // ---------- Quick and flavorful: lunch ----------
  "Rotisserie chicken BLT wraps": { y: "Makes 4", t: "20 min",
    i: ["1 rotisserie chicken, shredded (about 3 cups)", "8 slices bacon, cooked crisp", "4 large flour tortillas", "Mayonnaise", "Romaine or iceberg lettuce", "2 tomatoes, sliced", "Salt and pepper"],
    s: ["Spread each tortilla with mayo.", "Layer lettuce, chicken, bacon and tomato; season.", "Fold in the sides, roll tightly and cut in half."],
    k: "Wrap in foil. Best within 1 day; pack the tomato separately if making ahead." },

  "Greek chicken pitas with tzatziki": { y: "Serves 4", t: "20 min",
    i: ["1 rotisserie chicken, shredded", "1 tsp dried oregano", "1 lemon", "4 pitas", "Tzatziki: 1 cup Greek yogurt, 1/2 cucumber grated and squeezed, 1 garlic clove grated, dill, lemon juice, salt", "1 cucumber, diced", "1 tomato, diced", "1/2 cup crumbled feta", "Red onion (optional)"],
    s: ["Toss the chicken with oregano, a squeeze of lemon and salt.", "Stir the tzatziki together.", "Warm the pitas and fill with chicken, cucumber, tomato, feta and tzatziki."],
    k: "Pack everything separately so the pitas stay soft but not soggy. Keeps 3 days." },

  "Buffalo chicken wraps": { y: "Makes 4", t: "20 min",
    i: ["3 cups cooked chicken, shredded (rotisserie works)", "1/3 cup buffalo sauce", "4 large flour tortillas", "1/2 cup ranch dressing", "2 cups chopped romaine", "1 rib celery, diced", "1/2 cup shredded cheddar or blue cheese crumbles"],
    s: ["Toss the chicken with the buffalo sauce.", "Spread ranch on each tortilla, add lettuce, chicken, celery and cheese.", "Roll tightly and cut in half."],
    k: "Pack the buffalo chicken separately if making ahead; it keeps 4 days." },

  "Tomato soup and grilled cheese": { y: "Serves 4", t: "35 min",
    i: ["2 tbsp butter", "1 onion, diced", "3 cloves garlic", "2 cans (28 oz) whole or crushed tomatoes", "2 cups chicken or vegetable broth", "1 tsp sugar", "1/2 cup heavy cream", "Salt, pepper, basil", "Grilled cheese: 8 slices bread, butter, 8 slices cheddar"],
    s: ["Melt the butter and cook the onion 6 minutes, then the garlic for 1.", "Add the tomatoes, broth and sugar. Simmer 15 minutes.", "Blend until smooth, stir in the cream and season.", "Butter the outside of the bread, fill with cheddar and cook in a skillet over medium 3 minutes a side until golden."],
    k: "Soup freezes 3 months. Bring the sandwiches assembled but uncooked so she can crisp them fresh." },

  "Creamy sausage tortellini soup": { y: "Serves 6", t: "35 min",
    i: ["1 lb Italian sausage, casings removed", "1 onion, diced", "3 cloves garlic", "1 can (14 oz) diced tomatoes", "6 cups chicken broth", "1 tsp Italian herbs", "1 package (9–10 oz) cheese tortellini", "3 cups baby spinach", "3/4 cup heavy cream", "Parmesan"],
    s: ["Brown the sausage in a big pot, breaking it up. Add the onion for 5 minutes, then the garlic.", "Add the tomatoes, broth and herbs and simmer 10 minutes.", "Add the tortellini and cook according to the package.", "Stir in the spinach and cream until the spinach wilts. Season and top with parmesan."],
    k: "To freeze, leave out the tortellini and add fresh when reheating." },

  "Chicken tortilla soup": { y: "Serves 6", t: "40 min",
    i: ["1 tbsp oil", "1 onion, diced", "3 cloves garlic", "1 jalapeño, minced (optional)", "2 tsp cumin, 1 tsp chili powder", "1 can (14 oz) diced tomatoes", "6 cups chicken broth", "1 1/2 lb chicken breasts", "1 can black beans, rinsed", "1 cup corn", "1 lime", "Toppings: tortilla chips, avocado, cilantro; cheese and sour cream (optional)"],
    s: ["Cook the onion in the oil 5 minutes. Add the garlic, jalapeño and spices for 1 minute.", "Add the tomatoes, broth and chicken. Simmer 20 minutes.", "Shred the chicken and return it with the beans and corn. Simmer 5 minutes.", "Add lime juice and salt."],
    k: "Pack toppings separately. Freezes 3 months." },

  "Potato, sausage and kale soup": { y: "Serves 6", t: "40 min",
    i: ["1 lb Italian sausage, casings removed", "1 onion, diced", "3 cloves garlic", "6 cups chicken broth", "1 1/2 lb potatoes, diced", "1 bunch kale, stems removed, chopped", "3/4 cup heavy cream", "Red pepper flakes, salt, pepper"],
    s: ["Brown the sausage in a big pot. Add the onion for 5 minutes, then the garlic.", "Add the broth and potatoes and simmer 15 minutes until tender.", "Stir in the kale and cook 5 minutes.", "Stir in the cream, season, and add a pinch of red pepper flakes if she likes heat."],
    k: "Freezes 3 months (potatoes get a little softer)." },

  "Broccoli cheddar soup": { y: "Serves 6", t: "40 min",
    i: ["4 tbsp butter", "1 onion, diced", "2 carrots, grated", "1/4 cup flour", "3 cups chicken or vegetable broth", "2 cups milk", "1 large head broccoli, chopped small", "3 cups shredded sharp cheddar", "Salt, pepper, pinch of nutmeg"],
    s: ["Melt the butter and cook the onion 5 minutes. Stir in the flour for 1 minute.", "Slowly whisk in the broth and milk. Add the broccoli and carrots.", "Simmer 15–20 minutes until the broccoli is tender. Blend some of it if you like it smoother.", "Turn the heat to low and stir in the cheese a handful at a time until melted. Season."],
    k: "Freezes 2 months; reheat gently without boiling so the cheese stays smooth." },

  "Italian wedding soup": { y: "Serves 6", t: "45 min",
    i: ["Meatballs: 1 lb ground beef, 1/2 cup breadcrumbs, 1 egg, 1/3 cup grated parmesan, 1 garlic clove, salt", "1 tbsp olive oil", "1 onion, 2 carrots, 2 ribs celery, diced", "10 cups chicken broth", "3/4 cup small pasta (acini di pepe or orzo)", "4 cups spinach", "Parmesan to serve"],
    s: ["Mix the meatball ingredients and roll into small 3/4-inch balls.", "Cook the vegetables in the oil 6 minutes. Add the broth and bring to a simmer.", "Drop in the meatballs and simmer 10 minutes.", "Add the pasta and cook until tender. Stir in the spinach and season."],
    k: "To freeze, cook the pasta separately. Freezes 3 months." },

  "Lemon chicken orzo soup": { y: "Serves 6", t: "40 min",
    i: ["2 tbsp olive oil", "1 onion, 2 carrots, 2 ribs celery, diced", "3 cloves garlic", "8 cups chicken broth", "1 1/2 lb chicken breasts or thighs", "1 cup orzo", "2 lemons", "2 tbsp fresh dill (or 2 tsp dried)", "Salt and pepper"],
    s: ["Cook the vegetables in the oil 6 minutes, then the garlic for 1.", "Add the broth and chicken and simmer 20 minutes. Shred the chicken.", "Add the orzo and cook 8–10 minutes until tender.", "Stir in the lemon juice, zest and dill. Season."],
    k: "The orzo soaks up broth; add more when reheating. Freezes 3 months." },

  "Pizza quesadillas": { y: "Serves 4", t: "15 min",
    i: ["8 flour tortillas", "2 1/2 cups shredded mozzarella", "4 oz sliced pepperoni", "1 tsp Italian herbs", "Butter or oil", "1 1/2 cups marinara for dipping"],
    s: ["Sprinkle cheese on half of each tortilla, add pepperoni, a pinch of herbs and more cheese. Fold.", "Cook in a lightly buttered skillet 2–3 minutes a side until crisp and melty.", "Cut into wedges and serve with warm marinara."],
    k: "Re-crisp in a skillet or 400°F oven. Bring the marinara in its own container." },

  "Crispy chicken tenders with honey mustard": { y: "Serves 4", t: "35 min",
    i: ["1 1/2 lb chicken tenders", "1/2 cup flour", "2 eggs, beaten", "2 cups panko", "1/2 cup grated parmesan (optional)", "1 tsp garlic powder, 1 tsp paprika, 1 tsp salt", "Oil spray", "Honey mustard: 1/4 cup honey, 1/4 cup dijon, 2 tbsp mayonnaise"],
    s: ["Heat the oven to 425°F and set a rack on a sheet pan. Spray the rack.", "Mix the panko, parmesan and seasonings. Dredge the chicken in flour, egg, then panko.", "Lay on the rack and spray the tops with oil.", "Bake 15–18 minutes until golden and 165°F inside.", "Stir the honey mustard together."],
    k: "Freeze baked tenders up to 2 months. Reheat at 400°F for 10–12 minutes to keep them crisp." },

  "Chicken lettuce wraps": { y: "Serves 4", t: "20 min",
    i: ["1 tbsp oil", "1 1/2 lb ground chicken", "3 cloves garlic, 1 tbsp ginger, minced", "1 can (8 oz) water chestnuts, drained and chopped", "3 scallions, sliced", "Sauce: 3 tbsp hoisin, 2 tbsp soy sauce, 1 tbsp rice vinegar, 1 tsp sesame oil", "1 head butter or iceberg lettuce, leaves separated", "Shredded carrots, sriracha (optional)"],
    s: ["Cook the chicken in the oil over medium-high, breaking it up, until no longer pink.", "Add the garlic and ginger for 1 minute, then the water chestnuts and sauce. Cook 2 minutes.", "Stir in the scallions. Spoon into lettuce cups."],
    k: "Pack the filling (keeps 4 days) and lettuce separately. Filling is also good over rice." },

  "Cold sesame peanut noodles": { y: "Serves 4", t: "20 min",
    i: ["12 oz spaghetti, lo mein or ramen noodles", "Sauce: 1/3 cup peanut butter, 3 tbsp soy sauce, 2 tbsp rice vinegar, 2 tbsp sesame oil, 2 tbsp honey, 1 garlic clove grated, 1 tsp ginger, 3–4 tbsp warm water", "1 cucumber, cut in matchsticks", "1 carrot, shredded", "3 scallions, sliced", "Sesame seeds, chopped peanuts"],
    s: ["Cook the noodles, drain and rinse under cold water.", "Whisk the sauce until smooth.", "Toss the noodles with the sauce and vegetables. Top with sesame seeds and peanuts."],
    k: "Keeps 3 days in the fridge; loosen with a splash of water. Eaten cold." },

  "Caprese pasta salad": { y: "Serves 6", t: "20 min",
    i: ["1 lb short pasta (fusilli, rotini)", "1 pint cherry tomatoes, halved", "8 oz mozzarella pearls", "1/2 cup basil, torn", "1/3 cup olive oil", "3 tbsp balsamic vinegar (or glaze)", "1 garlic clove, grated", "Salt and pepper"],
    s: ["Cook the pasta, drain and rinse under cold water.", "Whisk the oil, vinegar, garlic, salt and pepper.", "Toss everything together."],
    k: "Keeps 3 days. Add the basil just before serving if you can so it stays green." },

  "Greek orzo salad": { y: "Serves 6", t: "20 min",
    i: ["1 1/2 cups orzo", "1 English cucumber, diced", "1 pint cherry tomatoes, halved", "1/2 cup kalamata olives, halved", "1/4 red onion, minced", "3/4 cup crumbled feta", "Dressing: 1/3 cup olive oil, juice of 1 1/2 lemons, 1 tsp dried oregano, 1 garlic clove grated, salt, pepper"],
    s: ["Cook the orzo in salted water, drain and rinse under cold water.", "Whisk the dressing.", "Toss everything together and season."],
    k: "Keeps 4 days. Eaten cold." },

  "Cucumber cream cheese sandwiches": { y: "Makes 4 sandwiches", t: "15 min",
    i: ["8 slices soft white or wheat bread", "8 oz cream cheese, softened", "1 tbsp fresh dill (or 1 tsp dried)", "1 tbsp chives", "1 tsp lemon juice", "1 English cucumber, thinly sliced", "Salt and pepper"],
    s: ["Stir the cream cheese with the herbs, lemon, salt and pepper.", "Pat the cucumber slices dry.", "Spread both slices of bread with cream cheese, layer cucumber, close and cut into quarters."],
    k: "Best the same day. To keep them fresh, pack the herb spread, cucumber and bread separately." },

  "BBQ chicken flatbread": { y: "Makes 2–4 flatbreads", t: "20 min",
    i: ["4 naan or flatbreads", "2 cups cooked chicken, shredded", "1/2 cup bbq sauce, plus more for drizzling", "2 cups shredded mozzarella (or half smoked gouda)", "1/2 red onion, thinly sliced", "Cilantro"],
    s: ["Heat the oven to 425°F.", "Toss the chicken with the bbq sauce.", "Spread a little sauce on each naan, add cheese, chicken and onion.", "Bake on a sheet pan 10–12 minutes until bubbly. Top with cilantro."],
    k: "Bring assembled and unbaked, or baked to reheat at 400°F for 8 minutes." },

  "Turkey, apple and brie sandwiches": { y: "Makes 4", t: "15 min",
    i: ["8 slices sourdough or a baguette", "12 oz sliced turkey", "8 oz brie, sliced", "1 apple, thinly sliced", "Fig jam", "Dijon or butter", "Arugula (optional)"],
    s: ["Spread one side of the bread with fig jam and the other with dijon.", "Layer turkey, brie, apple and arugula.", "Eat cold, or press in a skillet 3 minutes a side until the brie melts."],
    k: "Pasteurized brie is the norm in US stores; check the label. Wrap tightly; best within a day." },

  "Ham and swiss pinwheels": { y: "Makes about 30", t: "15 min + chill",
    i: ["6 large flour tortillas", "8 oz cream cheese, softened", "1 tbsp dijon", "12 oz thinly sliced ham", "6 slices swiss cheese", "Spinach leaves (optional)"],
    s: ["Mix the cream cheese and dijon. Spread a thin layer over each tortilla.", "Layer ham, swiss and spinach.", "Roll up tightly, wrap in plastic and chill 30 minutes.", "Slice into 1-inch rounds."],
    k: "Keeps 3 days in the fridge. Freeze whole rolls up to 1 month (thaw overnight, then slice)." },

  "Black bean and cheese quesadillas": { y: "Serves 4", t: "15 min",
    i: ["1 can black beans, rinsed", "1 tsp cumin", "8 flour tortillas", "2 1/2 cups shredded cheddar or Mexican blend", "1 cup corn (optional)", "Butter or oil", "Salsa, sour cream, guacamole"],
    s: ["Mash the beans lightly with the cumin and a pinch of salt.", "Spread beans on half of each tortilla, add corn and cheese, and fold.", "Cook in a lightly oiled skillet 2–3 minutes a side until crisp.", "Cut into wedges and serve with salsa."],
    k: "Freeze cooked quesadillas between parchment; reheat at 400°F for 10–12 minutes." },

  "Chicken burrito bowls": { y: "Serves 4", t: "35 min",
    i: ["1 1/2 lb chicken thighs", "1 tsp each chili powder, cumin, garlic powder; 1/2 tsp salt", "1 tbsp oil", "1 1/2 cups rice", "1 lime", "1/4 cup chopped cilantro", "1 can black beans, warmed", "1 cup corn", "Salsa, sour cream, cheese, lettuce, avocado"],
    s: ["Cook the rice. Stir in the lime zest, juice and cilantro.", "Season the chicken and cook in the oil over medium-high 5–6 minutes a side until 165°F. Rest and slice.", "Divide rice, chicken, beans and corn among 4 containers. Pack salsa, sour cream and cheese in small cups."],
    k: "Keeps 4 days. She microwaves the bowl and adds the cold toppings." },

  "Easy miso ramen with a soft egg": { y: "Serves 2", t: "15 min",
    i: ["2 packs instant ramen (discard the flavor packets or use half)", "4 cups chicken or vegetable broth", "2 tbsp white miso", "1 tsp soy sauce", "1 tsp grated ginger", "2 eggs", "2 handfuls spinach", "Scallions, sesame seeds, chili oil (optional)"],
    s: ["Cook the eggs in boiling water 6 1/2 minutes, chill in ice water and peel.", "Heat the broth with the ginger and soy sauce. Whisk the miso with a ladle of hot broth and stir it back in (don't boil after adding miso).", "Cook the noodles in the broth 2–3 minutes and add the spinach.", "Pour into bowls and top with the halved eggs and scallions."],
    k: "Bring a kit: noodles, a tub of miso, jammy eggs and scallions. Most ramen noodles contain wheat." },

  "Smashed chickpea salad sandwiches": { y: "Makes 4", t: "15 min",
    i: ["2 cans chickpeas, rinsed", "1/3 cup mayonnaise (or vegan mayo)", "1 tsp dijon", "1 tbsp lemon juice", "1 rib celery, diced", "2 tbsp fresh dill or 2 tsp dried", "1 tbsp chopped pickles or relish", "Salt and pepper", "8 slices bread", "Lettuce, tomato"],
    s: ["Mash the chickpeas with a fork or potato masher until mostly broken up.", "Stir in the mayo, dijon, lemon, celery, dill and pickles. Season.", "Pack the filling and bread separately."],
    k: "Keeps 4 days in the fridge." },

  "Slow-cooker French dip sandwiches": { y: "Serves 6–8", t: "8 hr (slow cooker)",
    i: ["3 lb beef chuck or bottom round roast", "Salt and pepper", "1 onion, sliced", "4 cups beef broth", "2 tbsp Worcestershire sauce", "2 cloves garlic", "1 tsp dried thyme", "8 hoagie rolls", "8 slices provolone"],
    s: ["Season the roast with salt and pepper (sear it first in a hot pan if you have time).", "Put it in the slow cooker with the onion, broth, Worcestershire, garlic and thyme.", "Cook on low 8 hours until tender. Slice or shred.", "Fill the rolls with beef and provolone and toast under the broiler until melted.", "Strain the cooking liquid into cups for dipping."],
    k: "Freeze the beef in its juice up to 3 months. Pack rolls and cheese separately." },

  "Sloppy joes": { y: "Serves 6", t: "30 min",
    i: ["2 lb ground beef", "1 onion, diced", "1 bell pepper, diced", "2 cloves garlic", "1 can (15 oz) tomato sauce", "1/3 cup ketchup", "2 tbsp brown sugar", "1 tbsp Worcestershire sauce", "1 tbsp yellow mustard", "Salt and pepper", "6–8 hamburger buns"],
    s: ["Brown the beef with the onion and pepper. Drain and add the garlic.", "Stir in everything else except the buns. Simmer 15 minutes until thick.", "Spoon onto toasted buns."],
    k: "The filling freezes 3 months. Pack buns separately." },

  "Meatball subs": { y: "Makes 6", t: "35 min",
    i: ["24 meatballs (frozen, or homemade from the spaghetti and meatballs recipe)", "1 jar (24 oz) marinara", "6 hoagie rolls", "6–12 slices provolone", "Parmesan, basil"],
    s: ["Simmer the meatballs in the marinara until hot through, 20 minutes (or bake frozen meatballs first according to the package).", "Heat the oven to 400°F. Split the rolls, fill with meatballs and sauce, and top with provolone.", "Bake 8–10 minutes until the cheese melts."],
    k: "Pack meatballs in sauce separately from the rolls so they stay crisp; they freeze 3 months." },

  "Ginger-scallion beef bone broth": { y: "Makes about 3 quarts", t: "12–24 hr (or 3 hr pressure cooker)",
    i: ["4 lb beef bones (knuckle, marrow, oxtail, short rib)", "2 tbsp apple cider vinegar", "1 onion, halved", "4-inch piece ginger, sliced", "1 bunch scallions", "2 tsp salt", "Water to cover"],
    s: ["Heat the oven to 425°F and roast the bones 30–40 minutes until browned.", "Put them in a large pot or slow cooker with the vinegar, onion, ginger, scallion whites and cold water to cover.", "Bring to a bare simmer and skim the foam. Simmer very gently 12–24 hours (slow cooker on low), or 3 hours in a pressure cooker.", "Strain, season with salt and chill. Lift off the fat if you like.", "Serve hot in mugs with sliced scallion greens."],
    k: "Pour into quart jars (leave space if freezing). Keeps 5 days in the fridge or 6 months frozen." },

  "Coconut chicken soup": { y: "Serves 4", t: "30 min",
    i: ["2 cans (13.5 oz) coconut milk", "3 cups chicken broth", "2 stalks lemongrass, cut and bruised (or 1 tbsp lemongrass paste)", "4 slices ginger", "1 lb chicken thighs, sliced thin", "8 oz mushrooms, sliced", "2 tbsp fish sauce", "1 tbsp brown sugar", "2 limes", "Cilantro"],
    s: ["Simmer the coconut milk, broth, lemongrass and ginger 10 minutes.", "Add the chicken and mushrooms and simmer 8–10 minutes until cooked.", "Season with fish sauce, sugar and lime juice. Remove the lemongrass and ginger and top with cilantro."],
    k: "Keeps 4 days; freezes 2 months (stir well when reheating)." },

  "Pimento cheese sandwiches": { y: "Makes 6", t: "10 min",
    i: ["8 oz sharp cheddar, freshly grated", "4 oz cream cheese, softened", "1/3 cup mayonnaise", "1 jar (4 oz) diced pimentos, drained", "1/2 tsp garlic powder", "Pinch of cayenne", "12 slices soft bread"],
    s: ["Mix the cheddar, cream cheese, mayo, pimentos, garlic powder and cayenne.", "Spread on bread and close the sandwiches."],
    k: "The spread keeps a week in the fridge. Bring a container with crackers and bread." },

  // ---------- Quick and flavorful: dinner ----------
  "Honey garlic chicken thighs": { y: "Serves 4", t: "30 min",
    i: ["2 lb boneless chicken thighs", "Salt and pepper", "1 tbsp oil", "Sauce: 1/3 cup honey, 1/4 cup soy sauce, 5 cloves garlic minced, 1 tbsp rice vinegar, 1 tsp cornstarch", "1 1/2 cups rice", "Scallions, sesame seeds"],
    s: ["Start the rice. Whisk the sauce.", "Season the chicken and sear in the oil over medium-high 5–6 minutes a side until golden and 165°F.", "Pour in the sauce and simmer, turning the chicken, until thick and glossy, 2–3 minutes.", "Top with scallions and sesame seeds; serve over rice."],
    k: "Keeps 4 days, freezes 3 months." },

  "Lemon-herb sheet-pan chicken and potatoes": { y: "Serves 4", t: "50 min",
    i: ["2 lb bone-in, skin-on chicken thighs", "1 1/2 lb baby potatoes, halved", "4 tbsp olive oil", "2 lemons", "5 cloves garlic, minced", "2 tsp dried oregano", "1 tsp salt, 1/2 tsp pepper", "Parsley"],
    s: ["Heat the oven to 425°F.", "Whisk the oil, juice of 1 lemon, garlic, oregano, salt and pepper.", "Toss the potatoes and chicken in it on a sheet pan, chicken skin-side up. Add the second lemon in slices.", "Roast 40–45 minutes until the chicken is crisp and 175°F and the potatoes are tender. Top with parsley."],
    k: "Keeps 4 days. Reheat at 400°F for 10–15 minutes." },

  "Slow-cooker salsa chicken tacos": { y: "Serves 6", t: "4–6 hr (slow cooker)",
    i: ["2 1/2 lb boneless chicken breasts or thighs", "1 jar (16 oz) salsa", "1 tsp cumin (optional)", "12 corn tortillas", "Limes, cilantro, avocado; cheese and sour cream (optional)"],
    s: ["Put the chicken in the slow cooker and pour the salsa over.", "Cook on low 4–6 hours (or high 2–3) until it shreds easily.", "Shred in the pot and stir. Squeeze in lime.", "Serve in warm tortillas with toppings."],
    k: "Freezes 3 months in its juice. Great for tacos, bowls or quesadillas." },

  "Slow-cooker pepperoncini pot roast": { y: "Serves 6–8", t: "8 hr (slow cooker)",
    i: ["3–4 lb beef chuck roast", "1 packet ranch seasoning (or 1 tbsp dried dill, 1 tsp each garlic and onion powder, 1 tsp salt)", "1 packet au jus or brown gravy mix (optional)", "4 tbsp butter", "8–10 pepperoncini peppers, plus 1/4 cup of their juice", "Mashed potatoes, rice or rolls to serve"],
    s: ["Put the roast in the slow cooker and sprinkle with the seasoning packets.", "Set the butter on top, add the pepperoncini around it and pour in the juice.", "Cook on low 8 hours until it falls apart. Shred in the juices."],
    k: "Known as Mississippi pot roast. Tangy, not spicy. Freezes 3 months." },

  "Creamy Tuscan chicken": { y: "Serves 4", t: "30 min",
    i: ["4 thin chicken breasts (or 2 halved)", "Salt, pepper, 1 tsp Italian herbs", "2 tbsp olive oil", "4 cloves garlic, minced", "1/2 cup sun-dried tomatoes, chopped", "1 cup heavy cream", "1/2 cup chicken broth", "1/2 cup grated parmesan", "3 cups baby spinach", "Pasta or rice to serve"],
    s: ["Season the chicken and sear in the oil 5–6 minutes a side until 165°F. Set aside.", "Cook the garlic and sun-dried tomatoes 1 minute.", "Add the cream, broth and parmesan and simmer 3–4 minutes until slightly thick.", "Stir in the spinach until wilted and return the chicken to the sauce."],
    k: "Keeps 3 days. Reheat gently. Serve with pasta, rice or crusty bread." },

  "Garlic butter steak bites with mashed potatoes": { y: "Serves 4", t: "30 min",
    i: ["2 lb sirloin, in 1-inch cubes", "Salt and pepper", "1 tbsp oil", "4 tbsp butter", "5 cloves garlic, minced", "Parsley", "Mash: 3 lb potatoes, 4 tbsp butter, 3/4 cup warm milk, salt"],
    s: ["Boil the peeled, cubed potatoes until tender, drain and mash with the butter, milk and salt.", "Pat the steak dry and season well.", "Sear in the oil in a very hot skillet in a single layer, 1–2 minutes a side. Work in batches.", "Lower the heat, add the butter and garlic and toss the steak for 1 minute. Top with parsley."],
    k: "Steak is best fresh; reheat gently so it doesn't overcook. The mash freezes well." },

  "Korean beef rice bowls": { y: "Serves 4", t: "20 min",
    i: ["1 1/2 lb ground beef", "3 cloves garlic, 1 tbsp ginger, minced", "Sauce: 1/3 cup soy sauce, 1/4 cup brown sugar, 1 tbsp sesame oil, 1 tsp gochujang or pinch of red pepper flakes (optional)", "1 1/2 cups rice", "Scallions, sesame seeds", "Cucumber, shredded carrots, steamed broccoli, a fried egg (optional)"],
    s: ["Start the rice.", "Brown the beef and drain. Add the garlic and ginger for 1 minute.", "Stir in the sauce and simmer 2–3 minutes until glossy.", "Serve over rice with scallions, sesame and vegetables."],
    k: "Keeps 4 days; the beef freezes 3 months." },

  "One-pot cheeseburger pasta": { y: "Serves 6", t: "30 min",
    i: ["1 1/2 lb ground beef", "1 onion, diced", "2 cloves garlic", "1 tsp paprika, 1 tsp salt, 1/2 tsp pepper", "1 tbsp tomato paste", "3 cups beef broth", "1 1/2 cups milk", "12 oz elbow pasta", "2 cups shredded cheddar"],
    s: ["Brown the beef with the onion and drain. Add the garlic, spices and tomato paste.", "Add the broth, milk and pasta. Bring to a boil, then simmer covered, stirring often, 10–12 minutes until the pasta is tender.", "Stir in the cheese until melted."],
    k: "Keeps 4 days; freezes 2 months. Add a splash of milk when reheating." },

  "Taco soup": { y: "Serves 8", t: "35 min",
    i: ["2 lb ground beef", "1 onion, diced", "1 packet taco seasoning", "1 packet ranch seasoning (optional)", "2 cans (15 oz) beans (pinto, black or kidney), undrained", "1 can (15 oz) corn, undrained", "2 cans (14 oz) diced tomatoes", "1 can (4 oz) green chiles", "2 cups beef broth", "Toppings: cheese, sour cream, chips, avocado"],
    s: ["Brown the beef with the onion and drain.", "Add everything else and simmer 20 minutes."],
    k: "Freezes 3 months. Pack toppings separately." },

  "Swedish meatballs over egg noodles": { y: "Serves 6", t: "45 min",
    i: ["Meatballs: 1 1/2 lb ground beef (or half pork), 1/2 cup breadcrumbs, 1/3 cup milk, 1 egg, 1/2 onion grated, 1/4 tsp allspice, 1/4 tsp nutmeg, 1 tsp salt", "Sauce: 4 tbsp butter, 1/4 cup flour, 2 cups beef broth, 3/4 cup heavy cream, 1 tbsp Worcestershire, 1 tsp dijon", "12 oz egg noodles", "Parsley"],
    s: ["Mix the meatball ingredients and roll into 1-inch balls.", "Brown them in a skillet with a little oil, in batches, until cooked through. Set aside.", "Melt the butter in the pan, whisk in the flour 1 minute, then slowly whisk in the broth, cream, Worcestershire and dijon. Simmer until thick.", "Return the meatballs to the sauce. Cook the noodles and serve together."],
    k: "Meatballs in sauce freeze 3 months. Pack the noodles separately." },

  "Chicken alfredo bake": { y: "Serves 6–8", t: "45 min",
    i: ["1 lb penne", "3 cups cooked chicken, chopped", "3 cups broccoli florets", "4 tbsp butter", "3 cloves garlic", "3 tbsp flour", "2 cups milk", "1 cup heavy cream", "1 1/2 cups grated parmesan", "1 1/2 cups shredded mozzarella", "Salt and pepper"],
    s: ["Heat the oven to 375°F. Boil the pasta, adding the broccoli for the last 2 minutes. Drain.", "Melt the butter with the garlic, whisk in the flour, then the milk and cream. Simmer until thick. Stir in the parmesan and season.", "Toss the pasta, broccoli and chicken with the sauce and pour into a 9x13 dish.", "Top with mozzarella and bake 20 minutes until bubbly."],
    k: "Freezes 2 months. Bake from thawed covered at 350°F for 30 minutes." },

  "Sausage and white bean skillet with greens": { y: "Serves 4", t: "20 min",
    i: ["1 lb Italian sausage (links sliced, or loose)", "1 tbsp olive oil", "4 cloves garlic, sliced", "2 cans white beans, rinsed", "1/2 cup chicken broth", "5 oz baby spinach or chopped kale", "Lemon, red pepper flakes", "Parmesan and crusty bread to serve (optional)"],
    s: ["Brown the sausage in the oil 6–8 minutes.", "Add the garlic for 1 minute, then the beans and broth. Simmer 5 minutes, mashing a few beans.", "Stir in the greens until wilted. Finish with lemon."],
    k: "Keeps 4 days; freezes 2 months." },

  "Shrimp scampi with linguine": { y: "Serves 4", t: "20 min",
    i: ["12 oz linguine", "1 1/2 lb peeled shrimp", "6 tbsp butter", "2 tbsp olive oil", "6 cloves garlic, minced", "1/2 cup chicken broth or white wine", "1 lemon", "Red pepper flakes, parsley, salt"],
    s: ["Cook the linguine. Save 1/2 cup pasta water.", "Heat the oil and 2 tbsp butter, add the shrimp and cook 1 minute a side. Set aside.", "Add the garlic for 30 seconds, then the broth and lemon juice. Simmer 2 minutes and stir in the rest of the butter.", "Toss with the pasta, shrimp and parsley, adding pasta water if needed."],
    k: "Best fresh; reheat gently in a skillet. Eat within 2 days." },

  "Garlic butter salmon with asparagus": { y: "Serves 4", t: "20 min",
    i: ["4 salmon fillets", "1 bunch asparagus, trimmed", "4 tbsp melted butter", "4 cloves garlic, minced", "1 lemon", "Salt and pepper", "Parsley"],
    s: ["Heat the oven to 400°F. Put the salmon and asparagus on a lined sheet pan.", "Mix the butter, garlic and lemon zest and brush over everything. Season.", "Roast 12–15 minutes until the salmon flakes easily. Squeeze lemon over."],
    k: "Keeps 3 days. Reheat gently or eat cold over a salad." },

  "Lemony baked cod with buttery crumbs": { y: "Serves 4", t: "20 min",
    i: ["4 cod fillets (about 1 1/2 lb)", "3/4 cup panko", "3 tbsp melted butter", "1 lemon", "1 garlic clove, grated", "2 tbsp parsley", "Salt and pepper"],
    s: ["Heat the oven to 400°F. Put the cod in a buttered baking dish and season.", "Mix the panko, butter, lemon zest, garlic and parsley. Press over the fish.", "Bake 12–15 minutes until it flakes easily and the crumbs are golden. Serve with lemon."],
    k: "Good with rice and a green vegetable. Eat within 2 days." },

  "Sweet and sour chicken": { y: "Serves 4", t: "40 min",
    i: ["1 1/2 lb chicken breast, in 1-inch pieces", "1/2 cup cornstarch", "2 eggs, beaten", "Oil", "1 bell pepper, in chunks", "1 cup pineapple chunks", "Sauce: 1/2 cup sugar, 1/3 cup apple cider vinegar, 1/4 cup ketchup, 2 tbsp soy sauce, 1/2 cup pineapple juice, 1 tbsp cornstarch", "1 1/2 cups rice"],
    s: ["Start the rice. Whisk the sauce.", "Toss the chicken in cornstarch, dip in egg, and fry in 1/2 inch of oil until golden and cooked, 4–5 minutes. Drain.", "Wipe the pan, add a little oil and stir-fry the pepper 2 minutes. Add the pineapple and sauce and simmer until thick.", "Toss the chicken in the sauce. Serve over rice."],
    k: "Pack the sauce separately if it will sit, so the chicken stays crisp. Reheat in a 400°F oven." },

  "Cashew chicken": { y: "Serves 4", t: "25 min",
    i: ["1 1/2 lb chicken breast or thighs, in bite-size pieces", "1 tbsp cornstarch", "2 tbsp oil", "1 bell pepper, diced", "3 cloves garlic", "3/4 cup roasted cashews", "Sauce: 1/4 cup soy sauce, 2 tbsp hoisin, 1 tbsp honey, 1 tbsp rice vinegar, 1 tsp sesame oil, 1/4 cup water, 1 tsp cornstarch", "Scallions", "1 1/2 cups rice"],
    s: ["Start the rice. Toss the chicken with the cornstarch. Whisk the sauce.", "Cook the chicken in the oil over high heat until golden, 5–6 minutes.", "Add the pepper and garlic for 2 minutes.", "Add the sauce and cashews and stir until glossy. Top with scallions."],
    k: "Keeps 4 days." },

  "Ground turkey and sweet potato skillet": { y: "Serves 4", t: "30 min",
    i: ["2 tbsp olive oil", "2 sweet potatoes, in 1/2-inch cubes", "1 1/2 lb ground turkey", "1 bell pepper, diced", "1/2 onion, diced", "2 tsp smoked paprika, 1 tsp cumin, 1 tsp garlic powder, 1 tsp salt", "Cilantro, avocado; shredded cheese (optional)"],
    s: ["Cook the sweet potatoes in the oil with a pinch of salt, covered, over medium 10 minutes, stirring once.", "Push aside, add the turkey, onion and pepper and cook until the turkey is browned.", "Stir in the spices and cook until the potatoes are tender, 5 minutes more. Top as you like."],
    k: "Keeps 4 days; freezes 2 months." },

  "Cheesy chicken, broccoli and rice casserole": { y: "Serves 6–8", t: "1 hr",
    i: ["3 cups cooked rice", "3 cups cooked chicken, chopped", "3 cups broccoli florets, steamed 3 minutes", "1 can (10.5 oz) cream of chicken soup", "1 cup sour cream or milk", "2 cups shredded cheddar", "1/2 tsp garlic powder", "Salt and pepper", "1/2 cup buttery cracker crumbs (optional)"],
    s: ["Heat the oven to 350°F and grease a 9x13 dish.", "Mix the rice, chicken, broccoli, soup, sour cream, 1 1/2 cups cheese and seasonings.", "Spread in the dish, top with the rest of the cheese and crumbs.", "Bake 30 minutes until bubbly."],
    k: "Freezes 3 months. Bake from thawed at 350°F for 40 minutes." },

  "Chicken spaghetti": { y: "Serves 8", t: "50 min",
    i: ["12 oz spaghetti, broken in half", "3 cups cooked chicken, shredded", "1 can (10.5 oz) cream of chicken soup", "1 can (10 oz) diced tomatoes with green chiles", "8 oz Velveeta or 2 cups shredded cheddar", "1/2 cup chicken broth", "1/2 onion, diced and softened", "1 cup shredded cheddar for the top"],
    s: ["Heat the oven to 350°F. Cook the spaghetti and drain.", "In the pot melt the soup, tomatoes, cheese and broth together. Stir in the onion, chicken and pasta.", "Pour into a 9x13 dish, top with cheddar and bake 25 minutes."],
    k: "Freezes 3 months. Bake from thawed covered at 350°F for 30–40 minutes." },

  "Beef and bean freezer burritos": { y: "Makes 12", t: "35 min",
    i: ["1 1/2 lb ground beef", "1 onion, diced", "1 packet taco seasoning + 1/2 cup water", "1 can (16 oz) refried beans", "1 cup cooked rice (optional)", "2 cups shredded cheddar", "12 large flour tortillas"],
    s: ["Brown the beef with the onion and drain. Stir in the seasoning and water and simmer until thick.", "Stir in the refried beans (and rice) until combined. Cool slightly.", "Warm the tortillas. Fill each with filling and cheese, fold in the sides and roll tightly.", "Cool, then wrap each in foil or parchment."],
    k: "Freeze up to 3 months. Microwave unwrapped in a damp paper towel 2–3 minutes, turning once, or bake in foil at 375°F for 30 minutes." },

  "Chili mac": { y: "Serves 6", t: "30 min",
    i: ["1 lb ground beef", "1 onion, diced", "2 tbsp chili powder, 1 tsp cumin", "1 can (14 oz) diced tomatoes", "1 can (15 oz) tomato sauce", "1 can kidney beans, rinsed", "2 1/2 cups beef broth", "2 cups elbow macaroni", "1 1/2 cups shredded cheddar"],
    s: ["Brown the beef with the onion and drain. Stir in the spices.", "Add the tomatoes, sauce, beans, broth and macaroni. Bring to a boil and simmer covered, stirring often, 12–15 minutes until the pasta is tender.", "Top with cheddar, cover until melted."],
    k: "Freezes 2 months. Add a splash of broth when reheating." },

  "Slow-cooker pork carnitas": { y: "Serves 8", t: "8–10 hr (slow cooker)",
    i: ["4 lb boneless pork shoulder, in 3-inch chunks", "2 tsp salt, 2 tsp cumin, 1 tsp oregano, 1/2 tsp pepper", "1 onion, chopped", "6 cloves garlic", "Juice of 2 oranges and 1 lime", "Corn tortillas, cilantro, onion, salsa, lime"],
    s: ["Rub the pork with the spices and put it in the slow cooker with the onion, garlic and juices.", "Cook on low 8–10 hours until it falls apart.", "Shred, spread on a sheet pan with some of the juices and broil 5 minutes until crisp at the edges.", "Serve in tortillas with toppings."],
    k: "Freezes 3 months with some juice. Crisp it again in a hot skillet." },

  "BBQ pulled chicken sliders": { y: "Makes 12", t: "4–6 hr (slow cooker)",
    i: ["2 1/2 lb boneless chicken breasts or thighs", "1 1/2 cups bbq sauce", "1/4 cup brown sugar (optional)", "1 tsp garlic powder", "1 tsp smoked paprika", "12 slider buns", "Coleslaw or pickles (optional)"],
    s: ["Put the chicken in the slow cooker, sprinkle with the spices and pour the bbq sauce over.", "Cook on low 4–6 hours until it shreds easily.", "Shred in the sauce and serve on buns."],
    k: "Freezes 3 months. Pack buns separately." },

  "Pork tenderloin with apples and onions": { y: "Serves 4", t: "40 min",
    i: ["1 1/2 lb pork tenderloin", "Salt, pepper, 1 tsp dried thyme", "2 tbsp olive oil", "2 apples, in wedges", "1 onion, sliced", "1/2 cup apple cider or chicken broth", "1 tbsp dijon"],
    s: ["Heat the oven to 400°F. Season the pork with salt, pepper and thyme.", "Sear it in the oil in an oven-safe skillet until browned on all sides. Set aside.", "Add the apples and onion and cook 5 minutes. Set the pork on top.", "Roast 15–20 minutes until 145°F inside. Rest 5 minutes.", "Stir the cider and dijon into the pan, simmer 2 minutes until slightly thick. Slice the pork and spoon over."],
    k: "Keeps 4 days. Reheat gently, covered." },

  "Ranch pork chops and potatoes": { y: "Serves 4", t: "40 min",
    i: ["4 boneless pork chops (about 1 inch thick)", "1 1/2 lb baby potatoes, quartered", "1 packet ranch seasoning", "4 tbsp melted butter", "Parsley"],
    s: ["Heat the oven to 400°F.", "Toss the potatoes with half the butter and half the ranch on a sheet pan. Roast 15 minutes.", "Add the chops, brush with the remaining butter and sprinkle with the remaining ranch.", "Roast 15–20 minutes until the chops reach 145°F. Rest 5 minutes."],
    k: "Keeps 4 days." },

  "Sheet-pan chicken shawarma bowls": { y: "Serves 4", t: "45 min",
    i: ["2 lb boneless chicken thighs", "3 tbsp olive oil", "Juice of 1 lemon", "2 tsp cumin, 2 tsp paprika, 1 tsp coriander, 1/2 tsp turmeric, 1/2 tsp cinnamon, 1 tsp salt", "3 cloves garlic", "1 red onion, in wedges", "1 1/2 cups rice", "Salad: cucumber, tomatoes, parsley, lemon, olive oil", "Garlic yogurt: 1 cup Greek yogurt, 1 garlic clove grated, lemon juice, salt"],
    s: ["Toss the chicken with the oil, lemon, spices and garlic. Marinate 15 minutes or overnight.", "Heat the oven to 425°F. Spread the chicken and onion on a sheet pan and roast 25 minutes until charred at the edges.", "Cook the rice. Chop the salad and stir the yogurt sauce.", "Slice the chicken and make bowls."],
    k: "Pack the salad and sauce separately. Chicken freezes 3 months." },

  "One-pot Greek lemon chicken and rice": { y: "Serves 4–6", t: "1 hr",
    i: ["2 lb bone-in, skin-on chicken thighs", "Salt, pepper, 2 tsp dried oregano", "1 tbsp olive oil", "1 onion, diced", "4 cloves garlic", "1 1/2 cups long-grain rice", "2 1/2 cups chicken broth", "2 lemons", "Parsley, feta (optional)"],
    s: ["Heat the oven to 350°F. Season the chicken and sear skin-side down in the oil in a Dutch oven until crisp, 6 minutes. Set aside.", "Cook the onion 4 minutes and the garlic 1 minute. Stir in the rice for 1 minute.", "Add the broth, juice of 1 lemon and the zest. Bring to a simmer and nestle in the chicken, skin up.", "Cover and bake 35 minutes, then uncover and bake 10 more. Top with lemon slices and parsley."],
    k: "Freezes 3 months. Reheat covered with a splash of broth." },

  "Black bean tacos with lime crema": { y: "Serves 4", t: "20 min",
    i: ["2 cans black beans, rinsed and patted dry", "1 tbsp oil", "1 tsp cumin, 1 tsp chili powder, 1/2 tsp garlic powder, salt", "12 corn tortillas", "2 cups shredded cabbage", "Lime crema: 1/2 cup sour cream, juice of 1 lime, salt", "Avocado, cilantro, cotija or feta"],
    s: ["Heat the oil in a skillet over medium-high. Add the beans and spices and cook without stirring 3 minutes so they crisp, then stir and cook 2 more. Lightly smash some.", "Stir the crema together.", "Warm the tortillas and fill with beans, cabbage, crema and toppings."],
    k: "Pack the beans, cabbage and crema separately. Keeps 4 days." },

  "Vegetable fried rice": { y: "Serves 4", t: "15 min",
    i: ["4 cups cold cooked rice (day-old is best)", "3 tbsp oil", "3 eggs, beaten", "1 1/2 cups frozen peas and carrots", "3 scallions, sliced", "2 cloves garlic, minced", "3 tbsp soy sauce", "1 tsp sesame oil"],
    s: ["Heat 1 tbsp oil in a large skillet or wok over high heat. Scramble the eggs and set aside.", "Add the rest of the oil, the peas and carrots, garlic and scallion whites for 2 minutes.", "Add the rice, pressing it flat, and cook 3–4 minutes, stirring now and then, until hot and a little crispy.", "Stir in the eggs, soy sauce, sesame oil and scallion greens."],
    k: "Keeps 4 days. Add cooked chicken or shrimp for more protein." },

  "Creamy tomato tortellini bake": { y: "Serves 6", t: "35 min",
    i: ["2 packages (20 oz each) refrigerated cheese tortellini", "1 jar (24 oz) marinara", "3/4 cup heavy cream", "2 cups baby spinach (optional)", "2 cups shredded mozzarella", "1/4 cup grated parmesan", "Basil"],
    s: ["Heat the oven to 400°F. Boil the tortellini 2 minutes less than the package says and drain.", "Stir the marinara and cream together in a 9x13 dish, add the tortellini and spinach and toss.", "Top with mozzarella and parmesan and bake 15–20 minutes until bubbly."],
    k: "Freezes 2 months. Bake from thawed covered at 375°F for 25 minutes." },

  "Sheet-pan gnocchi with sausage and peppers": { y: "Serves 4", t: "35 min",
    i: ["1 package (16–18 oz) shelf-stable potato gnocchi (not boiled)", "1 lb Italian sausage links, sliced", "2 bell peppers, in chunks", "1 red onion, in wedges", "3 tbsp olive oil", "1 tsp Italian herbs, salt, pepper", "Basil; parmesan (optional)"],
    s: ["Heat the oven to 425°F.", "Toss everything with the oil and seasonings on a large sheet pan in a single layer.", "Roast 20–25 minutes, stirring halfway, until the gnocchi are golden and the sausage is cooked.", "Top with basil (and parmesan if she eats dairy)."],
    k: "Best fresh; reheat in a 400°F oven to re-crisp. Keeps 3 days." },

  "Pasta e fagioli": { y: "Serves 6", t: "40 min",
    i: ["2 tbsp olive oil", "1 onion, 2 carrots, 2 ribs celery, diced", "3 cloves garlic", "1 can (14 oz) diced tomatoes", "6 cups chicken or vegetable broth", "2 cans cannellini beans, rinsed", "1 parmesan rind (optional)", "1 tsp Italian herbs", "1 cup ditalini or small pasta", "Parmesan, basil, salt and pepper"],
    s: ["Cook the vegetables in the oil 8 minutes, then the garlic for 1.", "Add the tomatoes, broth, beans, parmesan rind and herbs. Simmer 15 minutes. Mash a cup of beans to thicken.", "Add the pasta and cook until tender. Remove the rind and season."],
    k: "To freeze, cook the pasta separately. Freezes 3 months." },

  "Spaghetti carbonara": { y: "Serves 4", t: "20 min",
    i: ["1 lb spaghetti", "6 oz bacon or pancetta, diced", "3 eggs plus 1 yolk", "1 cup grated pecorino (or parmesan)", "Lots of black pepper", "Salt"],
    s: ["Cook the spaghetti in salted water. Save 1 cup pasta water.", "Cook the bacon in a large skillet until crisp. Turn off the heat.", "Whisk the eggs, yolk, cheese and pepper.", "Add the drained hot pasta to the bacon pan off the heat. Pour in the egg mixture and toss fast, adding pasta water a splash at a time, until creamy. The heat of the pasta cooks the eggs into a sauce.", "Serve right away with more cheese and pepper."],
    k: "Best made at her house; it doesn't reheat well. If she's being careful about eggs, keep the pan on very low heat while tossing until the sauce thickens." },

  "One-pot beef stroganoff": { y: "Serves 4–6", t: "35 min",
    i: ["1 1/2 lb sirloin or ground beef", "2 tbsp butter", "8 oz mushrooms, sliced", "1 onion, diced", "3 cloves garlic", "2 tbsp flour", "3 1/2 cups beef broth", "1 tbsp Worcestershire", "8 oz egg noodles", "3/4 cup sour cream", "Salt, pepper, parsley"],
    s: ["Brown the beef in a big pot (sliced sirloin in batches). Set aside.", "Melt the butter and cook the mushrooms and onion 8 minutes. Add the garlic and flour for 1 minute.", "Add the broth and Worcestershire, bring to a boil and add the noodles. Simmer covered, stirring, 8–10 minutes until tender.", "Return the beef, turn off the heat and stir in the sour cream. Season."],
    k: "Keeps 4 days. Reheat gently so the sour cream doesn't split." },

  "Slow-cooker garlic chicken with gravy": { y: "Serves 6", t: "4–6 hr (slow cooker)",
    i: ["3 lb bone-in chicken thighs, skin removed", "Salt, pepper, 1 tsp paprika, 1 tsp thyme", "20 cloves garlic, peeled", "1 1/2 cups chicken broth", "3 tbsp flour mixed with 1/4 cup cold water", "Mashed potatoes or rice"],
    s: ["Season the chicken and put it in the slow cooker with the garlic and broth.", "Cook on low 5–6 hours until falling off the bone.", "Lift out the chicken. Pour the liquid and garlic into a saucepan, mash the garlic, and whisk in the flour slurry. Simmer until thick.", "Serve the chicken with gravy over mashed potatoes."],
    k: "Freezes 3 months in the gravy (bones removed)." },

  "Beef and liver meatballs": { y: "Makes about 30", t: "40 min",
    i: ["1 3/4 lb ground beef", "4 oz beef or chicken liver, very finely chopped or blended", "3/4 cup breadcrumbs", "1/3 cup milk", "2 eggs", "1/2 cup grated parmesan", "3 cloves garlic", "1 tsp Italian herbs", "1 1/2 tsp salt, 1/2 tsp pepper", "Marinara to serve"],
    s: ["Heat the oven to 400°F. Soak the breadcrumbs in the milk 5 minutes.", "Blend or mince the liver until smooth, then mix everything together gently.", "Roll into 1 1/2-inch balls and bake on a lined sheet pan 18–20 minutes until 160°F inside.", "Simmer in marinara, or serve with gravy."],
    k: "The liver adds iron and vitamin B12 and you can't taste it. Freezes 3 months. If she's pregnant again, skip the liver (very high in vitamin A)." },

  "Slow-cooker braised short ribs": { y: "Serves 6", t: "8 hr (slow cooker)",
    i: ["4 lb bone-in beef short ribs", "Salt and pepper", "2 tbsp oil", "1 onion, chopped", "6 cloves garlic", "2 tbsp tomato paste", "1 can (14 oz) crushed tomatoes", "1 cup beef broth", "2 tbsp balsamic vinegar", "1 tbsp brown sugar", "2 sprigs rosemary or thyme", "Mashed potatoes to serve"],
    s: ["Season the ribs and brown them well in the oil on all sides. Put them in the slow cooker.", "Cook the onion 5 minutes, then the garlic and tomato paste 1 minute. Add the tomatoes, broth, vinegar and sugar and pour over the ribs. Add the herbs.", "Cook on low 8 hours until the meat falls off the bone.", "Skim the fat from the sauce and serve over mashed potatoes."],
    k: "Freezes 3 months in the sauce. Even better the next day." },

  "Hamburger steaks with onion gravy": { y: "Serves 4", t: "35 min",
    i: ["1 1/2 lb ground beef", "1/3 cup breadcrumbs", "2 tbsp water", "1 tbsp Worcestershire", "1 tsp garlic powder, 1 tsp salt, 1/2 tsp pepper", "2 tbsp oil", "1 large onion, sliced", "2 tbsp flour", "2 cups beef broth", "Mashed potatoes to serve"],
    s: ["Mix the beef, breadcrumbs, water, Worcestershire and seasonings. Shape into 4 oval patties.", "Brown in the oil 4 minutes a side. Set aside.", "Add the rest of the oil and cook the onion 8 minutes until golden. Stir in the flour for 1 minute, then whisk in the broth.", "Return the patties, cover and simmer 10 minutes until cooked through."],
    k: "Freezes 3 months in the gravy. Serve with mashed potatoes." },

  "Bruschetta chicken": { y: "Serves 4", t: "30 min",
    i: ["4 thin chicken breasts", "Salt, pepper, 1 tsp Italian herbs", "1 tbsp olive oil", "4 slices mozzarella", "Topping: 2 cups diced tomatoes, 1/4 cup basil, 1 garlic clove minced, 1 tbsp olive oil, salt", "Balsamic glaze"],
    s: ["Heat the oven to 400°F. Season the chicken.", "Sear in the oil in an oven-safe skillet 3 minutes a side.", "Top each with mozzarella and bake 8–10 minutes until 165°F.", "Mix the tomato topping. Spoon over the chicken and drizzle with balsamic."],
    k: "Pack the tomato topping separately so it stays fresh. Keeps 3 days." },

  "Easy lo mein": { y: "Serves 4", t: "20 min",
    i: ["12 oz lo mein noodles or spaghetti", "2 tbsp oil", "3 cups shredded cabbage", "2 carrots, cut in matchsticks", "3 scallions", "2 cloves garlic", "Sauce: 3 tbsp soy sauce, 1 tbsp hoisin, 1 tbsp sugar, 1 tsp sesame oil", "Cooked chicken or tofu (optional)"],
    s: ["Cook the noodles, drain and rinse.", "Whisk the sauce.", "Stir-fry the cabbage and carrots in the oil over high heat 3 minutes. Add the garlic and scallions.", "Add the noodles and sauce and toss until hot and coated."],
    k: "Keeps 4 days. Good warm or cold." },

  "Baked ravioli": { y: "Serves 6", t: "45 min",
    i: ["2 bags (25 oz each) frozen cheese ravioli", "1 jar (24 oz) plus 1 cup marinara", "3 cups shredded mozzarella", "1/2 cup grated parmesan", "Basil"],
    s: ["Heat the oven to 375°F.", "Spread 1 cup sauce in a 9x13 dish. Layer half the frozen ravioli, half the remaining sauce and half the cheese. Repeat.", "Cover with foil and bake 30 minutes. Uncover and bake 10–15 minutes until bubbly."],
    k: "No boiling needed. Assemble and freeze; bake from frozen covered for 50 minutes, then uncovered 15." },

  "Arroz con pollo": { y: "Serves 6", t: "1 hr",
    i: ["2 lb boneless chicken thighs", "Salt, pepper, 1 tsp cumin, 1 tsp paprika", "2 tbsp olive oil", "1 onion, 1 bell pepper, diced", "3 cloves garlic", "2 tbsp tomato paste", "Pinch of saffron or 1 tsp turmeric (or 1 packet sazón)", "2 cups long-grain rice", "3 1/2 cups chicken broth", "1 cup frozen peas", "Cilantro, lime"],
    s: ["Season the chicken and brown it in the oil in a Dutch oven. Set aside.", "Cook the onion and pepper 6 minutes, then the garlic, tomato paste and saffron 1 minute.", "Stir in the rice for 1 minute, add the broth and return the chicken.", "Cover and simmer on low 25 minutes. Scatter the peas on top, cover 5 more minutes, then fluff. Top with cilantro and lime."],
    k: "Freezes 3 months. Reheat with a splash of broth." },

  "Kielbasa, potatoes and green beans": { y: "Serves 4", t: "40 min",
    i: ["1 lb kielbasa, sliced", "1 1/2 lb baby potatoes, quartered", "1 lb green beans, trimmed", "3 tbsp olive oil", "1 tsp garlic powder, 1 tsp paprika, salt, pepper"],
    s: ["Heat the oven to 425°F.", "Toss the potatoes with half the oil and seasoning and roast 15 minutes.", "Add the kielbasa and green beans tossed with the rest. Roast 15–20 minutes more until the potatoes are tender and the sausage browned."],
    k: "Keeps 4 days. Reheat in a 400°F oven." },

  "Turkey and stuffing casserole": { y: "Serves 6–8", t: "50 min",
    i: ["4 cups cooked turkey or chicken, chopped", "1 bag (12 oz) frozen green beans, thawed", "1 can (10.5 oz) cream of chicken soup", "1/2 cup sour cream or milk", "1 box (6 oz) stuffing mix", "1 1/2 cups hot chicken broth", "4 tbsp melted butter", "Cranberry sauce to serve"],
    s: ["Heat the oven to 350°F and grease a 9x13 dish.", "Mix the turkey, green beans, soup and sour cream and spread in the dish.", "Stir the stuffing mix with the hot broth and butter and spoon over the top.", "Bake 30–35 minutes until hot and golden."],
    k: "Freezes 3 months. Bring a can of cranberry sauce along." },

  "Mild chicken korma": { y: "Serves 6", t: "45 min",
    i: ["2 lb boneless chicken thighs, in pieces", "1/2 cup plain yogurt", "1/2 cup raw cashews, soaked in hot water 15 minutes", "3 tbsp ghee or butter", "1 onion, finely diced", "4 cloves garlic, 1 tbsp ginger, grated", "2 tsp garam masala, 1 tsp cumin, 1 tsp coriander, 1/2 tsp turmeric", "1 cup chicken broth", "1/2 cup heavy cream", "Salt, cilantro", "2 cups basmati rice"],
    s: ["Blend the soaked cashews with the yogurt until smooth.", "Melt the ghee and cook the onion 8 minutes until soft and golden. Add the garlic, ginger and spices for 1 minute.", "Add the chicken and stir 3 minutes, then the broth. Simmer 15 minutes.", "Stir in the cashew-yogurt and cream and simmer gently 5 minutes. Season. Serve with rice."],
    k: "Freezes 3 months (rice separately). Very gentle, no chile heat." },

  "Baked chicken taquitos": { y: "Makes about 16", t: "35 min",
    i: ["3 cups cooked chicken, shredded", "4 oz cream cheese, softened", "1 cup shredded cheddar or Mexican blend", "1/2 cup salsa", "1 tsp cumin, 1/2 tsp chili powder, 1/2 tsp garlic powder", "16 corn tortillas", "Oil spray", "Salsa, guacamole, sour cream for dipping"],
    s: ["Heat the oven to 425°F and line a sheet pan.", "Mix the chicken, cream cheese, cheese, salsa and spices.", "Warm the tortillas (wrapped in a damp towel, 1 minute in the microwave) so they don't crack.", "Put 2 tablespoons of filling along one edge, roll tightly and set seam-side down. Spray with oil.", "Bake 15–18 minutes until crisp and golden."],
    k: "Freeze baked taquitos; reheat at 425°F for 10–12 minutes from frozen." },
};

// The recipe for a dish on her menu: the one her organizers wrote, or the library's for a library dish.
export function recipeFor(dish, MEALS) {
  const lib = dish.libraryId && MEALS.find((m) => m.id === dish.libraryId);
  return RECIPES[dish.name] || (lib && RECIPES[lib.name]) || null;
}
