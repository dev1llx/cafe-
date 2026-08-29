/*
# Amorino — Seed Categories & Menu Items

## Overview
Inserts placeholder categories and menu items so the public menu is populated
on first launch. The admin can edit, delete, or replace all of this content
from the admin panel — none of this is permanent restaurant data.

## Notes
1. All items are published (is_published = true) so the menu is populated.
2. Several items are marked popular, new, and featured for the Favorites carousel.
3. Image URLs are left NULL — the admin will upload real food photos.
4. Apostrophes in Swahili words (ng'ombe) use '' escaping.
*/

-- ============================================================
-- CATEGORIES
-- ============================================================
INSERT INTO categories (name, sort_order, is_visible) VALUES
  ('Breakfast', 1, true),
  ('Coffee', 2, true),
  ('Tea', 3, true),
  ('Fresh Juices', 4, true),
  ('Smoothies', 5, true),
  ('Starters', 6, true),
  ('Main Course', 7, true),
  ('Chicken', 8, true),
  ('Beef', 9, true),
  ('Fish', 10, true),
  ('Burgers', 11, true),
  ('Pizza', 12, true),
  ('Desserts', 13, true)
ON CONFLICT DO NOTHING;

-- ============================================================
-- MENU ITEMS
-- ============================================================

-- BREAKFAST
INSERT INTO menu_items (category_id, english_name, swahili_name, english_description, swahili_description, price, is_published, is_available, is_popular, is_new, is_featured, sort_order)
VALUES
  ((SELECT id FROM categories WHERE name='Breakfast'), 'Full English Breakfast', 'Kiamsha Kikamu', 'Eggs, sausages, baked beans, grilled tomato, toast, and a hash brown.', 'Mayai, soseji, maharage ya kuchoma, nyanya, na mkate.', 750, true, true, true, false, true, 1),
  ((SELECT id FROM categories WHERE name='Breakfast'), 'Swahili Breakfast', 'Kiamsha cha Kiarabu', 'Mahamri, viazi, bhajia, and chai served with coconut chutney.', 'Mahamri, viazi, bhajia, na chai pamoja na kitunguu cha nazi.', 550, true, true, false, true, false, 2),
  ((SELECT id FROM categories WHERE name='Breakfast'), 'Pancakes with Honey', 'Pancake na Asali', 'Fluffy pancakes drizzled with golden honey and served with fresh fruit.', 'Pancake laini iliyotiwa asali na matunda freshi.', 450, true, true, false, false, false, 3),
  ((SELECT id FROM categories WHERE name='Breakfast'), 'Avocado Toast', 'Tosti ya Avocado', 'Sourdough toast topped with smashed avocado, chili flakes, and lime.', 'Mkate wa sourdough uliopakiwa avocado, pilipili, na limao.', 500, true, true, false, false, false, 4);

-- COFFEE
INSERT INTO menu_items (category_id, english_name, swahili_name, english_description, swahili_description, price, is_published, is_available, is_popular, is_new, is_featured, sort_order)
VALUES
  ((SELECT id FROM categories WHERE name='Coffee'), 'Espresso', 'Espresso', 'A rich, bold shot of pure espresso.', 'Pulse moja ya espresso iliyo na nguvu.', 200, true, true, true, false, true, 1),
  ((SELECT id FROM categories WHERE name='Coffee'), 'Cappuccino', 'Cappuccino', 'Espresso with steamed milk and a velvety foam top.', 'Espresso na maziwa ya mvuke na povu laini.', 300, true, true, true, false, true, 2),
  ((SELECT id FROM categories WHERE name='Coffee'), 'Iced Latte', 'Latte Baridi', 'Chilled espresso with cold milk over ice.', 'Espresso baridi na maziwa baridi juu ya barafu.', 350, true, true, false, true, false, 3),
  ((SELECT id FROM categories WHERE name='Coffee'), 'Mocha', 'Mocha', 'Espresso blended with chocolate and steamed milk.', 'Espresso iliyochanganywa na chokoleti na maziwa ya mvuke.', 350, true, true, false, false, false, 4);

