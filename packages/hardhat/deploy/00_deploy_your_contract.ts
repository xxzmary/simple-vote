import { artifacts, deployScript } from "../rocketh/deploy.js";

export default deployScript(
  async ({ deploy, namedAccounts }) => {
    const { deployer } = namedAccounts;

    await deploy("SimpleVote", {
      account: deployer,
      artifact: artifacts.SimpleVote,
      args: [],
    });
  },
  { tags: ["SimpleVote"] },
);
