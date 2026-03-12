const { Keypair, Connection } = require("@solana/web3.js");

async function main() {
  const kp = Keypair.fromSecretKey(
    new Uint8Array([
      15, 142, 179, 220, 229, 205, 170, 165, 15, 68, 51, 157, 63, 143, 49, 196,
      46, 20, 98, 203, 153, 154, 59, 213, 145, 197, 124, 51, 17, 20, 29, 177,
      151, 133, 132, 181, 46, 96, 127, 14, 149, 232, 193, 203, 205, 219, 178,
      191, 197, 11, 21, 116, 57, 192, 248, 7, 161, 183, 169, 212, 70, 168, 47,
      125,
    ]),
  );

  const connection = new Connection("https://api.devnet.solana.com");

  const balance = await connection.getBalance(kp.publicKey);

  console.log(balance);
}

async function getTokenBalance() {}

main();
