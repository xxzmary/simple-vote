// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract SimpleVote {
    uint256 public yesVotes;
    uint256 public noVotes;

    mapping(address => bool) public hasVoted;

    event Voted(address indexed voter, bool support);

    function vote(bool support) external {
        require(!hasVoted[msg.sender], "Already voted");

        hasVoted[msg.sender] = true;

        if (support) {
            yesVotes += 1;
        } else {
            noVotes += 1;
        }

        emit Voted(msg.sender, support);
    }

    function getVotes() external view returns (uint256 yes, uint256 no) {
        return (yesVotes, noVotes);
    }

    // Функция чтения: проверить, проголосовал ли адрес
    function hasAddressVoted(address addr) external view returns (bool) {
        return hasVoted[addr];
    }
}
