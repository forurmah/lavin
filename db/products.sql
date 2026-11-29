-- Lavin Gallery — the owner's 18 products, from docs/CONTENT.md (7 Azar 1405).
-- Run after schema.sql. Re-running REPLACES every product, variant and image row.
--
-- Rules followed here:
-- * Only facts the owner sent. Unknown fields stay NULL (Bailando notes/mood, some genders).
-- * Prices stay NULL: the owner decided prices are confirmed in the DM, using the product code.
-- * Bailando perfumes are inspired-by scents: no other brand's name or logo appears anywhere.
-- * Chevignon notes arrived as one list, not split into top/middle/base.
--   They sit in notes_top until the owner splits them; the site then shows them as one list.
-- * Images are generated illustrations (server/scripts/make-demo-images.mjs) until real photos arrive.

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

-- Three illustrations per product: the whole bottle, the cap, a close-up of the glass.
INSERT INTO product_images (product_id, filename, alt, sort_order)
VALUES
  (1, 'demo/bailando-savagio-1.svg', 'تصویر نمایشی شیشهٔ Savagio pour homme', 1),
  (1, 'demo/bailando-savagio-2.svg', 'جزئیات درپوش و برچسب', 2),
  (1, 'demo/bailando-savagio-3.svg', 'نمای نزدیک شیشه', 3),
  (2, 'demo/bailando-zhivago-1.svg', 'تصویر نمایشی شیشهٔ Zhivago pour homme', 1),
  (2, 'demo/bailando-zhivago-2.svg', 'جزئیات درپوش و برچسب', 2),
  (2, 'demo/bailando-zhivago-3.svg', 'نمای نزدیک شیشه', 3),
  (3, 'demo/bailando-bentony-intense-1.svg', 'تصویر نمایشی شیشهٔ Bentony Intense', 1),
  (3, 'demo/bailando-bentony-intense-2.svg', 'جزئیات درپوش و برچسب', 2),
  (3, 'demo/bailando-bentony-intense-3.svg', 'نمای نزدیک شیشه', 3),
  (4, 'demo/bailando-crystalino-1.svg', 'تصویر نمایشی شیشهٔ Crystalino', 1),
  (4, 'demo/bailando-crystalino-2.svg', 'جزئیات درپوش و برچسب', 2),
  (4, 'demo/bailando-crystalino-3.svg', 'نمای نزدیک شیشه', 3),
  (5, 'demo/bailando-eros-1.svg', 'تصویر نمایشی شیشهٔ Eros', 1),
  (5, 'demo/bailando-eros-2.svg', 'جزئیات درپوش و برچسب', 2),
  (5, 'demo/bailando-eros-3.svg', 'نمای نزدیک شیشه', 3),
  (6, 'demo/bailando-montana-legendo-1.svg', 'تصویر نمایشی شیشهٔ Montana Legendo', 1),
  (6, 'demo/bailando-montana-legendo-2.svg', 'جزئیات درپوش و برچسب', 2),
  (6, 'demo/bailando-montana-legendo-3.svg', 'نمای نزدیک شیشه', 3),
  (7, 'demo/bailando-ch-man-1.svg', 'تصویر نمایشی شیشهٔ CH Man', 1),
  (7, 'demo/bailando-ch-man-2.svg', 'جزئیات درپوش و برچسب', 2),
  (7, 'demo/bailando-ch-man-3.svg', 'نمای نزدیک شیشه', 3),
  (8, 'demo/bailando-in-black-1.svg', 'تصویر نمایشی شیشهٔ In Black pour homme', 1),
  (8, 'demo/bailando-in-black-2.svg', 'جزئیات درپوش و برچسب', 2),
  (8, 'demo/bailando-in-black-3.svg', 'نمای نزدیک شیشه', 3),
  (9, 'demo/bailando-good-girlo-1.svg', 'تصویر نمایشی شیشهٔ Good Girlo pour femme', 1),
  (9, 'demo/bailando-good-girlo-2.svg', 'جزئیات درپوش و برچسب', 2),
  (9, 'demo/bailando-good-girlo-3.svg', 'نمای نزدیک شیشه', 3),
  (10, 'demo/bailando-paradise-roll-on-1.svg', 'تصویر نمایشی مام رول‌آن Paradise', 1),
  (10, 'demo/bailando-paradise-roll-on-2.svg', 'جزئیات درپوش', 2),
  (10, 'demo/bailando-paradise-roll-on-3.svg', 'نمای نزدیک شیشه', 3),
  (11, 'demo/bailando-summer-scent-roll-on-1.svg', 'تصویر نمایشی مام رول‌آن Summer Scent', 1),
  (11, 'demo/bailando-summer-scent-roll-on-2.svg', 'جزئیات درپوش', 2),
  (11, 'demo/bailando-summer-scent-roll-on-3.svg', 'نمای نزدیک شیشه', 3),
  (12, 'demo/bailando-night-code-roll-on-1.svg', 'تصویر نمایشی مام رول‌آن Night Code', 1),
  (12, 'demo/bailando-night-code-roll-on-2.svg', 'جزئیات درپوش', 2),
  (12, 'demo/bailando-night-code-roll-on-3.svg', 'نمای نزدیک شیشه', 3),
  (13, 'demo/chevignon-best-of-1.svg', 'تصویر نمایشی شیشهٔ Best of Chevignon', 1),
  (13, 'demo/chevignon-best-of-2.svg', 'جزئیات درپوش و برچسب', 2),
  (13, 'demo/chevignon-best-of-3.svg', 'نمای نزدیک شیشه', 3),
  (14, 'demo/chevignon-togs-unlimited-1.svg', 'تصویر نمایشی شیشهٔ Togs Unlimited', 1),
  (14, 'demo/chevignon-togs-unlimited-2.svg', 'جزئیات درپوش و برچسب', 2),
  (14, 'demo/chevignon-togs-unlimited-3.svg', 'نمای نزدیک شیشه', 3),
  (15, 'demo/chevignon-togs-unlimited-white-1.svg', 'تصویر نمایشی شیشهٔ Togs Unlimited White', 1),
  (15, 'demo/chevignon-togs-unlimited-white-2.svg', 'جزئیات درپوش و برچسب', 2),
  (15, 'demo/chevignon-togs-unlimited-white-3.svg', 'نمای نزدیک شیشه', 3),
  (16, 'demo/chevignon-togs-original-green-1.svg', 'تصویر نمایشی شیشهٔ Togs Unlimited the Original Green', 1),
  (16, 'demo/chevignon-togs-original-green-2.svg', 'جزئیات درپوش و برچسب', 2),
  (16, 'demo/chevignon-togs-original-green-3.svg', 'نمای نزدیک شیشه', 3),
  (17, 'demo/chevignon-togs-original-burgundy-1.svg', 'تصویر نمایشی شیشهٔ Togs Unlimited the Original Burgundy', 1),
  (17, 'demo/chevignon-togs-original-burgundy-2.svg', 'جزئیات درپوش و برچسب', 2),
  (17, 'demo/chevignon-togs-original-burgundy-3.svg', 'نمای نزدیک شیشه', 3),
  (18, 'demo/chevignon-togs-original-blue-1.svg', 'تصویر نمایشی شیشهٔ Togs Unlimited the Original Blue', 1),
  (18, 'demo/chevignon-togs-original-blue-2.svg', 'جزئیات درپوش و برچسب', 2),
  (18, 'demo/chevignon-togs-original-blue-3.svg', 'نمای نزدیک شیشه', 3);
