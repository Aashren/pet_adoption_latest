const express = require('express');
const router = express.Router();
const Pet = require('../models/Pet');

// GET /api/pets
router.get('/', async (req, res) => {
  try {
    const pets = await Pet.find().sort({ createdAt: -1 });
    res.json(pets);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/pets
router.post('/', async (req, res) => {
  try {
    const { name, type, age, description, image, imagePublicId } = req.body;
    const pet = new Pet({ name, type, age, description, image, imagePublicId });
    await pet.save();
    res.status(201).json(pet);
  } catch (err) {
    console.error('Create pet error', err);
    res.status(400).json({ error: err.message });
  }
});

// DELETE /api/pets/:id
router.delete('/:id', async (req, res) => {
  try {
    const pet = await Pet.findById(req.params.id);
    if (!pet) return res.status(404).json({ error: 'Not found' });
    // NOTE: if you store Cloudinary public_id, you can delete the image here
    await Pet.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    console.error('Delete pet error', err);
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;
