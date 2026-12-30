import { InformationCircleIcon } from '@heroicons/react/solid';
import { Trans } from '@lingui/react/macro';

import { knownFunctionBySelector } from '@/utils/knownFunctions';
import { ProposalDetail } from '@/wrappers/nounsDao';

import classes from './ProposalContent.module.css';

const PLAIN_SIGNATURE = /^[\w$]+\([\w$(),[\]]*\)$/;

// The indexer replaces bytes that are not valid text with U+FFFD, and then the selector cannot be computed.
const isSelectorKnown = ({ claimedSignature, callData }: ProposalDetail) =>
  claimedSignature?.includes('\uFFFD') !== true && callData.length >= 10;

/** Says which function a raw call runs, and that the name in the proposal is only a claim. */
export default function RawCallNote({ transaction }: Readonly<{ transaction: ProposalDetail }>) {
  const selector = transaction.callData.slice(0, 10);
  const knownFunction = knownFunctionBySelector(selector);
  const claimed = transaction.claimedSignature ?? '';

  return (
    <div className={classes.txnInfoText}>
      <div className={classes.txnInfoIconWrapper}>
        <InformationCircleIcon className={classes.txnInfoIcon} />
      </div>
      <div className={classes.txnInfoWrappingText}>
        {!isSelectorKnown(transaction) ? (
          <Trans>This site cannot tell which function this action runs.</Trans>
        ) : knownFunction !== undefined ? (
          <Trans>
            This action runs {knownFunction} (selector {selector}).
          </Trans>
        ) : (
          <Trans>This action runs a function this site does not know (selector {selector}).</Trans>
        )}{' '}
        {claimed !== '' &&
          claimed !== knownFunction &&
          (PLAIN_SIGNATURE.test(claimed) ? (
            <Trans>
              The proposal calls it “{claimed}”. That name was chosen by the proposer and is not
              verified.
            </Trans>
          ) : (
            <Trans>The function name in the proposal is not a valid function signature.</Trans>
          ))}
      </div>
    </div>
  );
}
