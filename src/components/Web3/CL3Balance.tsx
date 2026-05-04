import React, { useState, useEffect } from 'react';
import { createPublicClient, http, formatUnits } from 'viem';
import { bsc } from 'viem/chains';
import { Wallet } from 'lucide-react';

const CL3_ADDRESS = '0x10b95De3C7537d615036dFA9c6409f6B029c9011' as const;
const CL3_ABI = [
  {
    name: 'balanceOf',
    type: 'function',
    stateMutability: 'view',
    inputs: [{ name: 'account', type: 'address' }],
    outputs: [{ name: 'balance', type: 'uint256' }],
  },
] as const;

interface Props {
  userAddress?: `0x${string}`;
}

export default function CL3Balance({ userAddress }: Props) {
  const [balance, setBalance] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const fetchBalance = async (address: `0x${string}`) => {
    setLoading(true);
    try {
      const client = createPublicClient({
        chain: bsc,
        transport: http(),
      });

      const data = await client.readContract({
        address: CL3_ADDRESS,
        abi: CL3_ABI,
        functionName: 'balanceOf',
        args: [address],
      });

      setBalance(formatUnits(data, 18));
    } catch (error) {
      console.error('Error fetching CL3 balance:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (userAddress) {
      fetchBalance(userAddress);
    }
  }, [userAddress]);

  if (!userAddress) return null;

  return (
    <div className="flex items-center gap-2 px-4 py-2 bg-slate-900/50 border border-slate-700 rounded-lg text-white">
      <Wallet size={18} className="text-blue-400" />
      <div className="flex flex-col">
        <span className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Balance CL3</span>
        <span className="font-mono text-sm">
          {loading ? '...' : balance ? `${parseFloat(balance).toLocaleString()} CL3` : '0 CL3'}
        </span>
      </div>
    </div>
  );
}
