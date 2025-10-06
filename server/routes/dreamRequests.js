import express from 'express';
import DreamRequest from '../models/DreamRequest.js';
import authMiddleware from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/', authMiddleware, async (req, res) => {
  try {
    const { theme, details } = req.body;
    const newRequest = new DreamRequest({
      theme,
      details,
      user: req.user.id,
    });
    const dream = await newRequest.save();
    res.json(dream);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

router.get('/', authMiddleware, async (req, res) => {
  try {
    const dreams = await DreamRequest.find({ user: req.user.id }).sort({ createdAt: -1 });
    res.json(dreams);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
});

router.put('/:id', authMiddleware, async (req, res) => {
    try {
        const { rating, journal } = req.body;
        let dream = await DreamRequest.findById(req.params.id);

        if(!dream) return res.status(404).json({ msg: 'Dream not found' });
        if(dream.user.toString() !== req.user.id) return res.status(401).json({ msg: 'Not authorized' });

        dream = await DreamRequest.findByIdAndUpdate(
            req.params.id,
            { $set: { rating, journal } },
            { new: true }
        );
        res.json(dream);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

export default router;