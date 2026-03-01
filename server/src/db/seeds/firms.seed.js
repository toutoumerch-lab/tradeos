/**
 * Seed: firms
 *
 * Run with: npm run db:seed
 *
 * Seeds a small set of well-known prop firms for development.
 * Do NOT run in production without clearing first.
 */
import pool from '../pool.js'

const firms = [
  {
    slug: 'ftmo',
    name: 'FTMO',
    website_url: 'https://ftmo.com',
    country: 'Czech Republic',
    description: 'One of the most established prop trading firms globally.',
    min_account_size: 10_000,
    max_account_size: 200_000,
    challenge_type: 'two_step',
    profit_target: 10.00,
    max_daily_loss: 5.00,
    max_total_loss: 10.00,
    min_trading_days: 4,
    profit_split: 80.00,
    payout_frequency: 'monthly',
    challenge_fee: 155,
  },
  {
    slug: 'the-funded-trader',
    name: 'The Funded Trader',
    website_url: 'https://thefundedtraderprogram.com',
    country: 'United States',
    description: 'Flexible funding programs with high account sizes.',
    min_account_size: 5_000,
    max_account_size: 400_000,
    challenge_type: 'two_step',
    profit_target: 8.00,
    max_daily_loss: 4.00,
    max_total_loss: 8.00,
    min_trading_days: 5,
    profit_split: 90.00,
    payout_frequency: 'biweekly',
    challenge_fee: 99,
  },
]

async function seed() {
  console.log('🌱 Seeding firms...')
  for (const firm of firms) {
    await pool.query(
      `INSERT INTO firms (slug,name,website_url,country,description,
        min_account_size,max_account_size,challenge_type,profit_target,
        max_daily_loss,max_total_loss,min_trading_days,profit_split,payout_frequency,challenge_fee)
       VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15)
       ON CONFLICT (slug) DO NOTHING`,
      [firm.slug, firm.name, firm.website_url, firm.country, firm.description,
       firm.min_account_size, firm.max_account_size, firm.challenge_type, firm.profit_target,
       firm.max_daily_loss, firm.max_total_loss, firm.min_trading_days, firm.profit_split,
       firm.payout_frequency, firm.challenge_fee],
    )
    console.log(`  ✓ ${firm.name}`)
  }
  console.log('✅ Seeding complete')
  await pool.end()
}

seed().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
