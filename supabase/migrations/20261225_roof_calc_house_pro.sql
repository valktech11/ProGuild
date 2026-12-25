-- ProGuild — roof-size-calculator house account
-- ===========================================================================
-- Inbound roof-size-calculator leads are filed under ROOF_CALC_PRO_ID (see
-- app/api/roof-size-calculator/route.ts), which falls back to this fixed UUID.
-- That pros row never existed, so every calculator lead insert FK-failed and
-- the submission was silently lost. This creates the house account.
-- is_test = true keeps it out of the public directory, search and sitemap.
-- RUN once per environment. Idempotent.
-- ===========================================================================

insert into pros (id, full_name, business_name, email, is_claimed, profile_status, is_test, trade_slug)
values (
  '4dd8236f-7f4e-43d2-a834-6ed0c08ec689',
  'ProGuild Inbound Leads', 'ProGuild', 'contact@proguild.ai',
  true, 'Active', true, 'roofing'
)
on conflict (id) do nothing;
