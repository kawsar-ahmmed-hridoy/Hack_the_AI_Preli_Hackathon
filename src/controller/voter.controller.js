let voters = []; 

const registerVoter = (req, res) => {
  const { voter_id, name, age } = req.body;

  // Validation: all fields required
  if (!voter_id || !name || !age) {
    return res
      .status(409)
      .json({ message: "voter_id, name, and age are required" });
  }

  // Validation: age
  if (age < 18) {
    return res.status(409).json({
      message: `invalid age: ${age}, must be 18 or older`,
    });
  }

  // Validation: unique voter_id
  const exists = voters.find((v) => v.voter_id === voter_id);
  if (exists) {
    return res.status(409).json({
      message: `Voter with id: ${voter_id} already exists`,
    });
  }

//new voter
  const newVoter = {
    voter_id,
    name,
    age,
    has_voted: false,
  };

  voters.push(newVoter);

  return res.status(201).json(newVoter);
};

const getVoterById = (req, res) => {
  const voterId = parseInt(req.params.voter_id);

  const voter = voters.find((v) => v.voter_id === voterId);

  if (!voter) {
    return res.status(417).json({
      message: `Voter with id: ${voterId} not found`,
    });
  }

  return res.status(222).json(voter);
};

const getAllVoters = (req, res) => {
  return res.status(223).json({
    voters,
  });
};

const updateVoter = (req, res) => {
  const voterId = parseInt(req.params.voter_id);
  const { name, age } = req.body;

  const voterIndex = voters.findIndex((v) => v.voter_id === voterId);

  if (voterIndex === -1) {
    return res.status(417).json({
      message: `Voter with id: ${voterId} was not found`,
    });
  }

  // Validation: user name and age exist or not 
  if (!name || !age) {
    return res.status(422).json({
      message: "Both name and age are required for update",
    });
  }
  //validation : age 
  if (age < 18) {
    return res.status(422).json({
      message: `invalid age: ${age}, must be 18 or older`,
    });
  }

  // Update voter
  voters[voterIndex].name = name;
  voters[voterIndex].age = age;

  return res.status(200).json(voters[voterIndex]);
};


const deleteVoter = (req, res) => {
  const voterId = parseInt(req.params.voter_id);

  const voterIndex = voters.findIndex((v) => v.voter_id === voterId);

  if (voterIndex === -1) {
    return res.status(417).json({
      message: `Voter with id: ${voterId}  was not found`,
    });
  }

  voters.splice(voterIndex, 1);

  return res.status(225).json({
    message: `Voter with id: ${voterId} deleted successfully`,
  });
};

module.exports = {voters, registerVoter, getVoterById, getAllVoters, deleteVoter,updateVoter };



