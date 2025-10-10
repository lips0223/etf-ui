import "@rainbow-me/rainbowkit/styles.css";
import {
  getDefaultConfig,
  RainbowKitProvider,
  ConnectButton,
} from "@rainbow-me/rainbowkit";
import { WagmiProvider, http } from "wagmi";
import { bsc,bscTestnet } from "wagmi/chains";
import { QueryClientProvider, QueryClient } from "@tanstack/react-query";
import { InfoPanel } from "./InfoPanel";
import { InvestRedeemTabs } from "./InvestRedeemTabs";
import { RewardPanel } from "./RewardPanel";

const config = getDefaultConfig({
  appName: "BlockETF",
  projectId: "5389107099f8225b488f2fc473658a62",
  chains: [bsc, bscTestnet],
  ssr: false, // 改为 false，避免 SSR 相关问题
  transports: {
    [bsc.id]: http("https://bsc-dataseed.binance.org/"),
    [bscTestnet.id]: http("https://data-seed-prebsc-1-s1.binance.org:8545/"), // 添加测试网络的 RPC
  },
});

const queryClient = new QueryClient();

export const Web3Provider = () => {
  return (
    <WagmiProvider config={config}>
      <QueryClientProvider client={queryClient}>
        <RainbowKitProvider>
          <div className="app-container">
            <header className="navbar">
              <div className="navbar-logo">
                <h1>BlockETF</h1>
              </div>
              <ConnectButton />
            </header>
            <div className="main-content">
              <div className="left-panel">
                <InfoPanel />
              </div>
              <div className="right-panel">
                <RewardPanel />
                <InvestRedeemTabs />
              </div>
            </div>
          </div>
        </RainbowKitProvider>
      </QueryClientProvider>
    </WagmiProvider>
  );
};
