const { voters } = require("./voter.controller");
const { candidates } = require("./candidate.controller");

let votes = []; 
let nextVoteId = 101; 

// POST /api/votes
const castVote = (req, res) => {
  const { voter_id, candidate_id } = req.body;

  const voter = voters.find((v) => v.voter_id === voter_id);
  if (!voter) return res.status(417).json({ message: `Voter with id: ${voter_id} not found` });
  if (voter.has_voted) return res.status(423).json({ message: `Voter with id: ${voter_id} has already voted` });

  const candidate = candidates.find((c) => c.candidate_id === candidate_id);
  if (!candidate) return res.status(417).json({ message: `Candidate with id: ${candidate_id} not found` });

  const vote = {
    vote_id: nextVoteId++,
    voter_id,
    candidate_id,
    timestamp: new Date().toISOString(),
    weight: 1, // default weight
  };

  votes.push(vote);
  voter.has_voted = true;
  candidate.votes += vote.weight;

  return res.status(228).json(vote); 
};

// GET /api/votes/range?candidate_id={id}&from={t1}&to={t2}
const getVotesInRange = (req, res) => {
  const { candidate_id, from, to } = req.query;
  const candidateId = parseInt(candidate_id);
  const candidate = candidates.find(c => c.candidate_id === candidateId);
  if (!candidate) return res.status(417).json({ message: `Candidate with id: ${candidateId} not found` });

  const fromTime = new Date(from);
  const toTime = new Date(to);
  if (isNaN(fromTime) || isNaN(toTime) || fromTime > toTime) return res.status(424).json({ message: "invalid interval: from > to" });

  const votesInRange = votes.filter(
    v => v.candidate_id === candidateId && new Date(v.timestamp) >= fromTime && new Date(v.timestamp) <= toTime
  );

  return res.status(235).json({
    candidate_id: candidateId,
    from: fromTime.toISOString(),
    to: toTime.toISOString(),
    votes_gained: votesInRange.length
  });
};

// GET /api/votes/timeline?candidate_id={id}
const getVoteTimeline = (req, res) => {
  const candidateId = parseInt(req.query.candidate_id);
  const candidate = candidates.find(c => c.candidate_id === candidateId);
  if (!candidate) return res.status(417).json({ message: `Candidate with id: ${candidateId} not found` });

  const timeline = votes
    .filter(v => v.candidate_id === candidateId)
    .map(({ vote_id, timestamp }) => ({ vote_id, timestamp }));

  return res.status(233).json({
    candidate_id: candidateId,
    timeline
  });
};

// POST /api/votes/weighted
const castWeightedVote = (req, res) => {
  const { voter_id, candidate_id, weight } = req.body;

  const voter = voters.find((v) => v.voter_id === voter_id);
  if (!voter) return res.status(417).json({ message: `Voter with id: ${voter_id} not found` });
  if (voter.has_voted) return res.status(423).json({ message: `Voter with id: ${voter_id} has already voted` });

  const candidate = candidates.find((c) => c.candidate_id === candidate_id);
  if (!candidate) return res.status(417).json({ message: `Candidate with id: ${candidate_id} not found` });

  const voteWeight = weight && weight > 0 ? weight : 1;

  const vote = {
    vote_id: nextVoteId++,
    voter_id,
    candidate_id,
    timestamp: new Date().toISOString(),
    weight: voteWeight
  };

  votes.push(vote);
  voter.has_voted = true;
  candidate.votes += voteWeight;

  return res.status(234).json(vote);
};

module.exports = { castVote, votes, getVotesInRange, getVoteTimeline, castWeightedVote };