const { candidates } = require("./candidate.controller");

// GET /api/results - all candidates sorted by votes
const getResults = (req, res) => {
  if (candidates.length === 0) {
    return res.status(417).json({ message: "No candidates registered" });
  }

  const sortedCandidates = [...candidates].sort((a, b) => b.votes - a.votes);

  return res.status(231).json({
    results: sortedCandidates.map(({ candidate_id, name, votes }) => ({
      candidate_id,
      name,
      votes,
    })),
  }); // 231 Results
};

// GET /api/winners - candidate(s) with highest votes
const getWinners = (req, res) => {
  if (candidates.length === 0) {
    return res.status(417).json({ message: "No candidates registered" });
  }

  const maxVotes = Math.max(...candidates.map((c) => c.votes));

  const winners = candidates.filter((c) => c.votes === maxVotes);

  return res.status(232).json({
    winners: winners.map(({ candidate_id, name, votes }) => ({
      candidate_id,
      name,
      votes,
    })),
  }); // 232 Winners
};

module.exports = { getResults, getWinners };
