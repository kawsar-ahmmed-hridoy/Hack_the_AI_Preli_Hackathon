const express = require("express");
const {
registerCandidate, getAllCandidates,
getCandidateVotes
} = require("../controller/candidate.controller");

const router = express.Router();

router.post("/", registerCandidate);
router.get('/', getAllCandidates);
router.get("/:candidate_id/votes",getCandidateVotes);

module.exports = router;