-- TEA
INSERT INTO menu_items (category_id, english_name, swahili_name, english_description, swahili_description, price, is_published, is_available, is_popular, is_new, is_featured, sort_order)
VALUES
  ((SELECT id FROM categories WHERE name='Tea'), 'Masala Chai', 'Chai ya Masala', 'Spiced black tea brewed with milk, cardamom, and ginger.', 'Chai ya rangi na pilipili, iliyopikwa na maziwa, iliki, na tangawizi.', 200, true, true, true, false, false, 1),
  ((SELECT id FROM categories WHERE name='Tea'), 'Kenyan Black Tea', 'Chai ya Kenya', 'Strong black tea served with milk and sugar on the side.', 'Chai ya rangi imara na maziwa na sukari kando.', 150, true, true, false, false, false, 2),
  ((SELECT id FROM categories WHERE name='Tea'), 'Hibiscus Tea', 'Chai ya Hibiskasi', 'Refreshing herbal tea with a deep ruby color and citrus notes.', 'Chai ya mimea yenye rangi nyekundu na ladha ya limao.', 250, true, true, false, false, false, 3);

-- FRESH JUICES
INSERT INTO menu_items (category_id, english_name, swahili_name, english_description, swahili_description, price, is_published, is_available, is_popular, is_new, is_featured, sort_order)
VALUES
  ((SELECT id FROM categories WHERE name='Fresh Juices'), 'Fresh Mango Juice', 'Jusi ya Eme', 'Sweet, thick mango juice made from ripe Alphonso mangoes.', 'Jusi tamu na nene kutoka eme za kipekee.', 300, true, true, true, false, true, 1),
  ((SELECT id FROM categories WHERE name='Fresh Juices'), 'Passion Fruit Juice', 'Jusi ya Matunda ya Pasheni', 'Tangy and sweet passion fruit juice, perfectly refreshing.', 'Jusi ya matunda ya pasheni yenye ladha ya kali na tamu.', 300, true, true, false, false, false, 2),
  ((SELECT id FROM categories WHERE name='Fresh Juices'), 'Mixed Fruit Cocktail', 'Mchanganyiko wa Matunda', 'A blend of seasonal fruits — pineapple, mango, and orange.', 'Mchanganyiko wa matunda ya msimu — mananasi, eme, na machungwa.', 350, true, true, false, true, false, 3);

-- SMOOTHIES
INSERT INTO menu_items (category_id, english_name, swahili_name, english_description, swahili_description, price, is_published, is_available, is_popular, is_new, is_featured, sort_order)
VALUES
  ((SELECT id FROM categories WHERE name='Smoothies'), 'Tropical Smoothie', 'Smoothie ya Tropiki', 'Mango, banana, and coconut water blended into a creamy treat.', 'Eme, ndizi, na maji ya nazi yaliyochanganywa pamoja.', 400, true, true, true, false, true, 1),
  ((SELECT id FROM categories WHERE name='Smoothies'), 'Berry Blast Smoothie', 'Smoothie ya Beri', 'Strawberry, blueberry, and yogurt smoothie with a hint of honey.', 'Strawberry, blueberry, na yogurt pamoja na asali kidogo.', 450, true, true, false, false, false, 2);

-- STARTERS
INSERT INTO menu_items (category_id, english_name, swahili_name, english_description, swahili_description, price, is_published, is_available, is_popular, is_new, is_featured, sort_order)
VALUES
  ((SELECT id FROM categories WHERE name='Starters'), 'Samosa (Beef)', 'Samosa (Nyama)', 'Crispy pastry filled with spiced minced beef.', 'Pastry laini iliyojazwa nyama ya ng''ombe iliyotiiwa pilipili.', 250, true, true, true, false, false, 1),
  ((SELECT id FROM categories WHERE name='Starters'), 'Bhajia', 'Bhajia', 'Crispy gram flour fritters served with tangy tamarind sauce.', 'Vibanzi vya gram flour vilivyokaangwa na mchuzi wa tamarind.', 200, true, true, false, false, false, 2),
  ((SELECT id FROM categories WHERE name='Starters'), 'Chicken Wings', 'Mabawa ya Kuku', 'Spicy grilled chicken wings with a smoky glaze.', 'Mabawa ya kuku yaliyokaangwa na pilipili na glaze ya moshi.', 500, true, true, false, true, false, 3);

