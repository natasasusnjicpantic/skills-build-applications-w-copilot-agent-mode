import { Router, Request, Response } from 'express';
import { Team } from '../models';

const router = Router();

// Get all teams
router.get('/', async (req: Request, res: Response) => {
  try {
    const teams = await Team.find()
      .populate('leaderId', '-passwordHash')
      .populate('memberIds', '-passwordHash');
    res.json(teams);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch teams' });
  }
});

// Get team by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const team = await Team.findById(req.params.id)
      .populate('leaderId', '-passwordHash')
      .populate('memberIds', '-passwordHash');
    if (!team) {
      return res.status(404).json({ error: 'Team not found' });
    }
    res.json(team);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch team' });
  }
});

// Create team
router.post('/', async (req: Request, res: Response) => {
  try {
    const { name, description, leaderId } = req.body;

    if (!name || !leaderId) {
      return res.status(400).json({ error: 'Missing required fields' });
    }

    const team = new Team({
      name,
      description,
      leaderId,
      memberIds: [leaderId],
    });

    await team.save();
    await team.populate('leaderId', '-passwordHash');
    res.status(201).json(team);
  } catch (error) {
    res.status(500).json({ error: 'Failed to create team' });
  }
});

// Update team
router.put('/:id', async (req: Request, res: Response) => {
  try {
    const team = await Team.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
    })
      .populate('leaderId', '-passwordHash')
      .populate('memberIds', '-passwordHash');
    if (!team) {
      return res.status(404).json({ error: 'Team not found' });
    }
    res.json(team);
  } catch (error) {
    res.status(500).json({ error: 'Failed to update team' });
  }
});

// Add member to team
router.post('/:id/members', async (req: Request, res: Response) => {
  try {
    const { memberId } = req.body;
    const team = await Team.findByIdAndUpdate(
      req.params.id,
      { $addToSet: { memberIds: memberId } },
      { new: true }
    )
      .populate('leaderId', '-passwordHash')
      .populate('memberIds', '-passwordHash');
    res.json(team);
  } catch (error) {
    res.status(500).json({ error: 'Failed to add member' });
  }
});

// Delete team
router.delete('/:id', async (req: Request, res: Response) => {
  try {
    const team = await Team.findByIdAndDelete(req.params.id);
    if (!team) {
      return res.status(404).json({ error: 'Team not found' });
    }
    res.json({ message: 'Team deleted' });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete team' });
  }
});

export default router;
