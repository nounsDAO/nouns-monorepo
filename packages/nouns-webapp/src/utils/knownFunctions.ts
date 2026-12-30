import { type AbiFunction, toFunctionSelector, toFunctionSignature } from 'viem';

import {
  nounsAuctionHouseAbi,
  nounsDataAbi,
  nounsDescriptorAbi,
  nounsGovernorAbi,
  nounsLegacyTreasuryAbi,
  nounsPayerAbi,
  nounsStreamFactoryAbi,
  nounsTokenAbi,
  nounsTokenBuyerAbi,
  nounsTreasuryAbi,
  stEthAbi,
  usdcAbi,
  wethAbi,
} from '@/contracts';

const BUNDLED_ABIS = [
  nounsAuctionHouseAbi,
  nounsDataAbi,
  nounsDescriptorAbi,
  nounsGovernorAbi,
  nounsLegacyTreasuryAbi,
  nounsPayerAbi,
  nounsStreamFactoryAbi,
  nounsTokenAbi,
  nounsTokenBuyerAbi,
  nounsTreasuryAbi,
  stEthAbi,
  usdcAbi,
  wethAbi,
];

// Functions that are not in the bundled ABIs. Add a function here to have its calls shown by name.
const OTHER_FUNCTIONS = `
  upgradeTo(address) upgradeToAndCall(address,bytes) changeAdmin(address) upgrade(address,address)
  upgradeAndCall(address,address,bytes) changeProxyAdmin(address,address)
  transferOwnership(address) renounceOwnership() acceptOwnership() setPendingAdmin(address) acceptAdmin()
  grantRole(bytes32,address) revokeRole(bytes32,address) execute()

  _setImplementation(address) _setPendingAdmin(address) _acceptAdmin() _setPendingVetoer(address)
  _acceptVetoer() _burnVetoPower() _setTimelocksAndAdmin(address,address,address) _withdraw()
  _setVotingDelay(uint256) _setVotingPeriod(uint256) _setProposalThresholdBPS(uint256)
  _setObjectionPeriodDurationInBlocks(uint32) _setLastMinuteWindowInBlocks(uint32)
  _setProposalUpdatablePeriodInBlocks(uint32) _setMinQuorumVotesBPS(uint16) _setMaxQuorumVotesBPS(uint16)
  _setQuorumCoefficient(uint32) _setDynamicQuorumParams(uint16,uint16,uint32)
  _setForkDAODeployer(address) _setErc20TokensToIncludeInFork(address[]) _setForkEscrow(address)
  _setForkPeriod(uint256) _setForkThresholdBPS(uint256)
  _setForkParams(address,address,address[],uint256,uint256) _setVoteSnapshotBlockSwitchProposalId()
  _zeroOutVoteSnapshotBlockSwitchProposalId() migrate()

  approve(address,uint256) transfer(address,uint256) transferFrom(address,address,uint256)
  increaseAllowance(address,uint256) decreaseAllowance(address,uint256) setApprovalForAll(address,bool)
  permit(address,address,uint256,uint256,uint8,bytes32,bytes32) delegate(address)
  safeTransferFrom(address,address,uint256) safeTransferFrom(address,address,uint256,bytes)
  safeTransferFrom(address,address,uint256,uint256,bytes) deposit() deposit(uint256)
  deposit(uint256,address) withdraw(uint256) withdraw(uint256,address,address) mint(uint256)
  mint(address,uint256) burn(uint256) burn(address,uint256) wrap(uint256) unwrap(uint256) stake(uint256)
  redeem(uint256,address,address) multicall(bytes[]) execTransaction(address,uint256,bytes,uint8,uint256,uint256,uint256,address,address,bytes)

  setClientApproval(uint32,bool) setAuctionRewardParams((uint16,uint8)) enableAuctionRewards()
  disableAuctionRewards() setProposalRewardParams((uint32,uint8,uint16,uint16,uint16))
  enableProposalRewards() disableProposalRewards() setAdmin(address) setETHToken(address)
  withdrawToken(address,address,uint256) setStreamEscrowParams(address,uint16,uint16)
  cancel() recoverTokens(address) withdrawAfterCancel(uint256) addAllowance(address,uint256)
  transferEntireBalance(address,address) setNounsDAO(address) requestWithdrawals(uint256[],address)
  claimWithdrawal(uint256) claimWithdrawals(uint256[],uint256[]) sellGem(address,uint256)
  daiToUsds(address,uint256) rebaseOptIn()

  capture(uint256) captureRescueToad(uint256) createAsk(address,uint256,uint256,address)
  fillAsk(address,uint256,address,uint256,address) setApprovalForModule(address,bool) mintNFT(uint256)
  createEdition(string,string,uint64,uint16,address,address,(uint104,uint32,uint64,uint64,uint64,uint64,bytes32),string,string,string)
  createDropWithReferral(string,string,address,uint64,uint16,address,(uint104,uint32,uint64,uint64,uint64,uint64,bytes32),string,string,address)
  mintFromFixedPriceSaleWithEarlyAccessAllowlistV2(address,uint256,address,address,bytes32[])
  requestRandomWords() setName(string) setName(address,string,string,bytes32)
  setNameForAddr(address,address,address,string) setNameBatch(address[],string[],string)
  setENSResolver(address) setENSReverseRecord(string) changeName(address,uint256,string,uint8,uint256)
  createdWithNounsConnect() extendDeadline(uint256) withdrawBalance() purchase(uint256)
  clone(address,address,address,(uint256,uint256,uint256,uint256,address))
  setRelayerApproval(address,address,bool)
  longTermSwap(address,address,uint256,uint256,uint256,address) enterBidForPunk(uint256)
  buyPunk(uint256) buyRock(uint256) sendMessage(address,bytes,uint32) depositETHTo(address,uint32,bytes)
  depositTransaction(address,uint256,uint64,bool,bytes) sendMessageToL2(uint256,uint256,uint256[])
  createProxyWithNonce(address,bytes,uint256) setupNewToken(string,uint256) callSale(uint256,address,bytes)
  pay(uint256,uint256,address,address,uint256,bool,string,bytes) launch721(address,string,string,uint256)
  pull(uint256[]) joinOpenBounty(uint256)
`;

let bySelector: Map<string, string> | undefined;

const knownFunctions = () => {
  if (bySelector === undefined) {
    const bundled = BUNDLED_ABIS.flatMap(abi =>
      (abi as readonly { type: string }[])
        .filter(item => item.type === 'function')
        .map(item => toFunctionSignature(item as AbiFunction)),
    );
    bySelector = new Map(
      [...OTHER_FUNCTIONS.trim().split(/\s+/), ...bundled].map(signature => [
        toFunctionSelector(signature),
        signature,
      ]),
    );
  }
  return bySelector;
};

/** The function in the lists above that has this 4-byte selector, in canonical form. */
export const knownFunctionBySelector = (selector: string): string | undefined =>
  knownFunctions().get(selector.toLowerCase());
