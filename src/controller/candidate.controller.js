let candidates = []; 


const registerCandidate = (req, res) => {
  const { candidate_id, name, party } = req.body;

  if (!candidate_id || !name || !party) {
    return res
      .status(400)
      .json({ message: "candidate_id, name, and party are required" });
  }

  const exists = candidates.find((c) => c.candidate_id === candidate_id);
  if (exists) {
    return res
      .status(409)
      .json({ message: `Candidate with id: ${candidate_id} already exists` });
  }

  const newCandidate = {
    candidate_id,
    name,
    party,
    votes: 0,
  };

  candidates.push(newCandidate);

  return res.status(226).json(newCandidate); 
};

const getAllCandidates = (req, res) => {
  const { party } = req.query;

  let filteredCandidates = candidates;

  if (party) {
    filteredCandidates = candidates.filter(
      (c) => c.party.toLowerCase() === party.toLowerCase()
    );
    return res.status(230).json({
      candidates: filteredCandidates.map(({ candidate_id, name, party }) => ({
        candidate_id,
        name,
        party,
      })),
    });
  }

  const candidateList = candidates.map(({ candidate_id, name, party }) => ({
    candidate_id,
    name,
    party,
  }));

  return res.status(227).json({
    candidates: candidateList,
  });
};
const getCandidateVotes = (req, res) => {
  const candidateId = parseInt(req.params.candidate_id);

  const candidate = candidates.find((c) => c.candidate_id === candidateId);

  if (!candidate) {
    return res.status(417).json({
      message: `Candidate with id: ${candidateId} not found`,
    });
  }

  return res.status(229).json({
    candidate_id: candidate.candidate_id,
    votes: candidate.votes,
  }); // 229 Counted
};

module.exports = {
  candidates,
  registerCandidate,
  getAllCandidates,
  getCandidateVotes,
};
