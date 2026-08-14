import { Router, Request, Response } from 'express';
import { User } from '../models';

const router = Router();

// Get all users
router.get('/', async (req: Request, res: Response) => {
  try {
    console.log('Fetching all users...');
    const users = await User.find().select('-passwordHash');
    console.log(`Found ${users.length} users`);
    res.json(users);
  } catch (error: any) {
    console.error('Error fetching users:', error?.message || error);
    res.status(500).json({ 
      error: 'Failed to fetch users', 
      details: error?.message || String(error) 
    });
  }
});

// Get user by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const user = await User.findById(req.params.id).select('-passwordHash');
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch user' });
  }
});

// Create user
router.post('/', async (req: Request, res: Response) => {
  try {
    const { username, email, passwordHash, firstName, lastName } = req.body;

    if (!username || !email || !passwordHash) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const user = new User({
      username,
      email,
      passwordHash,
      firstName,
      lastName,
    });

    await user.save();
    res.status(201).json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create user' });
  }
});

// Update user
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update user' });
  }
});

// Delete user
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.json({ message: 'User deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete user' });
  }
});

export default router;
