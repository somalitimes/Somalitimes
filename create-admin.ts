import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
dotenv.config();

const supabaseUrl = process.env.VITE_SUPABASE_URL;
const supabaseKey = process.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  console.error("Missing Supabase credentials in .env");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function createAdmin() {
  const email = 'zaki@somalitimes.com'; // Using valid email format as Supabase requires it
  const password = '12345678';

  console.log(`Setting up admin account for ${email}...`);

  // 1. Sign up the user
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
  });

  if (authError) {
    if (authError.message.includes('already registered')) {
        console.log("Account already exists. Trying to sign in to promote...");
        const { data: signinData, error: signinError } = await supabase.auth.signInWithPassword({ email, password });
        if (signinError) {
            console.error("Error signing in existing user:", signinError.message);
            return;
        }
    } else {
        console.error("Error signing up:", authError.message);
        return;
    }
  }

  // At this point we are signed in as Zaki
  const userResponse = await supabase.auth.getUser();
  const user = userResponse.data.user;

  if (!user) {
    console.error("Could not get current user session.");
    return;
  }

  // 2. Promote to Admin
  console.log("User created/found. Promoting to admin...");
  const { error: updateError } = await supabase
    .from('profiles')
    .update({ role: 'admin' })
    .eq('id', user.id);

  if (updateError) {
    console.error("Failed to promote user. You must run this SQL manually:");
    console.log(`UPDATE public.profiles SET role = 'admin' WHERE email = '${email}';`);
    console.error(updateError.message);
  } else {
    console.log("");
    console.log("=========================================");
    console.log("✅ Admin SUCCESS! You can now log in with:");
    console.log("   Email:    zaki@somalitimes.com");
    console.log("   Password: 12345678");
    console.log("=========================================");
  }
}

createAdmin();
