const app = require('./app')
const config = require('./utils/config')
const mongoose = require('mongoose')

mongoose.connect(config.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('Error connecting to MongoDB:', err.message))

app.listen(config.PORT, () => {
  console.log(`Server running on port ${config.PORT}`)
})
