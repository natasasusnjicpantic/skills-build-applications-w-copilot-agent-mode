import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { User, Team, Activity, Workout, Leaderboard } from '../models';

dotenv.config();

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

/**
 * Seed the octofit_db database with sample data
 */
async function seedDatabase() {
  try {
    await mongoose.connect(connectionString);
    console.log('✓ Connected to octofit_db');

    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await User.deleteMany({});
    await Team.deleteMany({});
    await Activity.deleteMany({});
    await Workout.deleteMany({});
    await Leaderboard.deleteMany({});

    // Create sample users
    console.log('👥 Creating users...');
    const users = await User.insertMany([
      {
        username: 'alice_runner',
        email: 'alice@example.com',
        passwordHash: 'hashed_password_123',
        firstName: 'Alice',
        lastName: 'Johnson',
        bio: 'Marathon enthusiast and fitness coach',
      },
      {
        username: 'bob_cyclist',
        email: 'bob@example.com',
        passwordHash: 'hashed_password_456',
        firstName: 'Bob',
        lastName: 'Smith',
        bio: 'Road cycling and mountain biking lover',
      },
      {
        username: 'charlie_swimmer',
        email: 'charlie@example.com',
        passwordHash: 'hashed_password_789',
        firstName: 'Charlie',
        lastName: 'Davis',
        bio: 'Competitive swimmer',
      },
      {
        username: 'diana_gym',
        email: 'diana@example.com',
        passwordHash: 'hashed_password_000',
        firstName: 'Diana',
        lastName: 'Wilson',
        bio: 'Strength training and CrossFit athlete',
      },
      {
        username: 'evan_walker',
        email: 'evan@example.com',
        passwordHash: 'hashed_password_111',
        firstName: 'Evan',
        lastName: 'Brown',
        bio: 'Trail walker and outdoor enthusiast',
      },
    ]);
    console.log(`✓ Created ${users.length} users`);

    // Create sample teams
    console.log('🏆 Creating teams...');
    const teams = await Team.insertMany([
      {
        name: 'The Runners Club',
        description: 'For passionate runners of all levels',
        leaderId: users[0]._id,
        memberIds: [users[0]._id, users[1]._id, users[4]._id],
      },
      {
        name: 'Fitness Legends',
        description: 'Elite athletes pushing their limits',
        leaderId: users[3]._id,
        memberIds: [users[3]._id, users[0]._id],
      },
      {
        name: 'Water Warriors',
        description: 'Swimming and aquatic sports team',
        leaderId: users[2]._id,
        memberIds: [users[2]._id],
      },
    ]);
    console.log(`✓ Created ${teams.length} teams`);

    // Update users with team associations
    await User.findByIdAndUpdate(users[0]._id, { teamId: teams[0]._id });
    await User.findByIdAndUpdate(users[1]._id, { teamId: teams[0]._id });
    await User.findByIdAndUpdate(users[2]._id, { teamId: teams[2]._id });
    await User.findByIdAndUpdate(users[3]._id, { teamId: teams[1]._id });
    await User.findByIdAndUpdate(users[4]._id, { teamId: teams[0]._id });

    // Create sample activities
    console.log('🏃 Creating activities...');
    const today = new Date();
    const activities = await Activity.insertMany([
      // Alice's activities
      {
        userId: users[0]._id,
        teamId: teams[0]._id,
        type: 'run',
        duration: 45,
        distance: 8.5,
        caloriesBurned: 650,
        intensity: 'high',
        notes: 'Morning 5K at the park',
        date: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000),
      },
      {
        userId: users[0]._id,
        teamId: teams[0]._id,
        type: 'run',
        duration: 30,
        distance: 5.2,
        caloriesBurned: 450,
        intensity: 'moderate',
        notes: 'Evening jog',
        date: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000),
      },
      // Bob's activities
      {
        userId: users[1]._id,
        teamId: teams[0]._id,
        type: 'bike',
        duration: 60,
        distance: 25.3,
        caloriesBurned: 700,
        intensity: 'high',
        notes: 'Mountain trail cycling',
        date: new Date(today.getTime() - 2 * 24 * 60 * 60 * 1000),
      },
      {
        userId: users[1]._id,
        teamId: teams[0]._id,
        type: 'bike',
        duration: 40,
        distance: 15.8,
        caloriesBurned: 450,
        intensity: 'moderate',
        notes: 'Road cycling',
        date: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000),
      },
      // Charlie's activities
      {
        userId: users[2]._id,
        teamId: teams[2]._id,
        type: 'swim',
        duration: 50,
        distance: 2.5,
        caloriesBurned: 500,
        intensity: 'high',
        notes: 'Freestyle 2500m',
        date: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000),
      },
      // Diana's activities
      {
        userId: users[3]._id,
        teamId: teams[1]._id,
        type: 'gym',
        duration: 90,
        caloriesBurned: 800,
        intensity: 'high',
        notes: 'Strength training - chest and back',
        date: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000),
      },
      // Evan's activities
      {
        userId: users[4]._id,
        teamId: teams[0]._id,
        type: 'walk',
        duration: 60,
        distance: 4.5,
        caloriesBurned: 300,
        intensity: 'low',
        notes: 'Scenic trail walk',
        date: new Date(today.getTime() - 1 * 24 * 60 * 60 * 1000),
      },
    ]);
    console.log(`✓ Created ${activities.length} activities`);

    // Create sample workouts
    console.log('💪 Creating workouts...');
    const workouts = await Workout.insertMany([
      {
        userId: users[0]._id,
        title: '5K Running Program',
        description: 'Beginner to intermediate 5K training program',
        type: 'cardio',
        duration: 45,
        difficulty: 'intermediate',
        exercises: [
          { name: 'Warm-up jog', sets: 1, duration: 5 },
          { name: 'Main run', sets: 1, duration: 35 },
          { name: 'Cool-down walk', sets: 1, duration: 5 },
        ],
      },
      {
        userId: users[3]._id,
        title: 'Upper Body Strength',
        description: 'Advanced strength training for upper body',
        type: 'strength',
        duration: 90,
        difficulty: 'advanced',
        exercises: [
          { name: 'Bench Press', sets: 4, reps: 8 },
          { name: 'Bent-over Rows', sets: 4, reps: 8 },
          { name: 'Pull-ups', sets: 3, reps: 10 },
          { name: 'Dumbbell Curls', sets: 3, reps: 12 },
        ],
      },
      {
        userId: users[2]._id,
        title: 'Endurance Swimming',
        description: 'Long-distance swim training',
        type: 'cardio',
        duration: 60,
        difficulty: 'advanced',
        exercises: [
          { name: 'Freestyle laps', sets: 1, duration: 50 },
          { name: 'Cool-down laps', sets: 1, duration: 10 },
        ],
      },
      {
        userId: users[1]._id,
        title: 'Flexibility and Core',
        description: 'Yoga and core strengthening routine',
        type: 'flexibility',
        duration: 45,
        difficulty: 'intermediate',
        exercises: [
          { name: 'Sun salutations', sets: 5, duration: 15 },
          { name: 'Plank variations', sets: 3, reps: 30 },
          { name: 'Yoga poses', sets: 1, duration: 25 },
        ],
      },
    ]);
    console.log(`✓ Created ${workouts.length} workouts`);

    // Create leaderboard entries
    console.log('📊 Creating leaderboard entries...');
    const leaderboardEntries = await Leaderboard.insertMany([
      {
        userId: users[0]._id,
        teamId: teams[0]._id,
        totalActivities: 2,
        totalDuration: 75,
        totalDistance: 13.7,
        totalCalories: 1100,
        rank: 1,
        lastUpdated: today,
      },
      {
        userId: users[1]._id,
        teamId: teams[0]._id,
        totalActivities: 2,
        totalDuration: 100,
        totalDistance: 41.1,
        totalCalories: 1150,
        rank: 2,
        lastUpdated: today,
      },
      {
        userId: users[3]._id,
        teamId: teams[1]._id,
        totalActivities: 1,
        totalDuration: 90,
        totalDistance: 0,
        totalCalories: 800,
        rank: 1,
        lastUpdated: today,
      },
      {
        userId: users[2]._id,
        teamId: teams[2]._id,
        totalActivities: 1,
        totalDuration: 50,
        totalDistance: 2.5,
        totalCalories: 500,
        rank: 1,
        lastUpdated: today,
      },
      {
        userId: users[4]._id,
        teamId: teams[0]._id,
        totalActivities: 1,
        totalDuration: 60,
        totalDistance: 4.5,
        totalCalories: 300,
        rank: 3,
        lastUpdated: today,
      },
    ]);
    console.log(`✓ Created ${leaderboardEntries.length} leaderboard entries`);

    console.log('\n✅ Database seeding complete!');
    console.log(`   - ${users.length} users`);
    console.log(`   - ${teams.length} teams`);
    console.log(`   - ${activities.length} activities`);
    console.log(`   - ${workouts.length} workouts`);
    console.log(`   - ${leaderboardEntries.length} leaderboard entries`);

    await mongoose.disconnect();
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
