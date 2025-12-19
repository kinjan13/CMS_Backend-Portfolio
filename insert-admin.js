require('dotenv').config();
const supabase = require('./src/config/supabaseClient');

async function insertAdmin() {
  const hashedPassword = '$2b$10$3owxQZDmiqoFmo9J6Y4tveCeoJ8KuGBcGrBrgfyx6.0g4B9rpMqdG';

  const { data, error } = await supabase
    .from('admins')
    .insert([
      {
        email: 'admin@portfolio.com',
        password: hashedPassword
      }
    ]);

  if (error) {
    console.log('Error inserting admin:', error.message);
  } else {
    console.log('✅ Admin created successfully:', data);
  }
}

insertAdmin();