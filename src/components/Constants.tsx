import { getAddress } from "viem";

const etfAddress = getAddress("0xcb564cf9adccc626ddcc2ef58ff08dfda8797007");
const usdtAddress = getAddress("0x55d398326f99059ff775485246999027b3197955");
const bnbAddress = getAddress("0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c");
const etfQuoterAddress = getAddress(
  "0x49384a5fbf0dd9760ef11e266f8a6376bbe90a8d"
);
const eptAddress = getAddress("0x370bf642404516e202d270ff4ac7104766496042");

export { etfAddress, usdtAddress, bnbAddress, etfQuoterAddress, eptAddress };