-- MAIN COURSE
INSERT INTO menu_items (category_id, english_name, swahili_name, english_description, swahili_description, price, is_published, is_available, is_popular, is_new, is_featured, sort_order)
VALUES
  ((SELECT id FROM categories WHERE name='Main Course'), 'Pilau', 'Pilau', 'Aromatic spiced rice cooked with meat, potatoes, and carrots.', 'Mche wa pilau uliopikwa na nyama, viazi, na karoti.', 650, true, true, true, false, true, 1),
  ((SELECT id FROM categories WHERE name='Main Course'), 'Biryani', 'Biryani', 'Fragrant layered rice with marinated meat, saffron, and crispy onions.', 'Mche wa biryani uliopangwa na nyama, saffron, na vitunguu cha kukangwa.', 700, true, true, false, false, false, 2),
  ((SELECT id FROM categories WHERE name='Main Course'), 'Coconut Rice with Fish Curry', 'Wali wa Nazi na Curry ya Samaki', 'Steamed coconut rice served with a rich, aromatic fish curry.', 'Wali wa nazi uliopikwa na curry ya samaki yenye viungo vingi.', 750, true, true, false, true, false, 3);

-- CHICKEN
INSERT INTO menu_items (category_id, english_name, swahili_name, english_description, swahili_description, price, is_published, is_available, is_popular, is_new, is_featured, sort_order)
VALUES
  ((SELECT id FROM categories WHERE name='Chicken'), 'Grilled Chicken', 'Kuku wa Kuchoma', 'Half chicken marinated in herbs and grilled to perfection.', 'Kuku nusu iliyolowekwa na mimea na kuchomwa vizuri.', 850, true, true, true, false, true, 1),
  ((SELECT id FROM categories WHERE name='Chicken'), 'Chicken Curry', 'Curry ya Kuku', 'Tender chicken simmered in a rich, spiced coconut curry.', 'Kuku laini uliopikwa kwa curry ya nazi yenye viungo.', 700, true, true, false, false, false, 2),
  ((SELECT id FROM categories WHERE name='Chicken'), 'Chicken Tikka', 'Tikka ya Kuku', 'Char-grilled chicken pieces marinated in yogurt and spices.', 'Vipande vya kuku vilivychomwa na marinade ya yogurt na viungo.', 750, true, true, false, false, false, 3);

-- BEEF
INSERT INTO menu_items (category_id, english_name, swahili_name, english_description, swahili_description, price, is_published, is_available, is_popular, is_new, is_featured, sort_order)
VALUES
  ((SELECT id FROM categories WHERE name='Beef'), 'Beef Steak', 'Steki ya Nyama', 'Juicy grilled beef steak with peppercorn sauce and sides.', 'Steki ya nyama iliyochomwa na mchuzi wa pilipili na vitafunio.', 1200, true, true, true, false, false, 1),
  ((SELECT id FROM categories WHERE name='Beef'), 'Beef Fry', 'Nyama ya Kukaanga', 'Tender beef strips stir-fried with onions and bell peppers.', 'Vipande vya nyama vilivyokaangwa na vitunguu na pilipili.', 800, true, true, false, false, false, 2);

-- FISH
INSERT INTO menu_items (category_id, english_name, swahili_name, english_description, swahili_description, price, is_published, is_available, is_popular, is_new, is_featured, sort_order)
VALUES
  ((SELECT id FROM categories WHERE name='Fish'), 'Grilled Tilapia', 'Tilapia ya Kuchoma', 'Whole tilapia marinated with lime and garlic, grilled and served with kachumbari.', 'Tilapia nzima iliyolowekwa na limao na kitunguu saumu, iliyochomwa na kachumbari.', 900, true, true, true, false, true, 1),
  ((SELECT id FROM categories WHERE name='Fish'), 'Fish Fingers', 'Vidole vya Samaki', 'Crispy breaded fish strips served with tartar sauce.', 'Vipande vya samaki vilivyopakwa mkate na kukaangwa, pamoja na mchuzi wa tartar.', 550, true, true, false, false, false, 2);

