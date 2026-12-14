/* EmberLog official recipes by Pebbles & Ember.
   Every recipe starts as approved:true (a DRAFT). Drafts are hidden from the public.
   To review them in the app, open the site with ?preview=1 at the end of the address.
   To publish one, change approved:true to approved:true.
   Community Picks: add community:true and by:'Their Name' to a recipe.
   off = minutes into the cook (used for "Cook this" reminders). rem = short reminder text. */
window.EMBER_RECIPES = [
{
  id:'pe-brisket', approved:true, title:'Texas-Style Smoked Brisket', meat:'Brisket',
  summary:'Salt, pepper and patience. A big, bark-covered whole packer brisket, wrapped or unwrapped.',
  cookers:['Smoker','Grill','Oven'], tempF:225, cookMin:840, restMin:90, serves:'12–16', wood:'Oak or post oak',
  drPebbles:false,
  ingredients:['1 whole packer brisket, 12–14 lb','1/4 cup coarse kosher salt','1/4 cup coarse black pepper (16-mesh if you can find it)','1 tbsp garlic powder (optional)','Spritz: 1 cup apple cider vinegar + 1 cup water in a spray bottle','A pan of water for the cooker (see Notes)','Butcher paper for wrapping (pink or peach, not waxed), or foil'],
  prep:['Trim the hard fat from the flat and cut the fat cap down to about 1/4 inch.','Mix the salt, pepper and garlic powder. Coat the brisket on every side.','Rest it on a rack in the fridge, uncovered, for 2 hours up to overnight.','Heat your smoker to 225°F with oak. Set a pan of water inside the cooker, near the heat, and keep it filled.'],
  steps:[
    {t:'Put the brisket on the smoker at 225°F, fat side toward the main heat source.',off:0},
    {t:'After 2 hours, spritz when any spots look dry. Keep the lid closed as much as you can, and top off the water pan.',off:120,rem:'Spritz, check the bark and top off the water pan'},
    {t:'Around 4 hours, check the bark and the water pan. The bark should be getting dark and set.',off:240,rem:'Check the bark, the water pan and the internal temp'},
    {t:'THE STALL: somewhere around 150–170°F the temperature stops rising for hours. You have two choices. Wrap: once the bark is set, wrap tightly in butcher paper (keeps the bark firmer) or foil (fastest, softer bark) to push through the stall and shave hours off the cook. Or do not wrap: leave it bare for the firmest bark and the most smoke, and be patient, since it takes noticeably longer.',off:360,rem:'Stall check: wrap now (paper or foil) or keep going unwrapped?'},
    {t:'Keep cooking until the probe slides in with almost no resistance. It is ready between 202°F and 205°F.',off:720,rem:'Start probing for tenderness (ready at 202–205°F)'},
    {t:'Rest, still wrapped (or tented in foil if you did not wrap), in a cooler or a warm oven for at least 1 hour, up to 2.',off:null},
    {t:'Slice against the grain, about as thick as a pencil.',off:null}],
  notes:'Ready at 202–205°F, but go by feel: the probe should slide in like it is going into soft butter. Time is only a guide. At 225°F plan on roughly 1 to 1.5 hours per pound, less if you wrap and more if you do not, and every brisket runs differently. Water pan: keep a pan of water inside the cooker next to the heat source. It adds humidity, helps hold the cooker temperature steady, and keeps the surface of the meat from drying out. The USDA minimum is 145°F, but brisket has to reach about 202°F to turn tender.',
  adapt:{
    'Grill':{note:'Bank charcoal on one side with wood chunks on the coals and put the brisket on the cool side with the lid vents mostly closed. Put a pan of water under or beside the meat. Add a handful of coals each hour to hold 225°F.',tempF:225,mul:1.05},
    'Oven':{note:'Use a 225°F oven with the brisket on a rack over a pan with a little water. You will not get smoke flavor, and the bark will be softer. Wrapping works the same way.',tempF:225,mul:1}}
},
{
  id:'pe-pulled-pork', approved:true, title:'Smoked Pulled Pork Shoulder', meat:'Pork Butt / Shoulder',
  summary:'Juicy, pull-apart pork with a dark, sweet bark.',
  cookers:['Smoker','Grill','Oven'], tempF:250, cookMin:600, restMin:60, serves:'10–14', wood:'Hickory, apple or cherry',
  drPebbles:true, sauceNote:'Toss the pulled pork with Dr. Pebbles BBQ Sauce, or serve it on the side.',
  ingredients:['1 bone-in pork butt (Boston butt), 8–10 lb','Yellow mustard for a binder (about 2 tbsp)','Rub: 1/4 cup brown sugar, 2 tbsp paprika, 2 tbsp kosher salt, 1 tbsp black pepper, 1 tbsp garlic powder, 1 tbsp onion powder, 1 tsp cayenne (optional)','Spritz: apple juice and apple cider vinegar, half and half','Dr. Pebbles BBQ Sauce, for finishing'],
  prep:['Pat the pork dry. Rub the mustard over it, then coat well with the rub.','Let it sit at room temperature while the smoker heats to 250°F.'],
  steps:[
    {t:'Put the pork on, fat cap up.',off:0},
    {t:'After the bark sets, about 3 hours in, spritz every hour or so.',off:180,rem:'Spritz and check the bark'},
    {t:'The stall hits at about 150–170°F. Stay patient, or wrap in foil or paper at about 165°F to push through it.',off:360,rem:'Temp check. In the stall? Wrap now if you want to speed up'},
    {t:'Cook until the internal temp is 195–205°F and a probe slides in like butter.',off:540,rem:'Start probing for tenderness (195–205°F)'},
    {t:'Rest for 1 hour, wrapped, in a cooler or warm oven.',off:null},
    {t:'Pull the meat apart by hand, discarding the bone and any large fat. Mix with some of the juices and sauce.',off:null}],
  notes:'Pork is safe at 145°F, but a shoulder needs 195–205°F to pull easily.',
  adapt:{
    'Grill':{note:'Set up two-zone indirect heat with charcoal on one side and wood chunks on the coals. Keep the pork on the cool side and add coals as needed to hold 250°F.',tempF:250,mul:1.05},
    'Oven':{note:'Roast at 275°F on a rack in a pan, wrapping it in foil at about 165°F. Expect around 7–8 hours. No smoke flavor, but still very tender.',tempF:275,mul:0.8}}
},
{
  id:'pe-stl-ribs', approved:true, title:'St. Louis-Style Smoked Ribs', meat:'St. Louis Ribs',
  summary:'Tender ribs with a little bite, wrapped for juiciness and glazed at the end.',
  cookers:['Smoker','Grill','Oven'], tempF:250, cookMin:330, restMin:10, serves:'3–4', wood:'Hickory, cherry or apple',
  drPebbles:true, sauceNote:'Glaze the ribs with Dr. Pebbles BBQ Sauce in the last 20–30 minutes.',
  ingredients:['1 rack St. Louis-cut pork spare ribs, 2.5–3.5 lb','Yellow mustard, about 1 tbsp','Rub: 2 tbsp brown sugar, 1 tbsp paprika, 1 tbsp kosher salt, 2 tsp black pepper, 1 tsp garlic powder, 1 tsp onion powder','For the wrap: 4 tbsp butter, 1/4 cup brown sugar, 1/4 cup honey','Dr. Pebbles BBQ Sauce'],
  prep:['Pull the thin membrane off the back of the ribs, using a paper towel for grip.','Smear the mustard on both sides and season with the rub.','Heat the smoker to 250°F.'],
  steps:[
    {t:'Put the ribs on, meat side up. Smoke unwrapped for about 3 hours.',off:0},
    {t:'When the bark is set and a dark mahogany color, lay each rack on foil with the butter, brown sugar and honey, then wrap tightly.',off:180,rem:'Wrap the ribs in foil with butter, brown sugar and honey'},
    {t:'Return the wrapped ribs to the smoker for about 1.5 hours.',off:null},
    {t:'Unwrap, brush with sauce and put back for 20–30 minutes until it sets and turns tacky.',off:270,rem:'Unwrap, sauce and finish'},
    {t:'Check for doneness: the rack should bend and the surface crack when you pick it up with tongs, and a probe should slide in easily (about 195–203°F).',off:300,rem:'Check doneness: bend test and probe'},
    {t:'Rest for 10 minutes, then slice between the bones.',off:null}],
  notes:'Pork is safe at 145°F, but ribs need to go much higher to get tender. Trust the bend test and the probe more than the clock.',
  adapt:{
    'Grill':{note:'Cook over indirect heat at 250°F with wood chunks on the coals, with the ribs on the cool side. Wrap and sauce the same way.',tempF:250,mul:1},
    'Oven':{note:'Bake at 275°F on a foil-lined sheet with a rack, wrapping at the same point. No smoke flavor. Add a small amount of smoked paprika to the rub.',tempF:275,mul:0.85}}
},
{
  id:'pe-spatchcock-turkey', approved:true, title:'Spatchcock Smoked Turkey', meat:'Whole Turkey',
  summary:'A flattened bird that cooks evenly and fast, with crisp skin and juicy breast.',
  cookers:['Smoker','Grill','Oven'], tempF:275, cookMin:165, restMin:30, serves:'8–10', wood:'Apple, cherry or pecan',
  drPebbles:false,
  ingredients:['1 whole turkey, 12–14 lb, fully thawed','Dry brine: about 1 tbsp kosher salt per 4 lb of turkey (use Diamond Crystal; use half as much if using Morton)','2 tbsp olive oil or melted butter','Rub: 1 tbsp paprika, 2 tsp black pepper, 2 tsp garlic powder, 1 tsp onion powder, 1 tsp dried thyme'],
  prep:['Cut out the backbone with sturdy kitchen shears. Flip the bird, then press hard on the breastbone until it lies flat.','Dry brine: rub salt all over and under the skin, then rest in the fridge, uncovered, for 24–48 hours.','Pat very dry. Coat with the oil and then the rub.','Heat the smoker to 275°F. Do not stuff the bird.'],
  steps:[
    {t:'Put the turkey on skin side up, with the thick breast pointing away from the hottest part of the cooker.',off:0},
    {t:'Check the temperature of the breast and the thigh, away from the bone, after 2 hours.',off:120,rem:'Temp check: breast and thigh'},
    {t:'Pull the turkey when the breast reaches 160°F. It will climb to 165°F while it rests. Thighs are best at 175°F or higher.',off:150,rem:'Temp check: pull the breast at 160°F, thighs 175°F+'},
    {t:'Rest for 30 minutes before carving.',off:null}],
  notes:'165°F is the safe minimum in every part of the bird. If the skin is not crisp enough, raise the cooker to 400°F for the last 10–15 minutes.',
  adapt:{
    'Grill':{note:'Use indirect heat with the bird on the cool side, about 275°F, with a few wood chunks on the coals. Rotate once halfway.',tempF:275,mul:1},
    'Oven':{note:'Roast on a rack in a sheet pan at 400°F. A spatchcocked bird takes roughly 80–100 minutes. No smoke flavor, but crisp skin.',tempF:400,mul:0.55}}
},
{
  id:'pe-whole-chicken', approved:true, title:'Smoked Whole Chicken', meat:'Whole Chicken',
  summary:'A simple, juicy smoked bird with golden skin.',
  cookers:['Smoker','Grill','Oven'], tempF:275, cookMin:135, restMin:15, serves:'4', wood:'Apple, cherry or pecan',
  drPebbles:true, sauceNote:'Brush with Dr. Pebbles BBQ Sauce in the last 10 minutes if you like a glaze.',
  ingredients:['1 whole chicken, 4–5 lb','1 tbsp kosher salt','2 tbsp oil or melted butter','Rub: 2 tsp paprika, 1 tsp garlic powder, 1 tsp onion powder, 1 tsp black pepper, 1/2 tsp dried thyme'],
  prep:['Pat the chicken completely dry. For the crispiest skin, salt it and leave it uncovered in the fridge for several hours or overnight.','Rub with the oil, then the seasoning.','Heat the smoker to 275°F.'],
  steps:[
    {t:'Put the chicken on breast side up.',off:0},
    {t:'Check the temperature of the breast and the thigh, away from the bone, after about 90 minutes.',off:90,rem:'Temp check: breast and thigh'},
    {t:'Pull when the breast is 160°F (it rises to 165°F as it rests) and the thighs are 175°F or higher.',off:120,rem:'Pull when the breast hits 160°F and thighs hit 175°F+'},
    {t:'Rest for 15 minutes, then carve.',off:null}],
  notes:'165°F is the safe minimum. Dark meat tastes best at 175°F and higher.',
  adapt:{
    'Grill':{note:'Cook over indirect heat at about 275°F, with a few wood chunks on the coals. Keep the lid closed.',tempF:275,mul:1},
    'Oven':{note:'Roast at 425°F on a rack, for about 60–75 minutes. No smoke flavor, but crisp skin.',tempF:425,mul:0.55}}
},
{
  id:'pe-wings', approved:true, title:'Smoked and Crisped Chicken Wings', meat:'Chicken Wings',
  summary:'Smoke first, then high heat for crisp skin.',
  cookers:['Smoker','Grill','Oven'], tempF:250, cookMin:80, restMin:5, serves:'4', wood:'Cherry, apple or hickory',
  drPebbles:true, sauceNote:'Toss the finished wings in Dr. Pebbles BBQ Sauce.',
  ingredients:['3 lb chicken wings, split into drumettes and flats','1 tbsp baking powder (aluminum-free)','1 tbsp kosher salt','1 tsp black pepper, 1 tsp garlic powder, 1 tsp paprika','Dr. Pebbles BBQ Sauce, for tossing'],
  prep:['Pat the wings very dry.','Toss them with the baking powder, salt and seasonings until evenly coated. Rest uncovered on a rack in the fridge for 1 hour or more.','Heat the smoker to 250°F.'],
  steps:[
    {t:'Put the wings on the smoker in a single layer with space between them.',off:0},
    {t:'After 1 hour, raise the cooker to 400–425°F to crisp the skin.',off:60,rem:'Raise the cooker to 400–425°F to crisp the wings'},
    {t:'Cook another 15–25 minutes until the skin is crisp and golden, and the internal temp is at least 165°F (175–195°F is better).',off:75,rem:'Temp check: wings should be 175°F or more'},
    {t:'Toss in sauce and serve right away.',off:null}],
  notes:'Wings are safe at 165°F, but go higher for a better texture. The baking powder dries the skin so it crisps.',
  adapt:{
    'Grill':{note:'Cook indirect at 250°F with wood chunks for about an hour, then move the wings over direct heat for a few minutes per side to crisp.',tempF:250,mul:1},
    'Oven':{note:'Bake on a rack at 250°F for 30 minutes, then 425°F for 30–40 minutes until crisp. No smoke flavor.',tempF:425,mul:0.9}}
},
{
  id:'pe-tri-tip', approved:true, title:'Reverse-Seared Tri-Tip', meat:'Tri-Tip',
  summary:'Gentle smoke to 115°F, then a ripping-hot sear. Medium-rare in about an hour.',
  cookers:['Smoker','Grill','Oven'], tempF:225, cookMin:60, restMin:10, serves:'4–6', wood:'Oak (classic), or hickory',
  drPebbles:false,
  ingredients:['1 tri-tip, 2–2.5 lb','Rub: 1 tbsp kosher salt, 1 tbsp coarse black pepper, 2 tsp garlic powder, 1 tsp paprika','1 tbsp oil for the sear'],
  prep:['Trim the thick fat cap to about 1/4 inch. Season on all sides and let sit for 45 minutes, or salt it ahead and refrigerate uncovered. Heat the smoker to 225°F, and get your searing setup ready.'],
  steps:[
    {t:'Smoke the tri-tip until the internal temp reaches 115°F.',off:0},
    {t:'Check the temperature after about 40 minutes. Most reach 115°F in 40–55 minutes.',off:40,rem:'Temp check: take it off at 115°F, then sear'},
    {t:'At 115°F, take it off the smoker. If your smoker can go hot, crank it up to its highest setting and sear the tri-tip right on the grate. If not, sear on a very hot grill, a sear plate or a griddle. Give each side 1–2 minutes until it has a dark crust. It will climb to about 130–135°F for medium-rare.',off:null},
    {t:'Rest for 10 minutes. Slice thin against the grain. The grain changes direction in the middle of the cut, so cut the two halves separately.',off:null}],
  notes:'Pulling at 115°F leaves room for the sear to carry it to about 130–135°F (medium-rare). Check it with your thermometer after the sear. The USDA safe minimum for beef steaks and roasts is 145°F with a 3-minute rest, so medium-rare is a personal choice.',
  adapt:{
    'Grill':{note:'Bank the coals to one side. Cook on the cool side with the lid closed until 115°F, then sear over the hot side or on a sear plate.',tempF:250,mul:1},
    'Oven':{note:'Roast at 250°F on a rack until 115°F, then sear in a very hot cast iron pan or on a griddle sear plate.',tempF:250,mul:1}}
},
{
  id:'pe-chuck-roast', approved:true, title:'Smoked Chuck Roast (Poor Man\'s Brisket)', meat:'Beef Chuck Roast',
  summary:'Brisket-style flavor in half the time, for a weeknight price.',
  cookers:['Smoker','Grill','Oven'], tempF:250, cookMin:360, restMin:45, serves:'6–8', wood:'Oak, hickory or pecan',
  drPebbles:false,
  ingredients:['1 chuck roast, 3–4 lb, at least 2 inches thick','Rub: 2 tbsp kosher salt, 2 tbsp coarse black pepper, 1 tbsp garlic powder, 1 tbsp paprika','1/2 cup beef broth, for the wrap','Butcher paper or foil'],
  prep:['Season the roast on every side.','Heat the smoker to 250°F.'],
  steps:[
    {t:'Put the roast on the smoker.',off:0},
    {t:'Cook until the bark is set and the internal temp reaches about 165°F, usually 3–4 hours.',off:180,rem:'Temp check. Wrap with the beef broth when the bark is set (about 165°F)'},
    {t:'Wrap the roast with the broth in butcher paper or foil, and return it to the smoker.',off:null},
    {t:'Cook until a probe slides in with little resistance, about 200–205°F.',off:300,rem:'Start probing for tenderness (200–205°F)'},
    {t:'Rest, wrapped, for 30–60 minutes, then pull or slice.',off:null}],
  notes:'Beef is safe at 145°F, but chuck needs to reach about 200°F to become tender.',
  adapt:{
    'Grill':{note:'Use indirect heat at 250°F with wood chunks on the coals. Wrap the same way.',tempF:250,mul:1.05},
    'Oven':{note:'Roast at 275°F with the broth in a covered pan after the first 2–3 hours. No smoke flavor, but very tender.',tempF:275,mul:0.8}}
},
{
  id:'pe-smash-burgers', approved:true, title:'Griddle Smash Burgers', meat:'Burgers',
  summary:'Crispy-edged, juicy burgers cooked fast on a hot flat top.',
  cookers:['Griddle','High butane burner','Grill'], tempF:450, cookMin:15, restMin:2, serves:'4', wood:'',
  drPebbles:true, sauceNote:'Mix a spoonful of Dr. Pebbles BBQ Sauce with mayo for a burger sauce.',
  ingredients:['1.25 lb ground beef, 80/20, divided into 4 loosely formed balls (about 5 oz each)','Kosher salt and black pepper','4 slices American cheese','4 potato buns, toasted with butter','Toppings: pickles, thinly sliced onion, shredded lettuce','Burger sauce: 3 tbsp mayo, 1 tbsp Dr. Pebbles BBQ Sauce, a splash of pickle brine'],
  prep:['Keep the beef cold until the moment you cook.','Heat your flat top or cast iron pan until very hot, about 450°F. A light film of oil is enough.','Toast the buns and set out the toppings.'],
  steps:[
    {t:'Put a ball on the griddle and smash it hard and flat with a sturdy spatula or a press. Hold it for 10 seconds.',off:null},
    {t:'Season the top with salt and pepper. Cook about 2 minutes until the edges are dark and crisp.',off:null},
    {t:'Scrape under the patty to keep the crust, and flip. Add the cheese right away.',off:null},
    {t:'Cook another 30–60 seconds. The internal temp must reach 160°F, which is the USDA safe minimum for ground beef.',off:null},
    {t:'Stack on a toasted bun with the sauce and toppings. Serve right away.',off:null}],
  notes:'Ground beef should reach 160°F. Thin smashed patties cook through in a couple of minutes, but check one with a thermometer to be sure.',
  adapt:{
    'High butane burner':{note:'Use a cast iron pan or flat steel plate on the burner. Heat the pan until very hot, then work in batches.',tempF:450,mul:1},
    'Grill':{note:'Use a cast iron pan or flat-top insert set on the grates over high direct heat.',tempF:450,mul:1}}
},
{
  id:'pe-smoked-salmon', approved:true, title:'Hot-Smoked Salmon', meat:'Salmon',
  summary:'Sweet, salty and flaky, with a mild smoke flavor.',
  cookers:['Smoker','Grill','Oven'], tempF:225, cookMin:60, restMin:5, serves:'4', wood:'Alder, apple or cherry',
  drPebbles:false,
  ingredients:['1.5–2 lb salmon fillet, skin on, pin bones removed','Brine: 4 cups cold water, 1/4 cup kosher salt, 1/4 cup brown sugar','Black pepper','Lemon wedges for serving'],
  prep:['Stir the brine until the salt and sugar dissolve. Submerge the salmon and refrigerate for 1–2 hours (up to 4 hours for thick fillets).','Rinse, then pat dry.','Place on a rack and let it air-dry in the fridge, uncovered, for 1 hour, until the surface looks tacky.','Heat the smoker to 225°F.'],
  steps:[
    {t:'Put the salmon on the smoker skin side down, with a light grinding of pepper.',off:0},
    {t:'Check the thickest part after 45 minutes. The USDA safe temperature for fish is 145°F.',off:45,rem:'Temp check: salmon should reach 145°F'},
    {t:'Pull at 145°F. It should flake easily. Some prefer to pull a little earlier, at 140°F, for a softer texture.',off:null},
    {t:'Rest for 5 minutes. Serve warm or chilled.',off:null}],
  notes:'The white protein that seeps out is harmless. A shorter brine and a dry surface help prevent it.',
  adapt:{
    'Grill':{note:'Use indirect heat at about 225°F with a foil packet of wood chips on the coals, and keep the lid closed.',tempF:225,mul:1},
    'Oven':{note:'Bake at 275°F on a rack, about 25–35 minutes to 145°F. No smoke flavor. A pinch of smoked paprika in the brine helps.',tempF:275,mul:0.55}}
},
{
  id:'pe-pizza', approved:false, title:'Wood-Fired Neapolitan-Style Pizza', meat:'Pizza',
  summary:'A 24-hour dough, simple toppings and a screaming-hot oven. Done in about 90 seconds.',
  cookers:['Pizza oven','Oven','Grill'], tempF:800, cookMin:45, restMin:1, serves:'4 pizzas (10–12 inch)', wood:'Seasoned hardwood such as oak or beech (dry and split small)',
  drPebbles:false,
  ingredients:['Dough: 500 g (about 4 cups) 00 flour or bread flour','325 g (1 1/3 cups) room-temperature water','14 g (2 1/2 tsp) fine sea salt','1 g (1/4 tsp) instant dry yeast','Sauce: 1 can (14 oz) whole peeled tomatoes, crushed by hand, with 1/2 tsp salt (no cooking)','Toppings: 8 oz fresh mozzarella, torn and patted dry','Fresh basil and extra-virgin olive oil','Semolina or flour for the pizza peel'],
  prep:['Day before: stir the flour and water until no dry flour remains. Rest 20 minutes.','Add the salt and yeast and knead 8–10 minutes until smooth and elastic. Cover and rest 1 hour.','Divide into 4 balls (about 210 g each). Place them in lightly oiled, covered containers and refrigerate 24–48 hours.','Take the dough out 2 hours before baking and keep it covered at room temperature.','Crush the tomatoes and stir in the salt. Tear the mozzarella and pat it dry so the pizzas do not turn soggy.'],
  steps:[
    {t:'Light the oven and let it preheat. A wood-fired oven takes about 30 minutes, a gas oven 15–20 minutes. Burn small, dry splits, and keep the area around the oven clear.',off:0},
    {t:'Check the stone floor with an infrared thermometer. For Neapolitan-style pizza, aim for 750–850°F.',off:20,rem:'Check the stone temperature. Target 750–850°F (an infrared thermometer is best)'},
    {t:'Stretch one dough ball by hand on a floured surface into a 10–12 inch round. Do not use a rolling pin. Top with 2–3 tablespoons of sauce and a few pieces of mozzarella. Keep toppings light.',off:30,rem:'Oven is ready. Stretch, top and launch the first pizza'},
    {t:'Slide the pizza onto the stone with a floured or semolina-dusted peel. Turn it every 20–30 seconds. It is done in about 60–90 seconds, when the crust is puffed, blistered and spotted with char.',off:null},
    {t:'Rest 1 minute. Add basil and a drizzle of olive oil, slice and serve. Let the floor heat back up for a minute between pizzas.',off:null}],
  notes:'Pizza is done by look, not by thermometer: puffed, blistered crust and bubbling cheese. Do not use parchment paper at wood-fired temperatures, it burns above about 450°F. These oven surfaces are extremely hot, so use a long peel and keep children and pets away. Never leave a fire unattended.',
  adapt:{
    'Oven':{note:'Put a pizza steel or stone on the top-middle rack and preheat your oven to its highest setting, 500–550°F, for a full hour. Bake each pizza 6–8 minutes, using the broiler for the last minute or so to add color. The crust will be chewier than from a pizza oven.',tempF:550,mul:1},
    'Grill':{note:'Preheat a pizza stone or steel on a covered grill over high heat, aiming for 550–650°F, for about 30 minutes. Bake 5–7 minutes per pizza with the lid closed, rotating once.',tempF:600,mul:1}}
}
];
