"use client";

import { useState } from "react";
import type { NextPage } from "next";
import { useAccount } from "wagmi";
import { useScaffoldReadContract, useScaffoldWriteContract } from "~~/hooks/scaffold-eth";
import { notification } from "~~/utils/scaffold-eth";

const Home: NextPage = () => {
  const { address: connectedAddress } = useAccount();
  const [isLoading, setIsLoading] = useState(false);

  const { data: votes, refetch } = useScaffoldReadContract({
    contractName: "SimpleVote",
    functionName: "getVotes",
  });

  const { data: hasVoted } = useScaffoldReadContract({
    contractName: "SimpleVote",
    functionName: "hasAddressVoted",
    args: [connectedAddress],
  });

  const { writeContractAsync } = useScaffoldWriteContract({
    contractName: "SimpleVote",
  });

  const handleVote = async (support: boolean) => {
    if (!connectedAddress) {
      notification.error("Please connect your wallet first");
      return;
    }
    setIsLoading(true);
    try {
      await writeContractAsync({
        functionName: "vote",
        args: [support],
      });
      notification.success("Vote submitted!");
      refetch();
    } catch (error) {
      notification.error("Vote failed");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const yesVotes = votes ? Number(votes[0]) : 0;
  const noVotes = votes ? Number(votes[1]) : 0;

  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-8">
      <h1 className="text-4xl font-bold mb-8">Simple Vote DApp</h1>

      {}
      <div className="stats shadow mb-8">
        <div className="stat">
          <div className="stat-title">Yes Votes</div>
          <div className="stat-value text-success">{yesVotes}</div>
        </div>
        <div className="stat">
          <div className="stat-title">No Votes</div>
          <div className="stat-value text-error">{noVotes}</div>
        </div>
      </div>

      {}
      <p className="mb-4">
        Connected:{" "}
        {connectedAddress ? `${connectedAddress.slice(0, 6)}...${connectedAddress.slice(-4)}` : "Not connected"}
      </p>

      {}
      {hasVoted !== undefined && (
        <p className="mb-4 text-lg">{hasVoted ? "You have already voted" : "You have not voted yet"}</p>
      )}

      {}
      <div className="flex gap-4">
        <button
          className="btn btn-success btn-lg"
          onClick={() => handleVote(true)}
          disabled={isLoading || hasVoted === true}
        >
          {isLoading ? "Voting..." : "Vote YES"}
        </button>
        <button
          className="btn btn-error btn-lg"
          onClick={() => handleVote(false)}
          disabled={isLoading || hasVoted === true}
        >
          {isLoading ? "Voting..." : "Vote NO"}
        </button>
      </div>

      {}
      {isLoading && <p className="mt-4 text-info">Transaction pending...</p>}
    </div>
  );
};

export default Home;
