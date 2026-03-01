-- Migration 002: Firms
-- Run order: after 001

CREATE TABLE IF NOT EXISTS firms (
  id               UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug             VARCHAR(255) UNIQUE NOT NULL,
  name             VARCHAR(255) NOT NULL,
  logo_url         TEXT,
  website_url      TEXT,
  description      TEXT,
  country          VARCHAR(100),

  -- Funding & accounts
  min_account_size  INTEGER,                     -- USD
  max_account_size  INTEGER,                     -- USD

  -- Challenge & rules
  challenge_type    VARCHAR(50),                 -- one_step, two_step, instant, etc.
  profit_target     NUMERIC(5,2),               -- % e.g. 8.00
  max_daily_loss    NUMERIC(5,2),               -- %
  max_total_loss    NUMERIC(5,2),               -- %
  min_trading_days  INTEGER,

  -- Payout
  profit_split      NUMERIC(5,2),               -- % e.g. 80.00
  payout_frequency  VARCHAR(50),                -- weekly, biweekly, monthly

  -- Fees
  challenge_fee     INTEGER,                    -- USD for smallest account

  -- Meta
  is_active         BOOLEAN NOT NULL DEFAULT TRUE,
  created_at        TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at        TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_firms_slug       ON firms(slug);
CREATE INDEX IF NOT EXISTS idx_firms_is_active  ON firms(is_active);
CREATE INDEX IF NOT EXISTS idx_firms_profit_split ON firms(profit_split DESC);
