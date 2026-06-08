require('dotenv').config();
const mongoose = require('mongoose');
const Pet = require('./Models/PetModel');

const pets = [
  { petName: 'Buddy',   species: 'Dog', breed: 'Golden Retriever',  age: '2 years', gender: 'Male',   listingType: 'Adoption (Free)', price: 0,   location: 'New York',  description: 'Playful and friendly dog.',   imageUrl: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=400' },
  { petName: 'Luna',    species: 'Cat', breed: 'Persian Cat',        age: '1 year',  gender: 'Female', listingType: 'Adoption (Free)', price: 0,   location: 'Boston',    description: 'Calm and cuddly cat.',        imageUrl: 'https://images.unsplash.com/photo-1519052537078-e6302a4968d4?q=80&w=400' },
  { petName: 'Rocky',   species: 'Dog', breed: 'Beagle',             age: '3 years', gender: 'Male',   listingType: 'For Sale',        price: 150, location: 'Chicago',   description: 'Energetic and loyal beagle.', imageUrl: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=400' },
  { petName: 'Bella',   species: 'Cat', breed: 'Siamese Cat',        age: '2 years', gender: 'Female', listingType: 'Adoption (Free)', price: 0,   location: 'Austin',    description: 'Playful and vocal cat.',      imageUrl: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?q=80&w=400' },
  { petName: 'Max',     species: 'Dog', breed: 'German Shepherd',    age: '3 years', gender: 'Male',   listingType: 'For Sale',        price: 200, location: 'Seattle',   description: 'Smart and loyal shepherd.',   imageUrl: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?q=80&w=400' },
  { petName: 'Cleo',    species: 'Cat', breed: 'Persian Cat',        age: '4 years', gender: 'Female', listingType: 'Adoption (Free)', price: 0,   location: 'Miami',     description: 'Gentle and loving cat.',      imageUrl: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?q=80&w=400' },
  { petName: 'Charlie', species: 'Dog', breed: 'Labrador',           age: '2 years', gender: 'Male',   listingType: 'Adoption (Free)', price: 0,   location: 'Dallas',    description: 'Friendly and energetic lab.', imageUrl: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=400' },
  { petName: 'Milo',    species: 'Cat', breed: 'Tabby Cat',          age: '1 year',  gender: 'Male',   listingType: 'Adoption (Free)', price: 0,   location: 'Denver',    description: 'Calm and cuddly tabby.',      imageUrl: 'https://images.unsplash.com/photo-1518791841217-8f162f1e1131?q=80&w=400' },
];

mongoose.connect(process.env.MONGO_URL)
  .then(async () => {
    console.log('MongoDB connected');
    await Pet.deleteMany({});
    await Pet.insertMany(pets);
    console.log('✅ Seeded', pets.length, 'pets successfully!');
    mongoose.connection.close();
  })
  .catch(err => console.log('Connection failed:', err.message));
