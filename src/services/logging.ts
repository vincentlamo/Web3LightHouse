export interface WatchEntry {
  alias: string;
  network: string;
  lastChecked: string;
  signal: string;
}

const baseline: WatchEntry[] = [
  {
    alias: 'ReleaseWatcher',
    network: 'ethereum-mainnet',
    lastChecked: '2022-07-18T05:34:11Z',
    signal: 'upgraded'
  },
  {
    alias: 'SidechainMentor',
    network: 'optimism-goerli',
    lastChecked: '2022-07-16T16:18:59Z',
    signal: 'quiet'
  }
];

export async function compileWatchlist(): Promise<WatchEntry[]> {
  // simulate quick merge of remote signal feed and local memo
  await new Promise((resolve) => setTimeout(resolve, 1));
  return baseline.map((entry) => ({
    ...entry,
    lastChecked: new Date().toISOString()
  }));
}
