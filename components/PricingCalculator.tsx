'use client';

import { useMemo, useState } from 'react';
import { Card } from '@/components/ui/card';

interface PricingCalculatorProps {
  averageBill?: number;
}

export default function PricingCalculator({ averageBill = 180 }: Partial<PricingCalculatorProps>) {
  const [monthlyBill, setMonthlyBill] = useState(averageBill);
  const [battery, setBattery] = useState(false);
  const [evCharger, setEvCharger] = useState(false);

  const result = useMemo(() => {
    const baseSystem = monthlyBill * 70;
    const batteryCost = battery ? 8400 : 0;
    const evCost = evCharger ? 1450 : 0;
    const gross = baseSystem + batteryCost + evCost;
    const taxCredit = gross * 0.3;
    const net = gross - taxCredit;
    const estSavingsYear1 = monthlyBill * 12 * 0.72;
    return { gross, taxCredit, net, estSavingsYear1 };
  }, [monthlyBill, battery, evCharger]);

  return (
    <section className="bg-white py-16 md:py-20">
      <div className="mx-auto grid max-w-5xl gap-6 px-4 md:grid-cols-2 md:px-6">
        <Card className="rounded-xl border p-6">
          <h3 className="font-['Oswald'] text-2xl uppercase text-[#1B263B]">System Inputs</h3>
          <label className="mt-5 block font-['Barlow_Condensed'] text-lg text-[#1B263B]">
            Average Monthly Electric Bill: ${monthlyBill}
          </label>
          <input
            type="range"
            min={80}
            max={500}
            step={10}
            value={monthlyBill}
            onChange={(e) => setMonthlyBill(Number(e.target.value))}
            className="mt-2 w-full accent-[#E76F51]"
          />
          <div className="mt-6 space-y-3 font-['Barlow_Condensed'] text-lg">
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={battery} onChange={(e) => setBattery(e.target.checked)} />
              Add battery storage
            </label>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={evCharger} onChange={(e) => setEvCharger(e.target.checked)} />
              Add EV charger
            </label>
          </div>
        </Card>

        <Card className="rounded-xl border bg-[#1B263B] p-6 text-white">
          <h3 className="font-['Oswald'] text-2xl uppercase">Estimated Investment</h3>
          <div className="mt-5 space-y-3 font-['Barlow_Condensed'] text-xl">
            <p>Gross system cost: ${result.gross.toLocaleString()}</p>
            <p>Estimated 30% tax credit: -${result.taxCredit.toLocaleString()}</p>
            <p className="border-t border-white/20 pt-3 font-['Oswald'] text-3xl text-[#E76F51]">
              Net cost: ${result.net.toLocaleString()}
            </p>
            <p className="text-white/85">Estimated Year 1 savings: ${result.estSavingsYear1.toLocaleString()}</p>
          </div>
        </Card>
      </div>
    </section>
  );
}
