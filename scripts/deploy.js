const hre = require("hardhat");

async function main() {
    console.log("Deploying MedicineSupplyChain contract...");

    // Get the contract factory
    const MedicineSupplyChain = await hre.ethers.getContractFactory("MedicineSupplyChain");

    // Deploy the contract
    const contract = await MedicineSupplyChain.deploy();

    await contract.waitForDeployment();

    const address = await contract.getAddress();

    console.log(`MedicineSupplyChain deployed to: ${address}`);

    // Save the contract address
    const fs = require("fs");
    const contractData = {
        address: address,
        network: hre.network.name,
        deployedAt: new Date().toISOString()
    };

    fs.writeFileSync(
        "./public/contract-address.json",
        JSON.stringify(contractData, null, 2)
    );

    console.log("Contract address saved to public/contract-address.json");

    // Assign some demo roles (optional, for testing)
    if (hre.network.name === "hardhat" || hre.network.name === "localhost") {
        console.log("\nAssigning demo roles...");
        const [owner, distributor, pharmacy, hospital] = await hre.ethers.getSigners();

        await contract.assignRole(distributor.address, 2); // DISTRIBUTOR
        await contract.assignRole(pharmacy.address, 3);    // PHARMACY
        await contract.assignRole(hospital.address, 4);    // HOSPITAL

        console.log(`Distributor role assigned to: ${distributor.address}`);
        console.log(`Pharmacy role assigned to: ${pharmacy.address}`);
        console.log(`Hospital role assigned to: ${hospital.address}`);
    }
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });
