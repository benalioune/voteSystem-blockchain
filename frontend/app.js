// Contract ABI and address
const contractABI = [
    {
        "inputs": [{"internalType":"string[]","name":"_candidateNames","type":"string[]"}],
        "stateMutability":"nonpayable",
        "type":"constructor"
    },
    {
        "inputs":[{"internalType":"uint256","name":"_candidateId","type":"uint256"}],
        "name":"vote",
        "outputs":[],
        "stateMutability":"nonpayable",
        "type":"function"
    },
    {
        "inputs":[],
        "name":"getResults",
        "outputs":[
            {"internalType":"uint256[]","name":"","type":"uint256[]"},
            {"internalType":"string[]","name":"","type":"string[]"},
            {"internalType":"uint256[]","name":"","type":"uint256[]"}
        ],
        "stateMutability":"view",
        "type":"function"
    },
    {
        "inputs":[{"internalType":"uint256","name":"_candidateId","type":"uint256"}],
        "name":"getCandidate",
        "outputs":[
            {"internalType":"uint256","name":"","type":"uint256"},
            {"internalType":"string","name":"","type":"string"},
            {"internalType":"uint256","name":"","type":"uint256"}
        ],
        "stateMutability":"view",
        "type":"function"
    },
    {
        "inputs":[],
        "name":"closeVoting",
        "outputs":[],
        "stateMutability":"nonpayable",
        "type":"function"
    },
    {
        "inputs":[{"internalType":"address","name":"","type":"address"}],
        "name":"voters",
        "outputs":[{"internalType":"bool","name":"","type":"bool"}],
        "stateMutability":"view",
        "type":"function"
    },
    {
        "inputs":[],
        "name":"votingOpen",
        "outputs":[{"internalType":"bool","name":"","type":"bool"}],
        "stateMutability":"view",
        "type":"function"
    }
];

// Replace with your deployed contract address
const contractAddress = "YOUR_DEPLOYED_CONTRACT_ADDRESS";

let web3;
let contract;
let userAccount;

async function initWeb3() {
    if (window.ethereum) {
        web3 = new Web3(window.ethereum);
        try {
            await window.ethereum.request({ method: 'eth_requestAccounts' });
            const accounts = await web3.eth.getAccounts();
            userAccount = accounts[0];
            contract = new web3.eth.Contract(contractABI, contractAddress);
            return true;
        } catch (error) {
            console.error("User denied account access");
            return false;
        }
    } else {
        alert("Please install MetaMask!");
        return false;
    }
}

async function connectWallet() {
    const connected = await initWeb3();
    if (connected) {
        document.getElementById('status').innerHTML = `
            <p>Connected: ${userAccount}</p>
            <button onclick="loadCandidates()">Load Candidates</button>
        `;
        await loadCandidates();
    }
}

async function loadCandidates() {
    try {
        const candidatesCount = await contract.methods.candidatesCount().call();
        const candidatesList = document.getElementById('candidates-list');
        candidatesList.innerHTML = '';
        
        for (let i = 1; i <= candidatesCount; i++) {
            const candidate = await contract.methods.getCandidate(i).call();
            const div = document.createElement('div');
            div.className = 'candidate';
            div.innerHTML = `
                <span>${candidate[1]} - ${candidate[2]} votes</span>
                <button onclick="vote(${candidate[0]})" ${await hasVoted() ? 'disabled' : ''}>Vote</button>
            `;
            candidatesList.appendChild(div);
        }
        
        document.getElementById('voting-section').style.display = 'block';
        await checkAdmin();
    } catch (error) {
        console.error("Error loading candidates:", error);
    }
}

async function vote(candidateId) {
    try {
        const hasVoted = await contract.methods.voters(userAccount).call();
        if (hasVoted) {
            alert("You have already voted!");
            return;
        }
        
        const tx = await contract.methods.vote(candidateId).send({ from: userAccount });
        console.log("Vote transaction:", tx);
        
        alert("Vote cast successfully!");
        await loadCandidates();
    } catch (error) {
        console.error("Error voting:", error);
        alert("Error casting vote: " + error.message);
    }
}

async function hasVoted() {
    try {
        return await contract.methods.voters(userAccount).call();
    } catch (error) {
        return false;
    }
}

async function checkAdmin() {
    try {
        const owner = await contract.methods.owner().call();
        if (userAccount.toLowerCase() === owner.toLowerCase()) {
            document.getElementById('admin-section').style.display = 'block';
        }
    } catch (error) {
        console.error("Error checking admin:", error);
    }
}

async function closeVoting() {
    try {
        const tx = await contract.methods.closeVoting().send({ from: userAccount });
        console.log("Close voting transaction:", tx);
        
        alert("Voting closed successfully!");
        await loadCandidates();
    } catch (error) {
        console.error("Error closing voting:", error);
        alert("Error closing voting: " + error.message);
    }
}

async function getResults() {
    try {
        const results = await contract.methods.getResults().call();
        const resultsList = document.getElementById('results-list');
        resultsList.innerHTML = '';
        
        for (let i = 0; i < results[0].length; i++) {
            const div = document.createElement('div');
            div.innerHTML = `${results[1][i]}: ${results[2][i]} votes`;
            resultsList.appendChild(div);
        }
        
        document.getElementById('results-section').style.display = 'block';
    } catch (error) {
        console.error("Error getting results:", error);
    }
}

// Initialize
window.addEventListener('load', async () => {
    if (contractAddress !== "YOUR_DEPLOYED_CONTRACT_ADDRESS") {
        await initWeb3();
        await loadCandidates();
    }
});
