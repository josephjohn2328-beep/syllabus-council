// SPDX-License-Identifier: MIT
pragma solidity ^0.8.24;

import {GoodPoll} from "./goodbuild/GoodPoll.sol";

error InvalidMotionText();

contract SyllabusCouncil2872 is GoodPoll {
    struct Entry {
        uint256 id;
        string title;
        address person;
        uint256 amount;
        uint8 state;
    }

    mapping(uint256 => address) public author;
    constructor() GoodPoll(false, address(this)) {}

    function putMotion(string calldata question) external {
        if (bytes(question).length > 96) revert InvalidMotionText();
        uint256 id = this.createPoll(question, 3, uint64(block.timestamp + 3 days));
        author[id] = _msgSender();
    }

    function dashboard(address) external view returns (uint256[4] memory m, Entry[] memory rows) {
        uint256 size = pollCount < 8 ? pollCount : 8;
        rows = new Entry[](size);
        m[0] = pollCount;
        for (uint256 i; i < size; ++i) {
            uint256 id = pollCount - i;
            Poll memory motion = this.getPoll(id);
            uint256[] memory votes = this.results(id);
            uint8 status = block.timestamp < motion.endsAt ? 0 : 1;
            rows[i] = Entry(id, motion.question, author[id], votes[0] + votes[1] + votes[2], status);
            if (i == 0) {
                m[1] = votes[0];
                m[2] = votes[1];
                m[3] = votes[2];
            }
        }
    }
}
