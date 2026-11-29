-- Lavin Gallery — the owner's 18 products, from docs/CONTENT.md (7 Azar 1405).
-- Run after schema.sql. Re-running REPLACES every product, variant and image row.
--
-- Rules followed here:
-- * Only facts the owner sent. Unknown fields stay NULL (Bailando notes/mood, some genders).
-- * Prices stay NULL: the owner decided prices are confirmed in the DM, using the product code.
-- * Bailando perfumes are inspired-by scents: no other brand's name or logo appears anywhere.
-- * Chevignon notes arrived as one list, not split into top/middle/base.
--   They sit in notes_top until the owner splits them; the site then shows them as one list.
-- * Images: the owner's posters cropped by server/scripts/import-photos.mjs; Eros keeps a generated
--   illustration (server/scripts/make-demo-images.mjs) because its poster shows another brand's logo.

USE lavin;

DELETE FROM product_images;
DELETE FROM variants;
DELETE FROM products;

INSERT INTO products
  (id, slug, code, brand, name, category, subcategory, mood, notes_top, notes_mid, notes_base, description, featured, in_stock, sort_order)
VALUES
  -- Bailando · Eau de Parfum, 100 ml
  (1, 'bailando-savagio', 'LV-01', 'بایلندو', 'Savagio pour homme', 'perfume', 'men', NULL, NULL, NULL, NULL,
   'ادو پرفیوم مردانهٔ بایلندو در شیشهٔ استوانه‌ای نقره‌ای. نت‌ها به‌زودی اضافه می‌شود؛ تا آن موقع در دایرکت بپرسید.', 0, 1, 1),
  (2, 'bailando-zhivago', 'LV-02', 'بایلندو', 'Zhivago pour homme', 'perfume', 'men', NULL, NULL, NULL, NULL,
   'ادو پرفیوم مردانهٔ بایلندو در شیشهٔ مکعبی مشکی. نت‌ها به‌زودی اضافه می‌شود؛ تا آن موقع در دایرکت بپرسید.', 0, 1, 2),
  (3, 'bailando-bentony-intense', 'LV-03', 'بایلندو', 'Bentony Intense', 'perfume', NULL, NULL, NULL, NULL, NULL,
   'ادو پرفیوم بایلندو در شیشه‌ای که از مشکی به شفاف می‌رسد. نت‌ها به‌زودی اضافه می‌شود؛ تا آن موقع در دایرکت بپرسید.', 0, 1, 3),
  (4, 'bailando-crystalino', 'LV-04', 'بایلندو', 'Crystalino', 'perfume', NULL, NULL, NULL, NULL, NULL,
   'ادو پرفیوم بایلندو در شیشهٔ مکعبی زرشکی با نوشتهٔ طلایی. نت‌ها به‌زودی اضافه می‌شود؛ تا آن موقع در دایرکت بپرسید.', 0, 1, 4),
  (5, 'bailando-eros', 'LV-05', 'بایلندو', 'Eros', 'perfume', NULL, NULL, NULL, NULL, NULL,
   'ادو پرفیوم بایلندو در شیشهٔ آبی. نت‌ها به‌زودی اضافه می‌شود؛ تا آن موقع در دایرکت بپرسید.', 0, 1, 5),
  (6, 'bailando-montana-legendo', 'LV-06', 'بایلندو', 'Montana Legendo', 'perfume', NULL, NULL, NULL, NULL, NULL,
   'ادو پرفیوم بایلندو در شیشهٔ مشکی مات با حلقهٔ نقره‌ای. نت‌ها به‌زودی اضافه می‌شود؛ تا آن موقع در دایرکت بپرسید.', 0, 1, 6),
  (7, 'bailando-ch-man', 'LV-07', 'بایلندو', 'CH Man', 'perfume', 'men', NULL, NULL, NULL, NULL,
   'ادو پرفیوم مردانهٔ بایلندو. نت‌ها به‌زودی اضافه می‌شود؛ تا آن موقع در دایرکت بپرسید.', 0, 1, 7),
  (8, 'bailando-in-black', 'LV-08', 'بایلندو', 'In Black pour homme', 'perfume', 'men', NULL, NULL, NULL, NULL,
   'ادو پرفیوم مردانهٔ بایلندو در شیشهٔ مشکی با شانهٔ طلایی. نت‌ها به‌زودی اضافه می‌شود؛ تا آن موقع در دایرکت بپرسید.', 0, 1, 8),
  (9, 'bailando-good-girlo', 'LV-09', 'بایلندو', 'Good Girlo pour femme', 'perfume', 'women', NULL, NULL, NULL, NULL,
   'ادو پرفیوم زنانهٔ بایلندو در شیشهٔ مشکی مات با قاب طلایی. نت‌ها به‌زودی اضافه می‌شود؛ تا آن موقع در دایرکت بپرسید.', 0, 1, 9),

  -- Bailando · roll-on deodorant, 50 ml (category decided for the demo: accessory / body)
  (10, 'bailando-paradise-roll-on', 'LV-10', 'بایلندو', 'Paradise', 'accessory', 'body', NULL, NULL, NULL, NULL,
   'مام رول‌آن ضدتعریق با رایحهٔ ادو پرفیوم و ماندگاری ۴۸ ساعته. پوست را تمیز و تازه نگه می‌دارد.', 0, 1, 10),
  (11, 'bailando-summer-scent-roll-on', 'LV-11', 'بایلندو', 'Summer Scent', 'accessory', 'body', NULL, NULL, NULL, NULL,
   'مام رول‌آن ضدتعریق با رایحهٔ ادو پرفیوم و ماندگاری ۴۸ ساعته. پوست را تمیز و تازه نگه می‌دارد.', 0, 1, 11),
  (12, 'bailando-night-code-roll-on', 'LV-12', 'بایلندو', 'Night Code', 'accessory', 'body', NULL, NULL, NULL, NULL,
   'مام رول‌آن ضدتعریق با رایحهٔ ادو پرفیوم و ماندگاری ۴۸ ساعته. پوست را تمیز و تازه نگه می‌دارد.', 0, 1, 12),

  -- Chevignon · the six featured on Home
  (13, 'chevignon-best-of', 'LV-13', 'شوینیون', 'Best of Chevignon', 'perfume', 'men', 'fresh',
   'نارنج، پرتقال ماندارین، برگ موز، فلفل، چوب صندل، سدر', NULL, NULL,
   'رایحه‌ای مرکباتی و چوبی با حسی خوش‌پوش و روزمره. کلاسیک، تمیز و آرامش‌بخش؛ برای بهار و تابستان.', 1, 1, 13),
  (14, 'chevignon-togs-unlimited', 'LV-14', 'شوینیون', 'Togs Unlimited', 'perfume', 'men', 'warm',
   'اسطوخودوس، بنفشه، ترنج، دارچین، کهربا، نت‌های چوبی', NULL, NULL,
   'ترکیبی ادویه‌ای و چوبی با امضایی مردانه و قدرتمند. گرم، عمیق و جسور؛ برای بهار، پاییز و زمستان.', 1, 1, 14),
  (15, 'chevignon-togs-unlimited-white', 'LV-15', 'شوینیون', 'Togs Unlimited White', 'perfume', 'men', 'fresh',
   'ترنج، آویشن، چای سیاه، اسطوخودوس، نت‌های دریایی، عنبر، دانهٔ تونکا، خس‌خس', NULL, NULL,
   'رایحه‌ای آروماتیک و دریایی با حسی شفاف و روزانه. خنک، تمیز و مدرن؛ برای بهار و تابستان.', 1, 1, 15),
  (16, 'chevignon-togs-original-green', 'LV-16', 'شوینیون', 'Togs Unlimited the Original Green', 'perfume', 'men', 'fresh',
   'ترنج، لیمو، نارنگی، مشک، ریحان، رزماری، کاج، نعناع هندی', NULL, NULL,
   'طراوت مرکبات و گیاهان معطر با پایه‌ای گرم و ماندگار. سبز، پرانرژی و متفاوت؛ برای بهار و تابستان.', 1, 1, 16),
  (17, 'chevignon-togs-original-burgundy', 'LV-17', 'شوینیون', 'Togs Unlimited the Original Burgundy', 'perfume', 'men', 'warm',
   'پرتقال ماندارین، دارچین، سدر، زعفران، آلو خشک، نعناع هندی، چوب صندل، خس‌خس', NULL, NULL,
   'رایحه‌ای شرقی و جسور با حسی لوکس و ماندگار. ادویه‌ای، گرم و اغواگر؛ برای پاییز و زمستان.', 1, 1, 17),
  (18, 'chevignon-togs-original-blue', 'LV-18', 'شوینیون', 'Togs Unlimited the Original Blue', 'perfume', 'men', 'fresh',
   'چوب صندل، خزه، نعناع هندی، سدر، چای، نت‌های دریایی، انجیر، اسطوخودوس، سرو، لیمو', NULL, NULL,
   'ترکیبی تمیز و باطراوت با شخصیتی مدرن و مردانه. آروماتیک، خنک و آزاد؛ برای بهار و تابستان.', 1, 1, 18);

