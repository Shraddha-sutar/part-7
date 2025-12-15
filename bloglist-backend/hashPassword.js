const bcrypt = require('bcrypt')

const password = 'New123'  
const saltRounds = 10

bcrypt.hash(password, saltRounds).then(hash => {
  console.log('Password hash:', hash)
})
