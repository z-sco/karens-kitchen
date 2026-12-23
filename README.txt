KAREN'S KITCHEN — iPhone & Google Nest Hub Web App (PWA)
========================================================

This folder is ready to publish as a free, full-screen iPhone app that never expires and works offline.

STEP 1: PUBLISH ONLINE (30 SECONDS, FREE)
-----------------------------------------
Option A — Netlify Drop (Fastest):
1. Go to https://app.netlify.com/drop in your browser.
2. Drag and drop this entire "KarensKitchen-PWA" folder onto the page.
3. Copy the https://... link it gives you (you can rename the site to something easy like karens-kitchen.netlify.app).

Option B — GitHub Pages / Cloudflare Pages:
Upload EVERYTHING in this folder (including the photos, images and vendor folders) to a static site repo and enable Pages.

Note: the app has to be opened from a web address. Double-clicking index.html won't load the recipes.

STEP 2: INSTALL ON KAREN'S iPHONE
---------------------------------
1. Open the https:// link in Safari on Karen's iPhone.
2. Tap the Share button (square with upward arrow) at the bottom of Safari.
3. Scroll down and tap "Add to Home Screen", then tap "Add".
4. Karen now has a full-screen "Karen's Kitchen" app with the red gingham cooking-pot icon!
   - Works offline once opened once.
   - Never expires (no 7-day Xcode limit, no $99/yr Apple Developer fee).
   - Screen stays awake automatically in Cook Mode and while a timer runs.
   - Keep the app open while a timer runs. The alarm cannot sound if the phone is locked or in another app.

STEP 3: ADDING MORE RECIPES LATER
---------------------------------
1. Put the dish photo in the "photos" folder, e.g. photos/recipe-028.jpg (about 640 px wide is plenty).
2. Add the recipe to the end of recipes.json. Copy an existing one and change it.
   - "id" must be new and never reused (rec-28, rec-29, ...). Don't change the id of an existing recipe.
   - "cardNumber" is the next number.
   - "category" must match a chapter: Soups & Chili, Chicken & Poultry, Beef & Pork, Pasta, Breakfast & Appetizers,
     Salads, Sides, Breads, or Desserts. Anything else shows under "Other". A chapter appears once it has a recipe.
   - "image" is the photo's path, or "" for no photo.
   - "photoCredit" is optional: who took the photo, e.g. "Sara Welch, Dinner at the Zoo". It shows on the photo and
     links to "sourceUrl". Only use someone else's photo with their permission.
3. Publish the folder again.

Karen's iPhone picks up new recipes and corrections the next time she opens the app online.
Her favorites, edits, deletions and own recipes are saved separately on her phone and are kept.
If she has edited a recipe herself, the parts she changed stay her way.

WHAT'S IN THE FOLDER
--------------------
index.html        The app
recipes.json      All published recipes
photos/           Dish photos
images/           Photo of Mom's cookbook
vendor/           Styling, icons and fonts, kept here so the app works offline
sw.js             Offline support
migrate-v3.json   Moves favorites and edits over from the first version. Leave it in place.
