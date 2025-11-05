import { ethers } from 'ethers';
import readline from 'readline';

const colors = {
    reset: '\x1b[0m',
    bright: '\x1b[1m',
    green: '\x1b[32m',
    blue: '\x1b[34m',
    yellow: '\x1b[33m',
    cyan: '\x1b[36m',
    red: '\x1b[31m'
};


function print(text, color = 'reset') {
    console.log(colors[color] + text + colors.reset);
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function question(query) {
    return new Promise(resolve => rl.question(query, resolve));
}

function parseOutcome(outcomeStr) {
    const lower = outcomeStr.toLowerCase().trim();
    if (lower === 'draw' || lower === 'd' || lower === '0') return 0;
    if (lower === 'home' || lower === 'h' || lower === '1') return 1;
    if (lower === 'away' || lower === 'a' || lower === '2') return 2;
    return null;
}

function formatOutcome(outcome) {
    if (outcome === 0) return 'Draw';
    if (outcome === 1) return 'Home';
    if (outcome === 2) return 'Away';
    return 'Unknown';
}

async function main() {
    print('\n╔════════════════════════════════════════════════════════╗', 'bright');
    print('║     Football Bet Ticket Hash Calculator v1.0          ║', 'bright');
    print('╚════════════════════════════════════════════════════════╝\n', 'bright');

    try {
        // Get creator address
        print('Enter creator wallet address:', 'cyan');
        const creatorAddress = await question('> ');

        if (!ethers.isAddress(creatorAddress)) {
            print('❌ Invalid Ethereum address!', 'red');
            rl.close();
            return;
        }

        // Get number of games
        print('\nHow many games in this ticket?', 'cyan');
        const numGamesStr = await question('> ');
        const numGames = parseInt(numGamesStr);

        if (isNaN(numGames) || numGames < 1 || numGames > 20) {
            print('❌ Invalid number of games (must be 1-20)', 'red');
            rl.close();
            return;
        }

        // Get outcomes for each game
        const outcomes = [];
        print('\n' + '─'.repeat(60), 'blue');
        print('Enter prediction for each game:', 'yellow');
        print('  Options: Home/H/1, Draw/D/0, Away/A/2', 'yellow');
        print('─'.repeat(60) + '\n', 'blue');

        for (let i = 0; i < numGames; i++) {
            let outcome = null;
            while (outcome === null) {
                print(`Game ${i + 1} prediction:`, 'cyan');
                const input = await question('> ');
                outcome = parseOutcome(input);

                if (outcome === null) {
                    print('❌ Invalid outcome. Use: Home/H/1, Draw/D/0, or Away/A/2', 'red');
                }
            }
            outcomes.push(outcome);
            print(`✓ Game ${i + 1}: ${formatOutcome(outcome)}`, 'green');
        }

        // Get salt (secret password)
        print('\n' + '─'.repeat(60), 'blue');
        print('Enter salt (secret password shared with platform owner):', 'cyan');
        print('  This must be kept secret and shared only with the owner!', 'yellow');
        print('─'.repeat(60), 'blue');
        const salt = await question('> ');

        if (salt.length < 8) {
            print('⚠️  Warning: Salt is very short. Consider using a longer secret!', 'yellow');
        }

        // Calculate hash using ethers v6 syntax
        print('\n' + '═'.repeat(60), 'bright');
        print('📊 CALCULATING HASH...', 'bright');
        print('═'.repeat(60) + '\n', 'bright');

        const hash = ethers.solidityPackedKeccak256(
            ['uint256[]', 'string', 'address'],
            [outcomes, salt, creatorAddress]
        );

        print('✅ HASH CALCULATED SUCCESSFULLY!\n', 'green');

        print('GENERATED HASH:', 'green');
        print('═'.repeat(60), 'bright');
        print(hash, 'green');
        print('═'.repeat(60) + '\n', 'bright');

    } catch (error) {
        print('\n❌ Error: ' + error.message, 'red');
    } finally {
        print('\n👋 Goodbye!\n', 'bright');
        rl.close();
    }
}

// Run the script
main().catch(error => {
    console.error('Fatal error:', error);
    process.exit(1);
});

// Export for use as module
export function calculateHash(outcomes, salt, creatorAddress) {
    return ethers.solidityPackedKeccak256(
        ['uint256[]', 'string', 'address'],
        [outcomes, salt, creatorAddress]
    );
}

export { parseOutcome, formatOutcome }