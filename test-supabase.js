import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://iuttotvgtpyrrjsggtym.supabase.co';
const supabaseKey = 'sb_publishable_HI7Yu9vWB93MvQMYmcpMmg_Dsg6M82h';
const supabase = createClient(supabaseUrl, supabaseKey);

async function test() {
  const { data, error } = await supabase.from('orders').select('*');
  console.log("Error:", error);
  console.log("Data:", data);
}
test();
