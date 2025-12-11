import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://jrgzcqyuxrgdqcyytajp.supabase.co';
const SUPABASE_ANON_KEY =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpyZ3pjcXl1eHJnZHFjeXl0YWpwIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjUxOTk5MzMsImV4cCI6MjA4MDc3NTkzM30.2hcAcnDTsyVEyJymmiGrGB3W_xt4FgnMLaRX2MIbrFw';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);