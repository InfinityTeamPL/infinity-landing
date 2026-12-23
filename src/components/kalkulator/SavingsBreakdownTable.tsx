'use client';

import type { ProcessResult } from '@/lib/kalkulator/types';
import { formatZl, formatHours } from '@/lib/kalkulator/engine';
import { style } from '@/components/wspolne';
import k from './kalkulator.module.css';

interface SavingsBreakdownTableProps {
  processes: ProcessResult[];
}

export default function SavingsBreakdownTable({ processes }: SavingsBreakdownTableProps) {
  const sorted = [...processes].sort((a, b) => b.annualSavings - a.annualSavings);

  return (
    <div className={k.panel}>
      <h3 className={style.h3}>Rozbicie oszczędności per proces</h3>

      {/* Desktop */}
      <table className={`${k.tabela} hidden md:table`}>
        <thead>
          <tr>
            <th scope="col">Proces</th>
            <th scope="col">Pracownicy</th>
            <th scope="col">Godz. zaoszcz./mies.</th>
            <th scope="col">% automatyzacji</th>
            <th scope="col">Oszczędności/rok</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((proc) => (
            <tr key={proc.categoryId}>
              <td>{proc.categoryName}</td>
              <td>{proc.employeeCount}</td>
              <td>{formatHours(proc.automatedHours)}h</td>
              <td>{proc.automationPercentage}%</td>
              <td className={k.kwota}>{formatZl(proc.annualSavings)} zł</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <td>Razem</td>
            <td>{sorted.reduce((s, p) => s + p.employeeCount, 0)}</td>
            <td>{formatHours(sorted.reduce((s, p) => s + p.automatedHours, 0))}h</td>
            <td />
            <td className={k.kwota}>{formatZl(sorted.reduce((s, p) => s + p.annualSavings, 0))} zł</td>
          </tr>
        </tfoot>
      </table>

      {/* Mobile */}
      <div className="md:hidden">
        {sorted.map((proc) => (
          <div key={proc.categoryId} className={k.pozycjaMobilna}>
            <div>
              <strong>{proc.categoryName}</strong>
              <span className={`${k.kwota} whitespace-nowrap`}>{formatZl(proc.annualSavings)} zł/rok</span>
            </div>
            <div className={style.mono}>
              <span>{proc.employeeCount} os.</span>
              <span>{formatHours(proc.automatedHours)}h/mies.</span>
              <span>{proc.automationPercentage}% auto</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
