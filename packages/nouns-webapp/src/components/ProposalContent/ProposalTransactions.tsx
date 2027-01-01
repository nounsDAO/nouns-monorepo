import { ProposalDetail } from '@/wrappers/nounsDao';

import ProposalTransaction from './ProposalTransaction';

type Props = {
  details: ProposalDetail[];
};

export default function ProposalTransactions({ details }: Readonly<Props>) {
  return (
    <ol>
      {details.map((d, i) => (
        <ProposalTransaction key={i} transaction={d} />
      ))}
    </ol>
  );
}
