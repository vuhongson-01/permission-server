const bcrypt = require('bcryptjs');

async function generateHashedPassword(password) {
    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    console.log(`Original password: ${password}`);
    console.log(`Hashed password: ${hashedPassword}`);
    return hashedPassword;
}

// Example usage
const password = process.argv[2] || 'password123';
generateHashedPassword(password)
    .then(() => {
        console.log('\nYou can use this hashed password in your database for testing.');
    })
    .catch(console.error);
