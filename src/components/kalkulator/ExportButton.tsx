'use client';

import { style } from '@/components/wspolne';

export default function ExportButton() {
  return (
    <button type="button" onClick={() => window.print()} className={style.przyciskObrys}>
      Pobierz raport PDF
    </button>
  );
}
