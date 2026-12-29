import {useCallback, useEffect, useState} from 'react';

export interface MindicadorItem {
  codigo: string;
  nombre: string;
  unidad_medida: string;
  fecha: string;
  valor: number;
}

export interface FormattedIndicator {
  code: string;
  label: string;
  fullName: string;
  unit: string;
  rawValue: number;
  formattedValue: string;
  formattedDate: string;
  convertible: boolean;
}

type ApiResponse = Record<string, MindicadorItem | string>;

const INDICATOR_ORDER: Array<{
  key: string;
  label: string;
  convertible?: boolean;
}> = [
  {key: 'uf', label: 'UF', convertible: true},
  {key: 'utm', label: 'UTM', convertible: true},
  {key: 'dolar', label: 'Dólar Obs.', convertible: true},
  {key: 'euro', label: 'Euro', convertible: true},
  {key: 'ipc', label: 'IPC'},
  {key: 'tpm', label: 'TPM'},
  {key: 'imacec', label: 'Imacec'},
  {key: 'ivp', label: 'IVP'},
  {key: 'libra_cobre', label: 'Cobre (lb)'},
  {key: 'tasa_desempleo', label: 'Desempleo'},
  {key: 'bitcoin', label: 'Bitcoin'},
];

const numberFormatCLP = new Intl.NumberFormat('es-CL', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const numberFormatCLPWhole = new Intl.NumberFormat('es-CL', {
  maximumFractionDigits: 0,
});

const numberFormatUSD = new Intl.NumberFormat('es-CL', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const numberFormatPct = new Intl.NumberFormat('es-CL', {
  minimumFractionDigits: 1,
  maximumFractionDigits: 2,
});

function formatValue(item: MindicadorItem): string {
  if (item.unidad_medida === 'Pesos') {
    if (item.codigo === 'utm') {
      return `$${numberFormatCLPWhole.format(item.valor)}`;
    }
    return `$${numberFormatCLP.format(item.valor)}`;
  }
  if (item.unidad_medida === 'Porcentaje') {
    return `${numberFormatPct.format(item.valor)}%`;
  }
  if (item.unidad_medida === 'Dólar') {
    if (item.codigo === 'bitcoin') {
      return `US$${numberFormatCLPWhole.format(item.valor)}`;
    }
    return `US$${numberFormatUSD.format(item.valor)}`;
  }
  return numberFormatCLP.format(item.valor);
}

function formatDateEs(isoDate: string): string {
  const date = new Date(isoDate);
  if (Number.isNaN(date.getTime())) {
    return '';
  }
  return new Intl.DateTimeFormat('es-CL', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'America/Santiago',
  }).format(date);
}

export function formatCLP(value: number): string {
  return `$${numberFormatCLPWhole.format(value)}`;
}

export function formatDecimal(value: number, decimals = 2): string {
  return new Intl.NumberFormat('es-CL', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(value);
}

export function useChileIndicators() {
  const [indicators, setIndicators] = useState<FormattedIndicator[]>([]);
  const [updatedAt, setUpdatedAt] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchIndicators = useCallback(async () => {
    setLoading(true);
    setError(null);
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 9000);

    try {
      const response = await fetch('https://mindicador.cl/api', {
        signal: controller.signal,
        headers: {Accept: 'application/json'},
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = (await response.json()) as ApiResponse;

      const parsed: FormattedIndicator[] = [];
      for (const config of INDICATOR_ORDER) {
        const entry = data[config.key];
        if (entry && typeof entry === 'object' && typeof entry.valor === 'number') {
          parsed.push({
            code: entry.codigo,
            label: config.label,
            fullName: entry.nombre,
            unit: entry.unidad_medida,
            rawValue: entry.valor,
            formattedValue: formatValue(entry),
            formattedDate: formatDateEs(entry.fecha),
            convertible: Boolean(config.convertible),
          });
        }
      }

      if (parsed.length === 0) {
        throw new Error('Sin datos disponibles');
      }

      setIndicators(parsed);
      setUpdatedAt(typeof data.fecha === 'string' ? formatDateEs(data.fecha) : '');
    } catch {
      setError('No fue posible actualizar los índices financieros en este momento.');
    } finally {
      window.clearTimeout(timeoutId);
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchIndicators();
  }, [fetchIndicators]);

  return {indicators, updatedAt, loading, error, refresh: fetchIndicators};
}
