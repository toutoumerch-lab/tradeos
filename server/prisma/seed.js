/**
 * Prisma Seed — Development data
 *
 * Run with:
 *   npm run db:seed
 *   — or —
 *   npx prisma db seed
 *
 * Idempotent: uses upsert so it's safe to run multiple times.
 */
import { PrismaClient, ChallengeType, PayoutFrequency } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Seeding database...\n')

  // ── Admin user ──────────────────────────────────────────────
  const adminPassword = await bcrypt.hash('admin123', 10)
  const admin = await prisma.user.upsert({
    where:  { email: 'admin@tradeos.io' },
    update: {},
    create: {
      email:    'admin@tradeos.io',
      password: adminPassword,
      username: 'tradeos_admin',
      fullName: 'TradeOS Admin',
      role:     'ADMIN',
    },
  })
  console.log(`  ✓ Admin user: ${admin.email}`)

  // ── Demo user ───────────────────────────────────────────────
  const demoPassword = await bcrypt.hash('demo1234', 10)
  const demo = await prisma.user.upsert({
    where:  { email: 'demo@tradeos.io' },
    update: {},
    create: {
      email:    'demo@tradeos.io',
      password: demoPassword,
      username: 'trader_demo',
      fullName: 'Demo Trader',
    },
  })
  console.log(`  ✓ Demo user: ${demo.email}`)

  // ── Prop firms ──────────────────────────────────────────────
  const firms = [
    {
      slug:          'ftmo',
      name:          'FTMO',
      websiteUrl:    'https://ftmo.com',
      country:       'Czech Republic',
      description:   'One of the most established prop trading firms globally. Known for transparent rules and reliable payouts.',
      minAccountSize: 10_000,
      maxAccountSize: 200_000,
      challengeType:  ChallengeType.TWO_STEP,
      profitTarget:   10.00,
      maxDailyLoss:   5.00,
      maxTotalLoss:   10.00,
      minTradingDays: 4,
      profitSplit:    80.00,
      payoutFrequency: PayoutFrequency.MONTHLY,
      challengeFee:   155,
    },
    {
      slug:          'the-funded-trader',
      name:          'The Funded Trader',
      websiteUrl:    'https://thefundedtraderprogram.com',
      country:       'United States',
      description:   'Flexible funding programs with some of the highest account sizes in the industry.',
      minAccountSize: 5_000,
      maxAccountSize: 400_000,
      challengeType:  ChallengeType.TWO_STEP,
      profitTarget:   8.00,
      maxDailyLoss:   4.00,
      maxTotalLoss:   8.00,
      minTradingDays: 5,
      profitSplit:    90.00,
      payoutFrequency: PayoutFrequency.BIWEEKLY,
      challengeFee:   99,
    },
    {
      slug:          'my-forex-funds',
      name:          'My Forex Funds',
      websiteUrl:    'https://myforexfunds.com',
      country:       'United Arab Emirates',
      description:   'Popular for its Rapid program with instant funding and no challenge phase.',
      minAccountSize: 10_000,
      maxAccountSize: 300_000,
      challengeType:  ChallengeType.INSTANT_FUNDING,
      profitTarget:   null,
      maxDailyLoss:   5.00,
      maxTotalLoss:   12.00,
      minTradingDays: null,
      profitSplit:    75.00,
      payoutFrequency: PayoutFrequency.BIWEEKLY,
      challengeFee:   299,
    },
  ]

  const createdFirms = []
  for (const firm of firms) {
    const created = await prisma.propFirm.upsert({
      where:  { slug: firm.slug },
      update: {},
      create: firm,
    })
    createdFirms.push(created)
    console.log(`  ✓ PropFirm: ${created.name}`)
  }

  // ── Seed reviews ────────────────────────────────────────────
  const reviewData = [
    { firmId: createdFirms[0].id, userId: demo.id, rating: 5, title: 'Best prop firm out there', body: 'Incredibly transparent rules. Got funded on first attempt.' },
    { firmId: createdFirms[1].id, userId: demo.id, rating: 4, title: 'Great payouts, slow support', body: 'Payouts arrived bi-weekly without issues. Support response is a bit slow.' },
  ]
  for (const rev of reviewData) {
    await prisma.review.upsert({
      where:  { firmId_userId: { firmId: rev.firmId, userId: rev.userId } },
      update: {},
      create: rev,
    })
  }
  console.log(`  ✓ Reviews seeded`)

  console.log('\n✅ Seeding complete!')
}

main()
  .catch((e) => { console.error('Seed error:', e); process.exit(1) })
  .finally(async () => { await prisma.$disconnect() })
