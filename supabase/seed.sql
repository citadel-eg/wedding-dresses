-- ============================================================================
-- Wedding Dresses — Sample Seed Data (Matches the 8 Branches & 12 Figma Dresses)
-- Run this AFTER supabase/schema.sql in your Supabase SQL Editor
-- ============================================================================

-- 1. Seed Branches
insert into public.branches (slug, name, short_name, city, category, address, phone, whatsapp, hours, google_maps_url, lat, lng)
values
  ('almshaya-soiree', 'فرع المشاية', 'المشاية، المنصورة', 'المنصورة', 'soiree', 'المنصورة، شارع المشاية السفلية أمام مسجد الصديق', '01019008692', '201019008692', 'يومياً من 1م حتى 10 م', 'https://maps.app.goo.gl/Uydy3k1E4w2tTrDi9?g_st=ic', 31.0425, 31.3780),
  ('portsaid-soiree', 'فرع شارع بورسعيد', 'شارع بورسعيد، المنصورة', 'المنصورة', 'soiree', 'شارع بورسعيد، المنصورة', '01044614404', '201044614404', 'يومياً من 1م حتى 10 م', 'https://maps.app.goo.gl/sYrDg4BH3FkC7mMEA?g_st=ipc', 31.0460, 31.3840),
  ('secondlook-soiree', 'فرع سيكند لوك', 'سيكند لوك، المنصورة', 'المنصورة', 'soiree', 'شارع الجمهورية بجوار بوابة القرية الأولمبية، المنصورة', '01020239266', '201020239266', 'يومياً من 1م حتى 10 م', 'https://maps.app.goo.gl/Wcu4ya1miijiA1aNA?g_st=ipc', 31.0410, 31.3560),
  ('cairo-soiree', 'فرع التجمع الخامس', 'التجمع الخامس، القاهرة', 'القاهرة', 'soiree', 'النرجس ٦، شارع كعب بن مالك، فيلا ٦١', '01070002203', '201070002203', 'يومياً من 1م حتى 10 م', 'https://maps.app.goo.gl/dXrJasfAezJtFFnS8?g_st=ipc', 30.0150, 31.4580),
  ('almshaya-vip-wedding', 'فرع المشاية VIP', 'المشاية VIP، المنصورة', 'المنصورة', 'wedding', 'المشاية السفلية أمام مسجد الصديق، المنصورة', '01030107299', '201030107299', 'يومياً من 1م حتى 10 م', 'https://maps.app.goo.gl/Uydy3k1E4w2tTrDi9?g_st=ic', 31.0425, 31.3780),
  ('almshaya-2-wedding', 'فرع المشاية ٢', 'المشاية ٢، المنصورة', 'المنصورة', 'wedding', 'المشاية السفلية أمام مسجد الصديق بجانب فرع الزفاف VIP', '01014951153', '201014951153', 'يومياً من 1م حتى 10 م', 'https://maps.app.goo.gl/Uydy3k1E4w2tTrDi9?g_st=ic', 31.0424, 31.3781),
  ('cairo-wedding', 'فرع التجمع الخامس زفاف', 'التجمع الخامس، القاهرة', 'القاهرة', 'wedding', 'التجمع الخامس، النرجس ٦، شارع كعب بن مالك، فيلا ٦', '01070002203', '201070002203', 'يومياً من 1م حتى 10 م', 'https://maps.app.goo.gl/dXrJasfAezJtFFnS8?g_st=ipc', 30.0150, 31.4580),
  ('zagazig-wedding', 'فرع طلبة عويضة', 'طلبة عويضة، الزقازيق', 'الزقازيق', 'wedding', 'آخر شارع طلبة عويضة بعد قباني فوق صيدلية عامر، الزقازيق', '01014227646', '201014227646', 'يومياً من 1م حتى 10 م', 'https://maps.app.goo.gl/RYChuEq58R6yphff8?g_st=ic', 30.5877, 31.4930),
  ('portsaid-tailoring', 'فرع شارع بورسعيد تفصيل', 'شارع بورسعيد، المنصورة', 'المنصورة', 'tailoring', 'شارع بورسعيد أمام الجمعية الشرعية بجوار توكيل راية، المنصورة', '+20 1005152373', '201005152373', 'يومياً من 1م حتى 10 م', 'https://maps.app.goo.gl/Nns8Xb3gSeKsVSidA?g_st=ic', 31.0400, 31.3800)
on conflict (slug) do nothing;

