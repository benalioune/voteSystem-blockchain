const { ethers } = require("hardhat");

async function main() {
  const candidateNames = ["Alice", "Bob", "Charlie", "Diana"];
  
  const Voting = await ethers.getContractFactory("Voting");
  const voting = await Voting.deploy(candidateNames);
  
  console.log("Voting contract deployed to:", voting.address);
  console.log("Candidates:", candidateNames);
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
