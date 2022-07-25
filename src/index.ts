import { compileWatchlist } from './services/logging';

async function main(): Promise<void> {
  console.log('Lighthouse Ledger CLI booting up...');
  const watchlist = await compileWatchlist();
  console.table(watchlist);
}

main().catch((error) => {
  console.error('Unexpected error in Lighthouse Ledger CLI', error);
  process.exitCode = 1;
});
