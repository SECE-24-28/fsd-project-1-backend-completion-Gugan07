const mongoose = require("mongoose");
require("dotenv").config();
const Pet = require("./Models/PetModel");

const pets = [
  { petName: "Charlie", species: "Dog", breed: "Labrador · Playful & friendly", age: "2 Years", gender: "Male", listingType: "Adoption (Free)", price: 0, location: "New York", description: "Charlie is a friendly Labrador who loves to play fetch and cuddle. Vaccinated and neutered.", imageUrl: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?q=80&w=400" },
  { petName: "Milo", species: "Cat", breed: "Tabby Cat · Calm & cuddly", age: "1 Year", gender: "Male", listingType: "Adoption (Free)", price: 0, location: "Boston", description: "Milo is a calm tabby cat who loves to sit on laps and purr. Litter trained and vet-checked.", imageUrl: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?q=80&w=400" },
  { petName: "Max", species: "Dog", breed: "German Shepherd · Loyal & smart", age: "3 Years", gender: "Male", listingType: "Adoption (Free)", price: 0, location: "Chicago", description: "Max is a loyal and intelligent German Shepherd. Great with kids and fully trained.", imageUrl: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?q=80&w=400" },
  { petName: "Bella", species: "Cat", breed: "Siamese Cat · Playful & vocal", age: "2 Years", gender: "Female", listingType: "Adoption (Free)", price: 0, location: "Austin", description: "Bella is a beautiful Siamese cat who loves attention. She is playful, healthy and vaccinated.", imageUrl: "https://images.unsplash.com/photo-1574158622682-e40e69881006?q=80&w=400" },
  { petName: "Daisy", species: "Dog", breed: "Beagle · Energetic & sweet", age: "1 Year", gender: "Female", listingType: "Adoption (Free)", price: 0, location: "Seattle", description: "Daisy is an energetic Beagle pup who loves outdoor adventures. Vaccinated and ready for a new home.", imageUrl: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?q=80&w=400" },
  { petName: "Cleo", species: "Cat", breed: "Persian Cat · Gentle & loving", age: "4 Years", gender: "Female", listingType: "Adoption (Free)", price: 0, location: "Miami", description: "Cleo is a gentle Persian cat with a gorgeous coat. She loves quiet environments and gentle cuddles.", imageUrl: "https://images.unsplash.com/photo-1519052537078-e6302a4968d4?q=80&w=400" },
  { petName: "Buddy", species: "Dog", breed: "Golden Retriever · Gentle & loving", age: "2 Years", gender: "Male", listingType: "For Sale", price: 200, location: "Los Angeles", description: "Buddy is a stunning Golden Retriever with a heart of gold. Loves swimming and playing with kids.", imageUrl: "https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=400" },
  { petName: "Tweety", species: "Bird", breed: "Canary · Cheerful & melodious", age: "1 Year", gender: "Male", listingType: "For Sale", price: 50, location: "Dallas", description: "Tweety is a vibrant canary who loves to sing all day. Perfect for a peaceful home.", imageUrl: "https://images.unsplash.com/photo-1444464666168-49d633b86797?q=80&w=400" },
  { petName: "Snowball", species: "Rabbit", breed: "Holland Lop · Fluffy & gentle", age: "8 Months", gender: "Female", listingType: "Adoption (Free)", price: 0, location: "Portland", description: "Snowball is a fluffy Holland Lop rabbit who is litter trained and loves to hop around.", imageUrl: "https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?q=80&w=400" },
];

mongoose.connect(process.env.MONGO_URL)
  .then(async () => {
    console.log("MongoDB connected");
    await Pet.deleteMany({});
    await Pet.insertMany(pets);
    console.log("✅ Seeded", pets.length, "pets successfully!");
    process.exit(0);
  })
  .catch(err => { console.log("Connection failed:", err.message); process.exit(1); });
