const express = require('express');
const {registerVoter,getAllVoters,getVoterById,deleteVoter,updateVoter} = require('../controller/voter.controller')

const router = express.Router();

router.post('/', registerVoter);
router.post("/:voter_id", getVoterById);
router.get("/", getAllVoters);
router.put("/:voter_id", updateVoter);
router.delete("/:voter_id", deleteVoter);

module.exports = router;