-- 2. Seed 12 Sample Dresses (matching Figma catalog & admin stand/hanger locations)
insert into public.dresses (code, name, category, description, weight_min, weight_max, price, stand, hanger, branch_id, images)
values
  (
    'WD-1042', 'ساتان زمردي', 'soiree',
    'فستان ساتان أخضر بكتفين مكشوفين ودرابيه عند الخصر. التنورة واسعة بانسيابية وبتنسدل لحد الأرض.',
    55, 65, 1800, 'A-03', '12',
    (select id from public.branches where slug = 'almshaya-soiree'),
    array['/images/1.webp', '/images/branches/1.webp', '/images/1.webp']
  ),
  (
    'WD-1043', 'شيفون وردي', 'soiree',
    'فستان شيفون وردي ناعم بقصة أنثوية انسيابية وتفاصيل رقيقة عند الأكتاف والخصر.',
    60, 72, 1600, 'A-01', '05',
    (select id from public.branches where slug = 'portsaid-soiree'),
    array['/images/branches/1.webp', '/images/1.webp', '/images/branches/1.webp']
  ),
  (
    'WD-1044', 'أسود مطرّز', 'soiree',
    'فستان سهرة أسود فاخر بتطريز يدوي لامع يبرز جمال القوام لإطلالة مسائية ساحرة.',
    50, 60, 2200, 'B-02', '08',
    (select id from public.branches where slug = 'secondlook-soiree'),
    array['/images/1.webp', '/images/branches/1.webp', '/images/1.webp']
  ),
  (
    'WD-1045', 'تفتا نبيتي', 'soiree',
    'فستان نبيتي بكتف واحد وتفصيلة وردة بارزة، مع تنورة واسعة من التفتا.',
    65, 78, 2400, 'C-01', '04',
    (select id from public.branches where slug = 'cairo-soiree'),
    array['/images/branches/1.webp', '/images/1.webp', '/images/branches/1.webp']
  ),
  (
    'WD-2001', 'زفاف ساتان', 'wedding',
    'فستان زفاف ساتان ملكي بتصميم كلاسيكي أنيق وذيل طويل فاخر يليق بيومكِ الأجمل.',
    54, 66, 8500, 'W-01', '01',
    (select id from public.branches where slug = 'almshaya-vip-wedding'),
    array['/images/2.webp', '/images/branches/2.webp', '/images/2.webp']
  ),
  (
    'WD-2002', 'دانتيل بالطرحة', 'wedding',
    'فستان زفاف من الدانتيل الفرنسي الفاخر مع طرحة مطرزة متناسقة وتفاصيل ناعمة.',
    58, 70, 9200, 'W-02', '03',
    (select id from public.branches where slug = 'almshaya-2-wedding'),
    array['/images/branches/2.webp', '/images/2.webp', '/images/branches/2.webp']
  ),
  (
    'WD-2003', 'كريب عاجي', 'wedding',
    'فستان زفاف من الكريب العاجي بقصة انسيابية راقية وتفاصيل عصرية هادئة.',
    52, 64, 7800, 'W-03', '06',
    (select id from public.branches where slug = 'cairo-wedding'),
    array['/images/2.webp', '/images/branches/2.webp', '/images/2.webp']
  ),
  (
    'WD-2004', 'تول باللؤلؤ', 'wedding',
    'فستان زفاف من التول الفاخر المرصع بحبات اللؤلؤ اليدوية وتنورة منفوشة حالمة.',
    62, 76, 9800, 'W-04', '09',
    (select id from public.branches where slug = 'zagazig-wedding'),
    array['/images/branches/2.webp', '/images/2.webp', '/images/branches/2.webp']
  ),
  (
    'WD-1046', 'ساتان سماوي', 'soiree',
    'فستان ساتان سماوي بياقة درابيه ناعمة وتنورة واسعة مريحة تناسب جميع السهرات.',
    60, 70, 1500, 'A-02', '07',
    (select id from public.branches where slug = 'almshaya-soiree'),
    array['/images/1.webp', '/images/branches/1.webp', '/images/1.webp']
  ),
  (
    'WD-1047', 'شامبين مطرّز', 'soiree',
    'فستان سهرة بلون الشامبين مطرز بالكامل بأكمام قصيرة وتصميم راقٍ يناسب المناسبات الكبرى.',
    64, 75, 2900, 'A-04', '14',
    (select id from public.branches where slug = 'almshaya-soiree'),
    array['/images/branches/1.webp', '/images/1.webp', '/images/branches/1.webp']
  ),
  (
    'WD-1048', 'تول ليلكي', 'soiree',
    'فستان تول ليلكي بتطريزات زهور رقيقة وتنورة واسعة خفيفة لإطلالة حالمة.',
    48, 58, 2100, 'A-03', '15',
    (select id from public.branches where slug = 'almshaya-soiree'),
    array['/images/1.webp', '/images/branches/1.webp', '/images/1.webp']
  ),
  (
    'WD-1049', 'قطيفة كحلي', 'soiree',
    'فستان قطيفة كحلي فاخر بقصة كلاسيكية مميزة وتفاصيل أنيقة للمناسبات المسائية.',
    72, 84, 2300, 'B-01', '11',
    (select id from public.branches where slug = 'secondlook-soiree'),
    array['/images/branches/1.webp', '/images/1.webp', '/images/branches/1.webp']
  )
on conflict (code) do nothing;
