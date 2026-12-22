import { expect } from "chai";
import hre from "hardhat";

describe("SimpleVote", function () {
  let ethers: any;
  let simpleVote: any;
  let addr1: any;
  let addr1: any;

  before(async function () {
    ({ ethers } = await hre.network.connect());
  });

  beforeEach(async function () {
    [, addr1] = await ethers.getSigners();
    const SimpleVoteFactory = await ethers.getContractFactory("SimpleVote");
    simpleVote = await SimpleVoteFactory.deploy();
    await simpleVote.waitForDeployment();
  });

  // Тест 1: проверка функции записи
  it("Should increment yesVotes when voting support=true", async function () {
    await simpleVote.connect(addr1).vote(true);
    const [yes, no] = await simpleVote.getVotes();
    expect(yes).to.equal(1);
    expect(no).to.equal(0);
  });

  // Тест 2: проверка испускания события
  it("Should emit Voted event", async function () {
    const tx = await simpleVote.connect(addr1).vote(true);
    await expect(tx).to.emit(simpleVote, "Voted");
  });

  // Тест 3: проверка require (повторное голосование)
  it("Should revert when same address votes twice", async function () {
    await simpleVote.connect(addr1).vote(true);
    await expect(simpleVote.connect(addr1).vote(false)).to.be.revert(ethers);
  });
});
