import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://iuttotvgtpyrrjsggtym.supabase.co';
const supabaseKey = 'sb_publishable_HI7Yu9vWB93MvQMYmcpMmg_Dsg6M82h';

export const supabase = createClient(supabaseUrl, supabaseKey);
