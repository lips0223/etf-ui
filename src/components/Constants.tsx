import { getAddress } from "viem";

const etfAddress = getAddress("0xc33c1635b08cfabf216eb8eabfe40616c14c197d");
const usdtAddress = getAddress("0x55d398326f99059ff775485246999027b3197955");
const bnbAddress = getAddress("0xbb4cdb9cbd36b01bd1cbaebf2de08d9173bc095c");
const etfQuoterAddress = getAddress(
  "0x7ce790c5e508636b11025d683b8716690e284ae7"
);
const eptAddress = getAddress("0x535a5ecfbc832e878ad2d72bc3cce73bc25eabcf");

export { etfAddress, usdtAddress, bnbAddress, etfQuoterAddress, eptAddress };
