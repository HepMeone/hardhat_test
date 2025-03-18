const { task } = require("hardhat/config")

task("deploy_fund", "deploy and verify contract").setAction(async(taskArgs, hre) => {
    //create factory and get contract
    const fundFactory = await ethers.getContractFactory("Fund")
    //deploy from factory ,注意deploy()里面是合约构造函数的入参
    const fund = await fundFactory.deploy(10)
    //等待入块
    await fund.waitForDeployment()
    console.log("contract has been deployed successfully, contract address is"+fund.target)
    if(hre.network.config.chainId == 11155111 && process.env.ETHERSCAN_API_KEY){
        console.log("Wait for 5 confirmations")
        await fund.deploymentTransaction().wait(5)
        await verifyContract(fund.target, [10])
    }else{
        console.log("verification skipped...")
    }
})

async function verifyContract(contractAddress, args) {
    await hre.run("verify:verify", {
        address: contractAddress,
        constructorArguments: args
      });
}

module.exports = {}