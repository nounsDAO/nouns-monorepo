import { Fragment } from 'react';

import { InformationCircleIcon } from '@heroicons/react/solid';
import { Trans } from '@lingui/react/macro';
import { formatEther, formatUnits } from 'viem';

import ShortAddress from '@/components/ShortAddress';
import { nounsTokenBuyerAddress, nounsPayerAddress } from '@/contracts';
import { defaultChain } from '@/wagmi';
import { ProposalDetail, rawCallText } from '@/wrappers/nounsDao';

import classes from './ProposalContent.module.css';
import RawCallNote from './RawCallNote';

import { linkIfAddress } from '.';

type ProposalTransactionProps = {
  transaction: ProposalDetail;
};

// In a list without texts each address is a link, as a single address is.
const linkAddresses = (content: string) =>
  /^\[[^"]*]$/.test(content)
    ? content
        .split(/(0x[\dA-Fa-f]{40}\b)/)
        .map((part, i) => <Fragment key={i}>{linkIfAddress(part)}</Fragment>)
    : linkIfAddress(content);

export default function ProposalTransaction({ transaction }: Readonly<ProposalTransactionProps>) {
  const chainId = defaultChain.id;
  const args = transaction.args ?? [transaction.callData];

  return (
    <li className="m-0">
      {linkIfAddress(transaction.target)}
      {transaction.functionSig ? `.${transaction.functionSig}` : null}
      {transaction.value != null && transaction.value !== 0n
        ? ` [${formatEther(transaction.value)} ETH]`
        : null}
      {transaction.functionSig ? (
        <>
          (<br />
          {args.map((content, i) => {
            return (
              <Fragment key={i}>
                <span key={i}>
                  &emsp;
                  {linkAddresses(content)}
                  {args.length - 1 === i ? '' : ','}
                </span>
                <br />
              </Fragment>
            );
          })}
          )
        </>
      ) : (
        <> {rawCallText(transaction)}</>
      )}
      {!transaction.functionSig && <RawCallNote transaction={transaction} />}
      {transaction.target.toLowerCase() === nounsTokenBuyerAddress[chainId].toLowerCase() &&
        transaction.functionSig === 'transfer' &&
        transaction.args === undefined && (
          <div className={classes.txnInfoText}>
            <div className={classes.txnInfoIconWrapper}>
              <InformationCircleIcon className={classes.txnInfoIcon} />
            </div>
            <div>
              <Trans>
                This transaction was automatically added to refill the TokenBuyer. Proposers do not
                receive this ETH.
              </Trans>
            </div>
          </div>
        )}
      {transaction.target.toLowerCase() === nounsPayerAddress[chainId].toLowerCase() &&
        transaction.functionSig === 'sendOrRegisterDebt' && (
          <div className={classes.txnInfoText}>
            <div className={classes.txnInfoIconWrapper}>
              <InformationCircleIcon className={classes.txnInfoIcon} />
            </div>
            <div>
              <Trans>
                This transaction sends{' '}
                {Intl.NumberFormat(undefined, { maximumFractionDigits: 6 }).format(
                  formatUnits(BigInt(args[1]), 6) as Intl.StringNumericLiteral,
                )}{' '}
                USDC to <ShortAddress address={args[0] as `0x${string}`} /> via the DAO&apos;s
                PayerContract.
              </Trans>
            </div>
          </div>
        )}
    </li>
  );
}