-- Sizes: Bailando perfumes are 100 ml and the roll-ons 50 ml.
-- Chevignon sizes aren't known yet, so the variant names the type only.
INSERT INTO variants (product_id, label, shade_hex, price_toman, in_stock, sort_order)
VALUES
  (1, 'ادو پرفیوم · ۱۰۰ میل', NULL, NULL, 1, 1),
  (2, 'ادو پرفیوم · ۱۰۰ میل', NULL, NULL, 1, 1),
  (3, 'ادو پرفیوم · ۱۰۰ میل', NULL, NULL, 1, 1),
  (4, 'ادو پرفیوم · ۱۰۰ میل', NULL, NULL, 1, 1),
  (5, 'ادو پرفیوم · ۱۰۰ میل', NULL, NULL, 1, 1),
  (6, 'ادو پرفیوم · ۱۰۰ میل', NULL, NULL, 1, 1),
  (7, 'ادو پرفیوم · ۱۰۰ میل', NULL, NULL, 1, 1),
  (8, 'ادو پرفیوم · ۱۰۰ میل', NULL, NULL, 1, 1),
  (9, 'ادو پرفیوم · ۱۰۰ میل', NULL, NULL, 1, 1),
  (10, 'مام رول‌آن · ۵۰ میل', NULL, NULL, 1, 1),
  (11, 'مام رول‌آن · ۵۰ میل', NULL, NULL, 1, 1),
  (12, 'مام رول‌آن · ۵۰ میل', NULL, NULL, 1, 1),
  (13, 'ادو تویلت', NULL, NULL, 1, 1),
  (14, 'ادو تویلت', NULL, NULL, 1, 1),
  (15, 'ادو تویلت', NULL, NULL, 1, 1),
  (16, 'ادو پرفیوم', NULL, NULL, 1, 1),
  (17, 'ادو پرفیوم', NULL, NULL, 1, 1),
  (18, 'ادو پرفیوم', NULL, NULL, 1, 1);

