# Blockchain Voting System

A simple blockchain-based voting system built with Ethereum/Solidity.

## Features
- ✅ One vote per address
- ✅ Transparent and secure voting
- ✅ Real-time results
- ✅ Web3 integration
- ✅ Admin controls

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- MetaMask browser extension
- Git

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd blockchain-voting-system
```

2. Install dependencies:
```bash
npm install
```

3. Start local blockchain:
```bash
npm run dev
```

4. Deploy contracts (in new terminal):
```bash
npm run deploy
```

5. Update contract address in `frontend/app.js`

6. Start frontend:
```bash
npm run frontend
```

### Usage

1. Open http://localhost:8000 in your browser
2. Connect MetaMask wallet
3. Vote for your preferred candidate
4. View real-time results

### Testing

Run tests:
```bash
npm test
```

## Team Summary

This project was completed by a team of 5-10 people over 5 hours:

**Team Roles:**
- **Smart Contract Developer**: Created Voting.sol contract
- **Frontend Developer**: Built web interface
- **Test Engineer**: Wrote comprehensive tests
- **DevOps**: Set up deployment pipeline
- **Project Manager**: Coordinated team and documentation

**Key Achievements:**
- ✅ Deployed working smart contract
- ✅ Functional web interface
- ✅ Comprehensive test coverage
- ✅ Clear documentation
- ✅ Team collaboration

## Contract Functions

- `vote(uint candidateId)`: Cast a vote for a candidate
- `getResults()`: Get all voting results
- `closeVoting()`: Close voting (owner only)
- `getCandidate(uint id)`: Get specific candidate details

## Security Features

- One vote per address enforced
- Only owner can close voting
- Transparent vote counting
- Immutable results

## Future Improvements

- Add candidate registration
- Time-based voting periods
- Weighted voting
- Mobile app
- Multi-language support

## Technical Stack

- **Blockchain**: Ethereum
- **Smart Contracts**: Solidity 0.8.19
- **Testing**: Hardhat + Chai
- **Frontend**: HTML, CSS, JavaScript
- **Web3**: Web3.js + MetaMask
