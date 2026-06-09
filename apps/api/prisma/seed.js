require('dotenv/config');

const { PrismaClient } = require('../dist/src/generated/prisma/client.js');
const { PrismaPg } = require('@prisma/adapter-pg');
const Redis = require('ioredis');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient({
  adapter: new PrismaPg({
    connectionString: process.env.DATABASE_URL,
  }),
});
const redis = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');

async function hashPassword(password) {
  return bcrypt.hash(password, 10);
}

async function main() {
  console.log('🌱 Seeding started...');

  // ─── Clean up ───
  await prisma.review.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.subOrder.deleteMany();
  await prisma.order.deleteMany();
  await prisma.cartItem.deleteMany();
  await prisma.cart.deleteMany();
  await prisma.discount.deleteMany();
  await prisma.product.deleteMany();
  await prisma.shopDiscount.deleteMany();
  await prisma.seller.deleteMany();
  await prisma.sellerApplication.deleteMany();
  await prisma.category.deleteMany();
  await prisma.walletTransaction.deleteMany();
  await prisma.pointTransaction.deleteMany();
  await prisma.user.deleteMany();

  const password = await hashPassword('password123');

  // ─── Users ───
  const admin = await prisma.user.create({
    data: {
      email: 'admin@opener.com',
      nickname: '관리자',
      passwordHash: password,
      role: 'ADMIN',
      status: 'ACTIVE',
      isSuperAdmin: true,
    },
  });

  const buyer = await prisma.user.create({
    data: {
      email: 'buyer@opener.com',
      nickname: '구매자',
      passwordHash: password,
      role: 'BUYER',
      status: 'ACTIVE',
    },
  });

  const sellerUser = await prisma.user.create({
    data: {
      email: 'seller@opener.com',
      nickname: '판매자',
      passwordHash: password,
      role: 'BUYER',
      status: 'ACTIVE',
    },
  });

  // ─── Seller Application + Approve ───
  await prisma.sellerApplication.create({
    data: {
      userId: sellerUser.id,
      shopName: '테크샵',
      businessAddress: '서울시 강남구',
      returnAddress: '서울시 강남구 반품센터',
      status: 'APPROVED',
      reviewedAt: new Date(),
    },
  });

  await prisma.user.update({
    where: { id: sellerUser.id },
    data: { role: 'SELLER' },
  });

  const seller = await prisma.seller.create({
    data: {
      userId: sellerUser.id,
      shopName: '테크샵',
      businessAddress: '서울시 강남구',
      returnAddress: '서울시 강남구 반품센터',
    },
  });

  console.log('✅ Users created');

  // ─── Categories ───
  const catElectronics = await prisma.category.create({
    data: { name: '전자제품', slug: 'electronics' },
  });
  const catFashion = await prisma.category.create({
    data: { name: '패션', slug: 'fashion' },
  });
  const catFood = await prisma.category.create({
    data: { name: '식품', slug: 'food' },
  });
  const catBeauty = await prisma.category.create({
    data: { name: '화장품', slug: 'beauty' },
  });
  const catSports = await prisma.category.create({
    data: { name: '스포츠', slug: 'sports' },
  });

  // Sub-categories
  const catPhone = await prisma.category.create({
    data: { name: '스마트폰', slug: 'smartphone', parentId: catElectronics.id },
  });
  const catLaptop = await prisma.category.create({
    data: { name: '노트북', slug: 'laptop', parentId: catElectronics.id },
  });
  const catTablet = await prisma.category.create({
    data: { name: '태블릿', slug: 'tablet', parentId: catElectronics.id },
  });
  const catWearable = await prisma.category.create({
    data: { name: '웨어러블', slug: 'wearable', parentId: catElectronics.id },
  });

  console.log('✅ Categories created');

  // ─── Products ───
  const productsData = [
    // Electronics - Phone
    {
      name: '갤럭시 S25 울트라',
      description: '삼성 최신 플래그십 스마트폰',
      price: 1600000,
      stock: 100,
      categoryId: catPhone.id,
      reviewCount: 3,
      rating: 4.8,
      salesCount: 120,
    },
    {
      name: '아이폰 16 프로',
      description: '애플의 혁신적인 스마트폰',
      price: 1550000,
      stock: 40,
      categoryId: catPhone.id,
      reviewCount: 2,
      rating: 4.7,
      salesCount: 95,
    },
    // Electronics - Laptop
    {
      name: '맥북 프로 14 M4',
      description: '애플 실리콘 파워',
      price: 2500000,
      stock: 30,
      categoryId: catLaptop.id,
      reviewCount: 4,
      rating: 4.9,
      salesCount: 80,
    },
    {
      name: '갤럭시 북5 프로',
      description: '삼성 프리미엄 노트북',
      price: 1800000,
      stock: 100,
      categoryId: catLaptop.id,
      reviewCount: 2,
      rating: 4.5,
      salesCount: 60,
    },
    // Fashion
    {
      name: '코튼 오버핏 티셔츠',
      description: '편안한 착용감의 베이직 티셔츠',
      price: 29000,
      stock: 100,
      categoryId: catFashion.id,
      reviewCount: 5,
      rating: 4.6,
      salesCount: 300,
    },
    {
      name: '슬림핏 데님 팬츠',
      description: '트렌디한 슬림핏 청바지',
      price: 59000,
      stock: 80,
      categoryId: catFashion.id,
      reviewCount: 3,
      rating: 4.4,
      salesCount: 150,
    },
    // Food
    {
      name: '유기농 현미 2kg',
      description: '국내산 100% 유기농 현미',
      price: 15000,
      stock: 200,
      categoryId: catFood.id,
      reviewCount: 2,
      rating: 4.7,
      salesCount: 500,
    },
    {
      name: '프리미엄 꿀세트',
      description: '자연산 아카시아 꿀 3종',
      price: 45000,
      stock: 60,
      categoryId: catFood.id,
      reviewCount: 4,
      rating: 4.8,
      salesCount: 200,
    },
    // Beauty
    {
      name: '수분 크림 50ml',
      description: '48시간 지속되는 깊은 보습',
      price: 32000,
      stock: 70,
      categoryId: catBeauty.id,
      reviewCount: 6,
      rating: 4.5,
      salesCount: 400,
    },
    {
      name: '비타민 C 세럼',
      description: '미백과 주름 개선을 동시에',
      price: 28000,
      stock: 90,
      categoryId: catBeauty.id,
      reviewCount: 3,
      rating: 4.3,
      salesCount: 250,
    },
    // Sports
    {
      name: '요가 매트 프리미엄',
      description: '미끄럼 방지 두꺼운 요가 매트',
      price: 35000,
      stock: 55,
      categoryId: catSports.id,
      reviewCount: 2,
      rating: 4.6,
      salesCount: 180,
    },
    {
      name: '스마트 워치 프로',
      description: '운동 데이터 정밀 측정',
      price: 198000,
      stock: 35,
      categoryId: catSports.id,
      reviewCount: 3,
      rating: 4.4,
      salesCount: 110,
    },
    ...Array.from({ length: 100 }, (_, index) => {
      const number = index + 1;
      const isPhone = index % 2 === 0;

      return {
        name: `갤럭시 기획전 상품 ${String(number).padStart(3, '0')}`,
        description: isPhone
          ? '갤럭시 검색 테스트용 스마트폰 상품'
          : '갤럭시 검색 테스트용 노트북 상품',
        price: isPhone ? 900000 + number * 5000 : 1200000 + number * 7000,
        stock: 100,
        categoryId: isPhone ? catPhone.id : catLaptop.id,
        reviewCount: 0,
        rating: null,
        salesCount: 100 - index,
      };
    }),
  ];

  const createdProducts = await Promise.all(
    productsData.map((p) =>
      prisma.product.create({
        data: {
          ...p,
          sellerId: seller.id,
        },
      }),
    ),
  );

  // ─── Product Images ───
  const imagePool = {
    [catPhone.id]: [
      'https://images.unsplash.com/photo-1610945265078-3858a0828671?w=400&q=80',
      'https://images.unsplash.com/photo-1696446701796-da61225697cc?w=400&q=80',
      'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400&q=80',
    ],
    [catLaptop.id]: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca4?w=400&q=80',
      'https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?w=400&q=80',
    ],
    [catTablet.id]: [
      'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&q=80',
      'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&q=80',
    ],
    [catWearable.id]: [
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400&q=80',
      'https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=400&q=80',
    ],
    [catFashion.id]: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&q=80',
      'https://images.unsplash.com/photo-1542272617-08f086302542?w=400&q=80',
      'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&q=80',
    ],
    [catFood.id]: [
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&q=80',
      'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&q=80',
      'https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=400&q=80',
    ],
    [catBeauty.id]: [
      'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=400&q=80',
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=400&q=80',
      'https://images.unsplash.com/photo-1570194065650-d99fb4b38b15?w=400&q=80',
    ],
    [catSports.id]: [
      'https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?w=400&q=80',
      'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=400&q=80',
      'https://images.unsplash.com/photo-1574680096145-d05b474e2155?w=400&q=80',
    ],
  };

  const categoryCounters = {};
  const imagesToCreate = createdProducts.map((p) => {
    const pool = imagePool[p.categoryId] || ['https://via.placeholder.com/400'];
    const count = categoryCounters[p.categoryId] || 0;
    categoryCounters[p.categoryId] = count + 1;
    return {
      productId: p.id,
      url: pool[count % pool.length],
      order: 0,
    };
  });

  await prisma.productImage.createMany({ data: imagesToCreate });

  console.log('✅ Products created');

  // ─── Discounts ───
  await prisma.discount.create({
    data: {
      productId: createdProducts[0].id,
      type: 'PERCENT',
      value: 10,
      isActive: true,
    },
  });

  await prisma.discount.create({
    data: {
      productId: createdProducts[4].id,
      type: 'PERCENT',
      value: 20,
      isActive: true,
    },
  });

  console.log('✅ Discounts created');

  // ─── Shop Discounts ───
  await prisma.shopDiscount.create({
    data: {
      sellerId: seller.id,
      type: 'FIXED',
      value: 5000,
      isActive: true,
    },
  });

  console.log('✅ Shop discounts created');

  // ─── Orders + OrderItems (for reviews FK) ───
  const order = await prisma.order.create({
    data: {
      userId: buyer.id,
      address: '서울시 강남구 테헤란로 123',
    },
  });

  const subOrder = await prisma.subOrder.create({
    data: {
      orderId: order.id,
      sellerId: seller.id,
      totalAmount: createdProducts[0].price,
      shippingFee: 3000,
      status: 'DELIVERED',
    },
  });

  // ─── Reviews ───
  const reviewsData = [
    { productIndex: 0, rating: 5, content: '정말 좋아요! 배송도 빠르고 만족스럽습니다.' },
    { productIndex: 0, rating: 4, content: '디자인이 예쁘네요. 배터리도 오래가요.' },
    { productIndex: 0, rating: 5, content: '강추합니다!' },
    { productIndex: 2, rating: 5, content: '맥북 최고에요. 작업 효율이 확 올라갔어요.' },
    { productIndex: 2, rating: 5, content: 'Retina 디스플레이가 정말 선명합니다.' },
    { productIndex: 4, rating: 4, content: '재질이 부드럽고 시원해요.' },
    { productIndex: 6, rating: 5, content: '유기농이라 믿고 먹어요.' },
    { productIndex: 8, rating: 4, content: '피부가 촉촉해졌어요.' },
  ];

  const orderItems = await Promise.all(
    reviewsData.map((review) => {
      const product = createdProducts[review.productIndex];

      return prisma.orderItem.create({
        data: {
          subOrderId: subOrder.id,
          productId: product.id,
          productName: product.name,
          price: product.price,
          quantity: 1,
        },
      });
    }),
  );

  console.log('✅ Orders created');

  await Promise.all(
    reviewsData.map((r, index) =>
      prisma.review.create({
        data: {
          productId: createdProducts[r.productIndex].id,
          userId: buyer.id,
          orderItemId: orderItems[index].id,
          rating: r.rating,
          content: r.content,
        },
      }),
    ),
  );

  console.log('✅ Reviews created');

  // ─── Buyer Cart ───
  const cart = await prisma.cart.create({
    data: { userId: buyer.id },
  });

  await prisma.cartItem.create({
    data: {
      cartId: cart.id,
      productId: createdProducts[0].id,
      quantity: 2,
    },
  });

  console.log('✅ Cart created');

  const searchCacheKeys = await redis.keys('products:search:*');
  if (searchCacheKeys.length > 0) {
    await redis.del(...searchCacheKeys);
  }
  console.log('✅ Product search cache cleared');

  console.log('\n🎉 Seeding completed!');
  console.log('  Admin: admin@opener.com / password123');
  console.log('  Buyer: buyer@opener.com / password123');
  console.log('  Seller: seller@opener.com / password123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    redis.disconnect();
    await prisma.$disconnect();
  });
