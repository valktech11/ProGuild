-- ProGuild — allow roof-size-calculator lead sources
-- ===========================================================================
-- The roof-size-calculator files leads with lead_source 'roof_calculator' (or
-- 'roof_calculator_waitlist' for non-serviced states), but those values were not
-- in leads_lead_source_check, so every calculator submission violated the
-- constraint and 500'd. This re-creates the constraint with the two values added.
-- RUN once per environment. Idempotent.
-- ===========================================================================

alter table leads drop constraint if exists leads_lead_source_check;

alter table leads add constraint leads_lead_source_check check (
  lead_source = any (array[
    'Profile_Page','Job_Post','Search_Result','Direct','Registry_Card','Phone_Call',
    'Facebook','Instagram','Referral','Website','Yard_Sign','Walk_In','Other','Insurance',
    'Canvassing','Manual','Storm','Door_Knock','Google',
    'roof_calculator','roof_calculator_waitlist'
  ]::text[])
);
