const mongoose = require('mongoose');


async function connectToDB() {
    
// Connect to MongoDB   

try {
    await mongoose.connect(process.env.MONGO_URI );
    console.log('Connected to MongoDB...');
} catch (error) {
    console.log('Could not connect to MongoDB...', error);
}

}

module.exports = { connectToDB };


// mongoose.connect(process.env.MONGO_URI )
//     .then(() => console.log('Connected to MongoDB...'))
//     .catch(err => console.log('Could not connect to MongoDB...', err));