-- BURGERS
INSERT INTO menu_items (category_id, english_name, swahili_name, english_description, swahili_description, price, is_published, is_available, is_popular, is_new, is_featured, sort_order)
VALUES
  ((SELECT id FROM categories WHERE name='Burgers'), 'Chicken Burger', 'Burger ya Kuku', 'Grilled chicken patty, lettuce, tomato, and mayo in a toasted bun.', 'Patty ya kuku iliyochomwa, saladi, nyanya, na mayo kwenye mkate.', 650, true, true, true, false, true, 1),
  ((SELECT id FROM categories WHERE name='Burgers'), 'Beef Burger', 'Burger ya Nyama', 'Juicy beef patty with cheese, onion rings, and BBQ sauce.', 'Patty ya nyama na jibini, vitunguu, na mchuzi wa BBQ.', 750, true, true, true, false, false, 2),
  ((SELECT id FROM categories WHERE name='Burgers'), 'Double Cheese Burger', 'Burger ya Jibini Mbili', 'Two beef patties, double cheese, pickles, and house sauce.', 'Patty mbili za nyama, jibini mara mbili, na mchuzi wa nyumbani.', 950, true, true, false, true, false, 3);

-- PIZZA
INSERT INTO menu_items (category_id, english_name, swahili_name, english_description, swahili_description, price, is_published, is_available, is_popular, is_new, is_featured, sort_order)
VALUES
  ((SELECT id FROM categories WHERE name='Pizza'), 'Margherita Pizza', 'Pizza ya Margherita', 'Classic pizza with tomato sauce, mozzarella, and fresh basil.', 'Pizza ya kawaida na mchuzi wa nyanya, mozzarella, na basil freshi.', 800, true, true, true, false, false, 1),
  ((SELECT id FROM categories WHERE name='Pizza'), 'Pepperoni Pizza', 'Pizza ya Pepperoni', 'Loaded with pepperoni slices and mozzarella cheese.', 'Iliyojaa vipande vya pepperoni na jibini ya mozzarella.', 950, true, true, false, false, false, 2),
  ((SELECT id FROM categories WHERE name='Pizza'), 'Chicken Tikka Pizza', 'Pizza ya Chicken Tikka', 'Tandoori chicken, peppers, and mozzarella on a thin crust.', 'Kuku wa tandoori, pilipili, na mozzarella kwenye crust nyembamba.', 1000, true, true, false, true, true, 3);

-- DESSERTS
INSERT INTO menu_items (category_id, english_name, swahili_name, english_description, swahili_description, price, is_published, is_available, is_popular, is_new, is_featured, sort_order)
VALUES
  ((SELECT id FROM categories WHERE name='Desserts'), 'Chocolate Lava Cake', 'Keki ya Chokoleti', 'Warm chocolate cake with a molten center, served with ice cream.', 'Keki ya chokoleti yenye joto na kituo laini, pamoja na ice cream.', 400, true, true, true, false, true, 1),
  ((SELECT id FROM categories WHERE name='Desserts'), 'Tiramisu', 'Tiramisu', 'Italian dessert with coffee-soaked ladyfingers and mascarpone.', 'Dessert ya Kiitaliano na ladyfingers iliyolowekwa kahawa na mascarpone.', 450, true, true, false, false, false, 2),
  ((SELECT id FROM categories WHERE name='Desserts'), 'Fresh Fruit Salad', 'Mchanganyiko wa Matunda', 'Seasonal fruits served with a drizzle of honey and mint.', 'Matunda ya msimu pamoja na asali na mint.', 300, true, true, false, false, false, 3)
ON CONFLICT DO NOTHING;
