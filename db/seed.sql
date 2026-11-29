-- Three test products so the frontend has something to show before the owner sends real data.
-- Run after schema.sql. The image files don't exist yet; put any 3 photos in server/uploads/
-- named test-1.jpg, test-2.jpg, test-3.jpg, or change the names below.
-- For the owner's real catalog, run db/products.sql instead.

USE lavin;

INSERT INTO products
  (slug, code, brand, name, category, subcategory, mood, notes_top, notes_mid, notes_base, description, featured, in_stock, sort_order)
VALUES
  ('test-perfume-1', 'T-01', '[برند]', '[نام عطر ۱]', 'perfume', 'women', 'floral',
   'برگاموت، لیمو', 'رز، یاس', 'مشک، وانیل',
   'یک عطر گلی و لطیف برای هر روز. ماندگاری متوسط به بالا.', 1, 1, 1),

  ('test-perfume-2', 'T-02', '[برند]', '[نام عطر ۲]', 'perfume', 'men', 'woody',
   'گریپ‌فروت، فلفل', 'چوب سدر، وتیور', 'عود، چرم',
   'عطری عمیق و چوبی برای شب‌های سرد.', 1, 1, 2),

  ('test-lipstick', 'T-03', '[برند]', '[نام رژ لب]', 'makeup', 'lips', NULL,
   NULL, NULL, NULL,
   'رژ لب مات با ماندگاری بالا.', 1, 1, 3);

INSERT INTO variants (product_id, label, shade_hex, price_toman, in_stock, sort_order)
VALUES
  (1, '۵۰ میل',  NULL, 4200000, 1, 1),
  (1, '۱۰۰ میل', NULL, 6800000, 1, 2),
  (2, '۱۰۰ میل', NULL, 5500000, 1, 1),
  (3, 'رنگ ۰۳ · شنی',   '#D4A985', 980000, 1, 1),
  (3, 'رنگ ۰۵ · کهربایی', '#9E6E4E', 980000, 1, 2);

INSERT INTO product_images (product_id, filename, alt, sort_order)
VALUES
  (1, 'test-1.jpg', 'عطر گلی', 1),
  (2, 'test-2.jpg', 'عطر چوبی', 1),
  (3, 'test-3.jpg', 'رژ لب', 1);
