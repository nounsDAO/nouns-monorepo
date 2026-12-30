import type { Address } from '@/utils/types';

import React from 'react';

import { useReverseENSLookUp } from '@/utils/ensLookup';
import { containsBlockedText } from '@/utils/moderation/containsBlockedText';

interface EnsOrLongAddressProps {
  address: Address;
}

/**
 * The full address, followed by its ENS name if one exists
 */
const EnsOrLongAddress: React.FC<EnsOrLongAddressProps> = props => {
  const { address } = props;
  const ens = useReverseENSLookUp(address);
  const ensMatchesBlocklistRegex = containsBlockedText(ens || '', 'en');
  return <>{ens && !ensMatchesBlocklistRegex ? `${address} (${ens})` : address}</>;
};

export default EnsOrLongAddress;
