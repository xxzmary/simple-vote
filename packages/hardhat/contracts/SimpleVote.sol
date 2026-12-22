// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract SimpleVote {
    // Состояние: количество голосов За и Против
    uint256 public yesVotes;
    uint256 public noVotes;

    // Запись: проголосовал ли адрес
    mapping(address => bool) public hasVoted;

    // Событие: испускается при голосовании
    event Voted(address indexed voter, bool support);

    // Функция записи: голосование
    function vote(bool support) external {
        // Проверка безопасности: предотвращение повторного голосования
        require(!hasVoted[msg.sender], "Already voted");

        // Отметить адрес как проголосовавший
        hasVoted[msg.sender] = true;

        // Увеличить счетчик
        if (support) {
            yesVotes += 1;
        } else {
            noVotes += 1;
        }

        // Испустить событие
        emit Voted(msg.sender, support);
    }

    // Функция чтения: получить текущие результаты
    function getVotes() external view returns (uint256 yes, uint256 no) {
        return (yesVotes, noVotes);
    }

    // Функция чтения: проверить, проголосовал ли адрес
    function hasAddressVoted(address addr) external view returns (bool) {
        return hasVoted[addr];
    }
}