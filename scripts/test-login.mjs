import { createClient } from '@supabase/supabase-js';

// Test script to attempt sign-in and print full response from Supabase
// Usage: node scripts/test-login.mjs you@example.com yourPassword

const SUPABASE_URL = 'https://etmhvazrsxlbfzuagwhk.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImV0bWh2YXpyc3hsYmZ6dWFnd2hrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc5NDM4MDAsImV4cCI6MjA3MzUxOTgwMH0.RMOj6OIPAaglqtKBJWUb2SUQB0dCt-WN12vrxITaDfQ';

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function main() {
  const email = process.argv[2];
  const password = process.argv[3];

  if (!email || !password) {
    console.error('Usage: node scripts/test-login.mjs you@example.com yourPassword');
    process.exit(1);
  }

  try {
    const res = await supabase.auth.signInWithPassword({ email, password });
    console.log('Response from supabase.auth.signInWithPassword:');
    console.dir(res, { depth: null });
  } catch (err) {
    console.error('Unexpected error:', err);
  }
}

main();
