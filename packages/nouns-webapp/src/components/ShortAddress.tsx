import React from 'react';

import { blo } from 'blo';
import { useEnsAvatar, useEnsName } from 'wagmi';

import { formatShortAddress } from '@/utils/addressAndENSDisplayUtils';
import { isDisplayableName } from '@/utils/lookupNNSOrENS';
import { containsBlockedText } from '@/utils/moderation/containsBlockedText';
import { resolveNounContractAddress } from '@/utils/resolveNounsContractAddress';
import { Address } from '@/utils/types';

interface ShortAddressProps {
  address: Address;
  avatar?: boolean;
  size?: number;
}

const ShortAddress: React.FC<ShortAddressProps> = ({ address, avatar = false, size = 24 }) => {
  const { data: reverseName } = useEnsName({ address });
  const ensName = isDisplayableName(reverseName) ? reverseName : undefined;
  const resolvedName = ensName ?? resolveNounContractAddress(address);
  const isBlocklisted = resolvedName ? containsBlockedText(resolvedName, 'en') : false;
  const shortAddress = formatShortAddress(address);
  const { data: ensAvatar } = useEnsAvatar({ name: resolvedName });

  const displayName = resolvedName && !isBlocklisted ? resolvedName : shortAddress;

  if (!avatar) {
    return <>{displayName}</>;
  }

  return (
    <div className="flex flex-row flex-nowrap items-center gap-1.5">
      <img
        key={`${address}-img`}
        className="shrink-0 rounded-full"
        alt={address}
        src={ensAvatar ?? blo(address)}
        style={{ width: size, height: size, backgroundImage: `url(${blo(address)})` }}
      />
      <span className="font-[PT_Root_UI] font-bold tracking-[0.2px]">{displayName}</span>
    </div>
  );
};

export default ShortAddress;