-- Photos: the owner's posters, cropped to 4:5 around the bottle by server/scripts/import-photos.mjs
-- (run it once with the photos folder; the files are git-ignored like all product photos).
-- Eros keeps its illustrations: the poster shows a Versace logo on the bottle (docs/CONTENT.md).
-- The site builds srcset from the "-800.webp" name: a "-400.webp" file sits next to each one.
INSERT INTO product_images (product_id, filename, alt, sort_order)
VALUES
  (1, 'products/bailando-savagio-800.webp', 'شیشهٔ Savagio pour homme', 1),
  (2, 'products/bailando-zhivago-800.webp', 'شیشهٔ Zhivago pour homme', 1),
  (3, 'products/bailando-bentony-intense-800.webp', 'شیشهٔ Bentony Intense', 1),
  (4, 'products/bailando-crystalino-800.webp', 'شیشهٔ Crystalino', 1),
  (5, 'demo/bailando-eros-1.svg', 'تصویر نمایشی شیشهٔ Eros', 1),
  (5, 'demo/bailando-eros-2.svg', 'جزئیات درپوش و برچسب', 2),
  (5, 'demo/bailando-eros-3.svg', 'نمای نزدیک شیشه', 3),
  (6, 'products/bailando-montana-legendo-800.webp', 'شیشهٔ Montana Legendo', 1),
  (7, 'products/bailando-ch-man-800.webp', 'شیشهٔ CH Man', 1),
  (8, 'products/bailando-in-black-800.webp', 'شیشهٔ In Black pour homme', 1),
  (9, 'products/bailando-good-girlo-800.webp', 'شیشهٔ Good Girlo pour femme', 1),
  (10, 'products/bailando-paradise-roll-on-800.webp', 'شیشهٔ Paradise', 1),
  (11, 'products/bailando-summer-scent-roll-on-800.webp', 'شیشهٔ Summer Scent', 1),
  (12, 'products/bailando-night-code-roll-on-800.webp', 'شیشهٔ Night Code', 1),
  (13, 'products/chevignon-best-of-800.webp', 'شیشهٔ Best of Chevignon', 1),
  (14, 'products/chevignon-togs-unlimited-800.webp', 'شیشهٔ Togs Unlimited', 1),
  (15, 'products/chevignon-togs-unlimited-white-800.webp', 'شیشهٔ Togs Unlimited White', 1),
  (16, 'products/chevignon-togs-original-green-800.webp', 'شیشهٔ Togs Unlimited the Original Green', 1),
  (17, 'products/chevignon-togs-original-burgundy-800.webp', 'شیشهٔ Togs Unlimited the Original Burgundy', 1),
  (18, 'products/chevignon-togs-original-blue-800.webp', 'شیشهٔ Togs Unlimited the Original Blue', 1);
