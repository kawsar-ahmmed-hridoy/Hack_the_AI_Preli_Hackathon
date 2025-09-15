const express = require("express");
const {
    castVote,
    getVoteTimeline,
    getVotesInRange,
    castWeightedVote,
} = require("../controller/votes.controller");

const router = express.Router();

router.post("/", castVote);
router.post("/weighted", castWeightedVote);
router.get('/range', getVotesInRange);
router.get('/timeline', getVoteTimeline);

module.exports = router;
