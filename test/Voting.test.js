const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("Voting Contract", function () {
  let voting;
  let owner;
  let addr1;
  let addr2;
  let candidateNames = ["Alice", "Bob", "Charlie"];

  beforeEach(async function () {
    [owner, addr1, addr2] = await ethers.getSigners();
    
    const Voting = await ethers.getContractFactory("Voting");
    voting = await Voting.deploy(candidateNames);
  });

  it("Should deploy with correct candidates", async function () {
    expect(await voting.candidatesCount()).to.equal(3);
    
    const candidate1 = await voting.candidates(1);
    expect(candidate1.name).to.equal("Alice");
    expect(candidate1.voteCount).to.equal(0);
  });

  it("Should allow voting once per address", async function () {
    await voting.connect(addr1).vote(1);
    const candidate1 = await voting.candidates(1);
    expect(candidate1.voteCount).to.equal(1);
    
    await expect(
      voting.connect(addr1).vote(1)
    ).to.be.revertedWith("You have already voted");
  });

  it("Should prevent voting for invalid candidates", async function () {
    await expect(
      voting.connect(addr1).vote(0)
    ).to.be.revertedWith("Invalid candidate ID");
    
    await expect(
      voting.connect(addr1).vote(4)
    ).to.be.revertedWith("Invalid candidate ID");
  });

  it("Should close voting only by owner", async function () {
    await expect(
      voting.connect(addr1).closeVoting()
    ).to.be.revertedWith("Only owner can perform this action");
    
    await voting.connect(owner).closeVoting();
    expect(await voting.votingOpen()).to.be.false;
  });

  it("Should not allow voting after voting is closed", async function () {
    await voting.connect(owner).closeVoting();
    
    await expect(
      voting.connect(addr1).vote(1)
    ).to.be.revertedWith("Voting is closed");
  });

  it("Should return correct results", async function () {
    await voting.connect(addr1).vote(1);
    await voting.connect(addr2).vote(2);
    
    const results = await voting.getResults();
    expect(results[0]).to.deep.equal([1, 2, 3]);
    expect(results[1]).to.deep.equal(["Alice", "Bob", "Charlie"]);
    expect(results[2]).to.deep.equal([1, 1, 0]);
  });
});
