const supabase = require('../../configs/db');

export default async function handler(req, res) {
  if (req.method === 'POST') {
    try {
      const { mining_type, user_id } = req.body;

      // Add logic to calculate rate, duration, and total reward based on mining_type

      const { data, error } = await supabase
        .from('mining_sessions')
        .insert([
          { mining_type, user_id /* Add other calculated fields */ },
        ]);

      if (error) {
        throw error;
      }

      res.status(201).json(data);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  } else {
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}