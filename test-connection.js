require('dotenv').config();
const supabase = require('./src/config/supabaseClient');

async function testConnection() {
  try {
    // Try to get the current user (will be null if not authenticated, but tests connection)
    const { data, error } = await supabase.auth.getUser();
    if (error && error.message !== 'Auth session missing!') {
      console.log('Connection failed:', error.message);
    } else {
      console.log('✅ Supabase connection successful!');
    }
  } catch (err) {
    console.log('Connection failed:', err.message);
  }
}

testConnection();