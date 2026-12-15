/* EmberLog official recipes by Pebbles & Ember.
   Every new recipe starts as approved:false (a DRAFT). Drafts are hidden from the public.
   To review them in the app, open the site with ?preview=1 at the end of the address.
   To publish one, change approved:false to approved:true.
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
    {t:'Cover loosely with foil and rest for 10 minutes, then slice between the bones.',off:null}],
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
    {t:'Cover loosely with foil and rest for 30 minutes before carving.',off:null}],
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
    {t:'Cover loosely with foil and rest for 15 minutes, then carve.',off:null}],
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
    {t:'Cover loosely with foil and rest for 10 minutes. Slice thin against the grain. The grain changes direction in the middle of the cut, so cut the two halves separately.',off:null}],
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
    {t:'Cover loosely with foil and rest for 5 minutes. Serve warm or chilled.',off:null}],
  notes:'The white protein that seeps out is harmless. A shorter brine and a dry surface help prevent it.',
  adapt:{
    'Grill':{note:'Use indirect heat at about 225°F with a foil packet of wood chips on the coals, and keep the lid closed.',tempF:225,mul:1},
    'Oven':{note:'Bake at 275°F on a rack, about 25–35 minutes to 145°F. No smoke flavor. A pinch of smoked paprika in the brine helps.',tempF:275,mul:0.55}}
},
{
  id:'pe-pizza', approved:true, title:'Wood-Fired Neapolitan-Style Pizza', meat:'Pizza',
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
,
{
  id:'pe-bbq-thighs', approved:true, title:'BBQ Chicken Thighs', meat:'Chicken Thighs',
  summary:'Juicy bone-in thighs with crisp skin and a sticky Dr. Pebbles glaze.',
  cookers:['Smoker','Grill','Oven'], tempF:300, cookMin:80, restMin:10, serves:'4 (8 thighs)', wood:'Apple, cherry or pecan',
  drPebbles:true, sauceNote:'Brush on Dr. Pebbles BBQ Sauce in the last 10–15 minutes, one or two coats.',
  ingredients:['8 bone-in, skin-on chicken thighs (about 3 lb)','1 tbsp kosher salt','1 tbsp brown sugar','2 tsp paprika, 1 tsp garlic powder, 1 tsp onion powder, 1 tsp black pepper','1 tbsp oil','1 cup Dr. Pebbles BBQ Sauce'],
  prep:['Pat the thighs very dry. Trim any loose, overhanging skin.','Mix the salt, sugar and spices. Rub the oil on the thighs, then the seasoning on both sides. For crisper skin, rest them uncovered on a rack in the fridge for 1 hour or longer.','Heat the smoker or grill to 300°F, set up for indirect heat.'],
  steps:[
    {t:'Put the thighs skin side up on the smoker or grill, with space between them.',off:0},
    {t:'Check the temperature of the thickest thigh, away from the bone, after about an hour.',off:60,rem:'Temp check: thighs are done at 175°F or higher'},
    {t:'When the thighs reach about 165°F, brush on the first coat of sauce. Close the lid.',off:65,rem:'Brush on the first coat of sauce'},
    {t:'Brush on a second coat after 5–10 minutes. Pull when the thighs reach 175–185°F and the sauce is tacky, not burnt.',off:75,rem:'Pull the thighs at 175–185°F'},
    {t:'Cover loosely with foil and rest for 10 minutes before serving.',off:null}],
  notes:'165°F is the safe minimum, but dark meat is tender and not rubbery at 175–185°F. Sauce has sugar, so add it late to keep it from burning.',
  adapt:{
    'Grill':{note:'Cook over indirect heat at 300°F with the lid closed. Flip once or twice to keep the skin from burning, then sauce at the end.',tempF:300,mul:1},
    'Oven':{note:'Roast on a rack over a sheet pan at 400°F for 40–50 minutes, then sauce and finish 10 minutes. No smoke flavor, but crisp skin.',tempF:400,mul:0.6}}
},
{
  id:'pe-bbq-breasts', approved:true, title:'BBQ Chicken Breasts', meat:'Chicken Breasts',
  summary:'Brined, so the breasts stay juicy, then glazed with Dr. Pebbles BBQ Sauce.',
  cookers:['Grill','Smoker','Oven'], tempF:350, cookMin:40, restMin:10, serves:'4', wood:'Apple or cherry (a light touch)',
  drPebbles:true, sauceNote:'Brush on Dr. Pebbles BBQ Sauce in the last 8–10 minutes.',
  ingredients:['4 chicken breasts, about 8 oz each (bone-in or boneless)','Brine: 4 cups water and 3 tbsp kosher salt','1 tbsp oil','1 tsp paprika, 1 tsp garlic powder, 1/2 tsp black pepper','3/4 cup Dr. Pebbles BBQ Sauce'],
  prep:['Stir the salt into the water until it dissolves. Submerge the chicken and refrigerate for 30–60 minutes (no longer, or the texture turns spongy).','Rinse and pat dry. Rub with oil and the seasonings.','Heat the grill to 350°F, set up for indirect heat. Even-thickness breasts cook more evenly, so pound thick ends gently if needed.'],
  steps:[
    {t:'Put the breasts on the grill, skin side up if they have skin.',off:0},
    {t:'Start checking at about 25 minutes. Use the thickest part of the breast.',off:25,rem:'Temp check: pull at 160°F'},
    {t:'When the breasts reach about 150°F, brush on sauce and close the lid.',off:30,rem:'Brush on the sauce'},
    {t:'Pull at 160°F. The temperature coasts up to 165°F as the chicken rests.',off:38,rem:'Pull the chicken at 160°F'},
    {t:'Cover loosely with foil and rest for 10 minutes, then slice across the grain.',off:null}],
  notes:'165°F is the safe final temperature. Pulling at 160°F and resting gets you there without drying out lean breast meat. Brushing sauce too early burns the sugar.',
  adapt:{
    'Smoker':{note:'Cook at 275–325°F. It takes a bit longer and picks up more smoke. Pull at 160°F, then rest.',tempF:300,mul:1.4},
    'Oven':{note:'Roast at 400°F on a rack for 22–30 minutes, sauce in the last 8 minutes. No smoke flavor.',tempF:400,mul:0.7}}
},
{
  id:'pe-rotisserie-chicken', approved:true, title:'Rotisserie Chicken', meat:'Whole Chicken', needsRot:true,
  summary:'A whole bird turning on the spit. Self-basting, golden and very juicy.',
  cookers:['Smoker','Grill','Rotisserie'], tempF:350, cookMin:100, restMin:15, serves:'4', wood:'Apple, cherry or pecan (optional)',
  drPebbles:true, sauceNote:'For a glaze, brush with Dr. Pebbles BBQ Sauce in the last 10 minutes.',
  ingredients:['1 whole chicken, 4–5 lb','1 tbsp kosher salt','2 tbsp oil or softened butter','Rub: 2 tsp paprika, 1 tsp garlic powder, 1 tsp onion powder, 1 tsp black pepper, 1/2 tsp dried thyme','1 lemon and a few garlic cloves, optional, for the cavity','Butcher twine'],
  prep:['Pat the chicken completely dry. Salt it and leave it uncovered in the fridge for several hours or overnight for the best skin.','Truss the bird: tie the legs together and tuck the wing tips, so nothing flaps or burns while it turns.','Slide it onto the spit, centered and tight, and lock it in with the forks. It should spin smoothly and not wobble.','Heat the grill or smoker to 350°F. On a grill, set up indirect heat with a drip pan under the bird. Rub the bird with the oil and seasoning.'],
  steps:[
    {t:'Mount the spit and start the rotisserie motor. Close the lid.',off:0},
    {t:'Check the temperature after about 75 minutes. Check the breast and the thigh, away from the bone.',off:75,rem:'Temp check: breast and thigh'},
    {t:'Pull when the breast is 165°F and the thighs are 175°F or higher. Total time is usually 1 1/2 to 2 hours.',off:100,rem:'Pull the chicken: breast 165°F, thighs 175°F+'},
    {t:'Rest on the spit for 5 minutes, then take it off, cover loosely with foil, and rest 10 more minutes before carving.',off:null}],
  notes:'Balance matters. If the bird wobbles on the spit, the motor strains and it cooks unevenly. Keep your hands and sleeves clear of the turning spit, and use heat-safe gloves to handle it.',
  adapt:{
    'Grill':{note:'Use the rotisserie burner or set coals on both sides with a drip pan in the middle. Keep the lid closed and the heat around 350°F.',tempF:350,mul:1},
    'Rotisserie':{note:'Follow the heat and time guide for your unit. Most run at around 350°F. Cook until the breast is 165°F and the thighs 175°F.',tempF:350,mul:1}}
},
{
  id:'pe-cedar-salmon', approved:true, title:'Cedar Plank Salmon', meat:'Salmon',
  summary:'Salmon steamed gently on a hot cedar plank, with a sweet maple and mustard glaze.',
  cookers:['Grill','Smoker','Oven'], tempF:400, cookMin:25, restMin:3, serves:'4', wood:'Cedar plank (soaked)',
  drPebbles:false,
  ingredients:['1 untreated cedar plank, about 6 x 14 inches (made for cooking)','1.5–2 lb salmon fillet, skin on','Glaze: 2 tbsp maple syrup, 2 tbsp Dijon mustard, 1 tbsp soy sauce, 1 tsp minced garlic','Salt and black pepper','Lemon wedges and chopped chives for serving'],
  prep:['Soak the plank in water for at least 1 hour, weighted so it stays under.','Whisk the glaze. Pat the salmon dry and season with salt and pepper.','Heat the grill to 400°F with direct and indirect zones.'],
  steps:[
    {t:'Set the plank on the hot grates for 3–4 minutes until it crackles and starts to smoke. Flip it.',off:0},
    {t:'Place the salmon skin side down on the plank. Brush on half the glaze. Move the plank to the indirect zone and close the lid.',off:5},
    {t:'Brush on the rest of the glaze after 10 minutes. Keep a spray bottle of water handy in case the plank flares up.',off:15,rem:'Brush on the rest of the glaze'},
    {t:'Check at 20 minutes. The USDA safe temperature is 145°F. Many people prefer to pull at 130–135°F for a softer, more tender fillet.',off:20,rem:'Temp check: salmon is done at 145°F (130–135°F if you like it softer)'},
    {t:'Cover loosely with foil and rest for 3 minutes on the plank. Serve with lemon and chives.',off:null}],
  notes:'Use plain, untreated cedar planks sold for cooking, not building lumber. Never leave a smoking plank unattended. A plank can catch fire, so keep water nearby.',
  adapt:{
    'Smoker':{note:'Run the smoker at 400°F if it can get there. Soak the plank and cook as written. If your smoker tops out lower, cook at 350°F for about 30 minutes.',tempF:400,mul:1},
    'Oven':{note:'Soak the plank and bake at 400°F for 15–20 minutes, to 145°F. Place the plank on a sheet pan in case it chars.',tempF:400,mul:0.8}}
},
{
  id:'pe-shrimp-skewers', approved:true, title:'Grilled Shrimp Skewers', meat:'Shrimp',
  summary:'Garlicky lemon shrimp, charred and ready in under 10 minutes.',
  cookers:['Grill','Griddle','High butane burner'], tempF:450, cookMin:8, restMin:1, serves:'4', wood:'',
  drPebbles:true, sauceNote:'For a sweet-smoky twist, brush Dr. Pebbles BBQ Sauce on in the last minute.',
  ingredients:['1.5 lb large shrimp (16/20 count), peeled and deveined, tails on or off','3 tbsp olive oil','3 cloves garlic, minced','Zest and juice of 1 lemon','1 tsp paprika (smoked if you have it), 1/2 tsp kosher salt, 1/2 tsp black pepper','Skewers: metal, or wooden soaked in water for 30 minutes'],
  prep:['Toss the shrimp with the oil, garlic, lemon zest, paprika, salt and pepper. Marinate for 15–30 minutes (add the lemon juice only at the end, because acid turns shrimp mushy).','Thread 5–6 shrimp on each skewer, with the shrimp in a flat row and two skewers per row if you want them easy to flip.','Heat the grill to 450°F and oil the grates.'],
  steps:[
    {t:'Lay the skewers on the hot grill.',off:0},
    {t:'Cook 2–3 minutes per side. The shrimp are done when they turn pink and opaque and curl into a loose C shape. An O shape means overcooked.',off:null},
    {t:'Take them off right away. Squeeze the lemon juice over the top.',off:null}],
  notes:'Shrimp go from perfect to rubbery in about a minute. Watch the color, not the clock.',
  adapt:{
    'Griddle':{note:'Cook directly on a very hot oiled griddle, about 2 minutes per side, without skewers if you like.',tempF:450,mul:1},
    'High butane burner':{note:'Use a very hot cast iron pan or flat plate on the burner, and work in batches.',tempF:450,mul:1}}
},
{
  id:'pe-smoked-trout', approved:true, title:'Smoked Trout', meat:'Trout',
  summary:'Brined, air-dried and slow smoked until flaky. Great warm, or flaked into dip.',
  cookers:['Smoker','Grill'], tempF:200, cookMin:120, restMin:10, serves:'4', wood:'Alder, apple or cherry',
  drPebbles:false,
  ingredients:['4 whole dressed trout (about 12 oz each), or 4 trout fillets','Brine: 4 cups cold water, 1/4 cup kosher salt, 1/4 cup brown sugar, 1 bay leaf, 1 tsp black peppercorns','Neutral oil for brushing','Lemon wedges and fresh dill for serving'],
  prep:['Stir the brine until the salt and sugar dissolve. Submerge the trout and refrigerate for 4–8 hours (about 1 hour for fillets).','Rinse, then pat dry. Place on a rack and let them air-dry in the fridge, uncovered, for 1–2 hours until the surface looks tacky and glossy.','Heat the smoker to 200°F.'],
  steps:[
    {t:'Brush the trout lightly with oil and put them on the smoker.',off:0},
    {t:'Check the thickest part after 90 minutes. The USDA safe temperature for fish is 145°F.',off:90,rem:'Temp check: trout should reach 145°F'},
    {t:'Pull at 145°F, when the flesh flakes easily. Cover loosely with foil and rest 10 minutes.',off:120,rem:'Pull the trout at 145°F'},
    {t:'Serve warm, or chill and flake into a dip or salad. Keep leftovers refrigerated and eat within 3–4 days.',off:null}],
  notes:'Trout is delicate, so keep the heat low. The brine and the tacky surface (pellicle) help the smoke stick and keep the fish moist.',
  adapt:{
    'Grill':{note:'Use indirect heat at about 200–225°F with a foil packet of wood chips on the coals. Keep the lid closed and check at 60–75 minutes.',tempF:225,mul:0.8}}
},
{
  id:'pe-whole-fish', approved:true, title:'Grilled Whole Fish', meat:'Whole Fish',
  summary:'A whole branzino or snapper with lemon and herbs. Crisp skin and moist, flaky meat.',
  cookers:['Grill','Oven'], tempF:450, cookMin:18, restMin:3, serves:'2 (two 1–1.5 lb fish)', wood:'',
  drPebbles:false,
  ingredients:['2 whole fish such as branzino, red snapper or sea bass, 1–1.5 lb each, scaled and gutted','3 tbsp olive oil, plus more for the grates','Kosher salt and black pepper','1 lemon, sliced','Fresh parsley, thyme or dill, a few sprigs','2 cloves garlic, sliced'],
  prep:['Pat the fish very dry, inside and out. Cut 3 diagonal slashes through the skin on each side, down to the bone.','Rub with olive oil and season well, including inside the cavity. Stuff with lemon slices, herbs and garlic.','Heat the grill to 450°F and clean the grates well. Oil them with a folded paper towel held in tongs.'],
  steps:[
    {t:'Place the fish on the grill over direct heat and leave them alone.',off:0},
    {t:'Cook 7–9 minutes, until the skin releases from the grates easily. If it sticks, give it another minute. Flip carefully with a wide spatula.',off:8,rem:'Flip the fish'},
    {t:'Cook another 6–8 minutes. The thickest part near the backbone should read 140–145°F, and the flesh should flake.',off:15,rem:'Temp check: fish is done at 140–145°F near the bone'},
    {t:'Cover loosely with foil and rest 3 minutes. Lift the fillets off the bone to serve, with the lemon and pan juices.',off:null}],
  notes:'The USDA safe temperature for fish is 145°F. Oiled, hot, clean grates are the secret to not losing the skin. A grill basket helps if you are nervous about flipping.',
  adapt:{
    'Oven':{note:'Roast on an oiled sheet pan at 450°F for 18–22 minutes, turning once if you like. Finish under the broiler for 2 minutes for crisp skin.',tempF:450,mul:1.1}}
},
{
  id:'pe-fish-tacos', approved:true, title:'Griddle Fish Tacos', meat:'White Fish',
  summary:'Seared white fish, crunchy slaw and a lime crema, ready in about 30 minutes.',
  cookers:['Griddle','Grill','High butane burner'], tempF:425, cookMin:12, restMin:2, serves:'4 (8 tacos)', wood:'',
  drPebbles:true, sauceNote:'Stir a spoonful of Dr. Pebbles BBQ Sauce into the crema for a smoky-sweet twist.',
  ingredients:['1.5 lb firm white fish such as cod, mahi-mahi or halibut, cut into strips','1 tbsp oil','Seasoning: 1 tsp chili powder, 1 tsp cumin, 1 tsp smoked paprika, 1/2 tsp garlic powder, 3/4 tsp salt','8 small corn or flour tortillas','Slaw: 2 cups shredded cabbage, 1/4 cup chopped cilantro, juice of 1 lime, pinch of salt','Crema: 1/2 cup sour cream or Greek yogurt, juice of 1 lime, 1 tsp hot sauce','Sliced avocado and lime wedges, for serving'],
  prep:['Pat the fish dry and toss with the oil and seasoning.','Toss the slaw ingredients together. Stir the crema.','Heat the griddle to about 425°F and oil it lightly.'],
  steps:[
    {t:'Lay the fish strips on the hot griddle, with space between them.',off:null},
    {t:'Cook about 3 minutes per side, until browned and opaque. The USDA safe temperature is 145°F.',off:null},
    {t:'Warm the tortillas on the griddle for 20–30 seconds per side.',off:null},
    {t:'Fill each tortilla with fish, slaw, crema and avocado. Serve with lime wedges.',off:null}],
  notes:'Use thick, firm fillets, which hold together on the griddle. Thin delicate fish like tilapia will break apart.',
  adapt:{
    'Grill':{note:'Grill the fish on an oiled grill basket or a cast iron pan on the grates, over medium-high direct heat, 3–4 minutes per side.',tempF:425,mul:1},
    'High butane burner':{note:'Use a hot cast iron pan or flat plate on the burner and cook in batches.',tempF:425,mul:1}}
},
{
  id:'pe-swordfish-tuna', approved:true, title:'Grilled Swordfish or Tuna Steaks', meat:'Swordfish / Tuna',
  summary:'Thick, meaty steaks on a very hot grill. Quick, with a lemon-herb finish.',
  cookers:['Grill','Griddle','High butane burner'], tempF:500, cookMin:10, restMin:3, serves:'4', wood:'',
  drPebbles:false,
  ingredients:['4 swordfish or tuna steaks, 1–1.5 inches thick (6–8 oz each)','3 tbsp olive oil','Kosher salt and black pepper','Zest and juice of 1 lemon','1 tbsp chopped fresh parsley or oregano','1 clove garlic, minced'],
  prep:['Take the steaks out of the fridge 15 minutes ahead. Pat dry.','Rub with 1 tbsp of the oil and season generously.','Mix the rest of the oil with the lemon zest and juice, herbs and garlic for a finishing drizzle.','Heat the grill to high, about 500°F, and oil the grates.'],
  steps:[
    {t:'Put the steaks on the hot grill and close the lid.',off:0},
    {t:'Swordfish: grill 4–5 minutes per side until it reaches 145°F, the USDA safe temperature. It should be opaque and just firm.',off:null},
    {t:'Tuna: for a rare center, sear 1–2 minutes per side so the middle stays red. For medium, grill 3–4 minutes per side.',off:null},
    {t:'Cover loosely with foil and rest 3 minutes. Spoon the lemon-herb mixture over the top and serve.',off:null}],
  notes:'Tuna cooked rare to medium-rare in the center is a personal-risk choice. Buy fish labeled sushi-grade or sashimi-grade from a trusted fish counter if you plan to eat it rare. The USDA recommends 145°F for all fish. Swordfish and tuna are best not overcooked, because they dry out fast.',
  adapt:{
    'Griddle':{note:'Cook on a very hot oiled griddle, the same times as written.',tempF:500,mul:1},
    'High butane burner':{note:'Use a cast iron pan or a flat plate heated until smoking hot. Cook the same times, one or two steaks at a time.',tempF:500,mul:1}}
},
{
  id:'pe-grilled-veggies', approved:true, title:'Grilled Vegetables', meat:'Vegetables',
  summary:'Charred, smoky and sweet. Zucchini, peppers, onions, asparagus and corn.',
  cookers:['Grill','Griddle','Smoker','Oven'], tempF:400, cookMin:15, restMin:0, serves:'4–6', wood:'Optional: a little apple or hickory',
  drPebbles:false,
  ingredients:['2 zucchini or yellow squash, cut lengthwise into 1/2-inch planks','2 bell peppers, cut into large flat pieces','1 red onion, cut into thick rings (keep the rings together with a toothpick)','1 bunch asparagus, ends trimmed','2 ears of corn, shucked','4 tbsp olive oil','1 tsp kosher salt, 1/2 tsp black pepper, 1/2 tsp garlic powder','Optional finish: a squeeze of lemon, balsamic glaze or fresh herbs'],
  prep:['Toss the vegetables with the oil and seasonings. Cut them large so they do not fall through the grates.','Heat the grill to 400°F, set up for direct heat. Clean and oil the grates.'],
  steps:[
    {t:'Start the corn and onion first, since they take the longest. Grill 10–12 minutes, turning often.',off:0},
    {t:'Add the peppers and zucchini after 3–4 minutes. Grill 4–5 minutes per side, until tender with grill marks.',off:4,rem:'Add the peppers and zucchini'},
    {t:'Add the asparagus for the last 5–6 minutes, turning once or twice.',off:8,rem:'Add the asparagus'},
    {t:'Take each vegetable off when it is tender and lightly charred. Serve warm or at room temperature, with lemon or balsamic.',off:null}],
  notes:'Vegetables are done by feel: tender when pierced, with charred edges. Keep the pieces about the same size so they cook evenly.',
  adapt:{
    'Griddle':{note:'Cook on a hot oiled griddle at about 400°F. Use thinner slices, and expect 4–6 minutes per side.',tempF:400,mul:0.9},
    'Smoker':{note:'Smoke at 350°F or higher, for a mild smoky flavor. It takes about 25–35 minutes. Use a grill grate or basket.',tempF:350,mul:1.5},
    'Oven':{note:'Roast on sheet pans at 425°F for 20–30 minutes, turning once. No char, but still sweet.',tempF:425,mul:1.6}}
},
{
  id:'pe-grilled-portobello', approved:true, title:'Grilled Portobello Mushrooms', meat:'Mushrooms',
  summary:'Meaty marinated caps with a smoky char. Great as a burger or a main dish.',
  cookers:['Grill','Griddle','Oven'], tempF:400, cookMin:14, restMin:2, serves:'4', wood:'',
  drPebbles:true, sauceNote:'For a barbecue version, brush on Dr. Pebbles BBQ Sauce in the last 2 minutes. (Check the label if you need it to be vegetarian.)',
  ingredients:['4 large portobello mushroom caps, stems removed, gills scraped out with a spoon (optional)','Marinade: 1/4 cup olive oil, 3 tbsp balsamic vinegar, 2 cloves minced garlic, 1 tbsp soy sauce, 1 tsp dried thyme, 1/2 tsp black pepper','Salt for finishing','Serve on buns with lettuce, tomato and a slice of cheese, or sliced over greens'],
  prep:['Wipe the mushrooms clean with a damp towel. Do not soak them in water.','Whisk the marinade. Marinate the caps for 20–30 minutes, turning once.','Heat the grill to 400°F with direct heat. Oil the grates.'],
  steps:[
    {t:'Place the caps on the grill gill side up, then close the lid.',off:0},
    {t:'Grill 6–7 minutes. Brush on a little leftover marinade when you flip them.',off:6,rem:'Flip the mushrooms'},
    {t:'Grill another 5–7 minutes, until tender, juicy and nicely browned. Add the cheese in the last minute if you like.',off:null},
    {t:'Rest 2 minutes. Slice, or serve whole on buns.',off:null}],
  notes:'Mushrooms hold lots of water, so they shrink as they cook. Grilling gill side up first keeps the juices in the cap.',
  adapt:{
    'Griddle':{note:'Cook on a hot oiled griddle with a lid or a pan placed on top to steam them. About 5–6 minutes per side.',tempF:400,mul:0.9},
    'Oven':{note:'Roast gill side up on a sheet pan at 425°F for 18–22 minutes, flipping once.',tempF:425,mul:1.3}}
}
];
