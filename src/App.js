import React, { useState, useEffect, useRef } from 'react';

const currencyGroups = {
  "Global & Base": [{ code: "usd", name: "USD - US Dollar" }],
  "Asia": [
    { code: "pkr", name: "PKR - Pakistani Rupee" },
    { code: "inr", name: "INR - Indian Rupee" },
    { code: "bdt", name: "BDT - Bangladeshi Taka" },
    { code: "lkr", name: "LKR - Sri Lankan Rupee" },
    { code: "npr", name: "NPR - Nepalese Rupee" },
    { code: "cny", name: "CNY - Chinese Yuan" },
    { code: "jpy", name: "JPY - Japanese Yen" },
    { code: "krw", name: "KRW - South Korean Won" },
    { code: "sgd", name: "SGD - Singapore Dollar" },
    { code: "myr", name: "MYR - Malaysian Ringgit" },
    { code: "thb", name: "THB - Thai Baht" },
    { code: "idr", name: "IDR - Indonesian Rupiah" },
    { code: "php", name: "PHP - Philippine Peso" },
    { code: "vnd", name: "VND - Vietnamese Dong" },
    { code: "hkd", name: "HKD - Hong Kong Dollar" },
    { code: "twd", name: "TWD - New Taiwan Dollar" },
    { code: "mmk", name: "MMK - Myanmar Kyat" },
    { code: "khr", name: "KHR - Cambodian Riel" },
    { code: "mnt", name: "MNT - Mongolian Tugrik" },
    { code: "kzt", name: "KZT - Kazakhstani Tenge" },
    { code: "uzs", name: "UZS - Uzbekistani Som" },
    { code: "afn", name: "AFN - Afghan Afghani" }
  ],
  "Middle East": [
    { code: "sar", name: "SAR - Saudi Riyal" },
    { code: "aed", name: "AED - UAE Dirham" },
    { code: "qar", name: "QAR - Qatari Riyal" },
    { code: "kwd", name: "KWD - Kuwaiti Dinar" },
    { code: "bhd", name: "BHD - Bahraini Dinar" },
    { code: "omr", name: "OMR - Omani Rial" },
    { code: "jod", name: "JOD - Jordanian Dinar" },
    { code: "ils", name: "ILS - Israeli Shekel" },
    { code: "try", name: "TRY - Turkish Lira" },
    { code: "iqd", name: "IQD - Iraqi Dinar" },
    { code: "lbp", name: "LBP - Lebanese Pound" },
    { code: "syp", name: "SYP - Syrian Pound" },
    { code: "yer", name: "YER - Yemeni Rial" }
  ],
  "Europe": [
    { code: "eur", name: "EUR - Euro (Eurozone)" },
    { code: "gbp", name: "GBP - British Pound" },
    { code: "chf", name: "CHF - Swiss Franc" },
    { code: "sek", name: "SEK - Swedish Krona" },
    { code: "nok", name: "NOK - Norwegian Krone" },
    { code: "dkk", name: "DKK - Danish Krone" },
    { code: "pln", name: "PLN - Polish Zloty" },
    { code: "rub", name: "RUB - Russian Ruble" },
    { code: "czk", name: "CZK - Czech Koruna" },
    { code: "huf", name: "HUF - Hungarian Forint" },
    { code: "ron", name: "RON - Romanian Leu" },
    { code: "bgn", name: "BGN - Bulgarian Lev" },
    { code: "hrk", name: "HRK - Croatian Kuna" },
    { code: "isk", name: "ISK - Icelandic Krona" },
    { code: "uah", name: "UAH - Ukrainian Hryvnia" },
    { code: "rsd", name: "RSD - Serbian Dinar" }
  ],
  "Africa": [
    { code: "egp", name: "EGP - Egyptian Pound" },
    { code: "zar", name: "ZAR - South African Rand" },
    { code: "ngn", name: "NGN - Nigerian Naira" },
    { code: "kes", name: "KES - Kenyan Shilling" },
    { code: "ghs", name: "GHS - Ghanaian Cedi" },
    { code: "mad", name: "MAD - Moroccan Dirham" },
    { code: "dzd", name: "DZD - Algerian Dinar" },
    { code: "tnd", name: "TND - Tunisian Dinar" },
    { code: "ugx", name: "UGX - Ugandan Shilling" },
    { code: "tzs", name: "TZS - Tanzanian Shilling" },
    { code: "etb", name: "ETB - Ethiopian Birr" },
    { code: "xof", name: "XOF - West African CFA Franc" },
    { code: "xaf", name: "XAF - Central African CFA Franc" }
  ],
  "Americas": [
    { code: "cad", name: "CAD - Canadian Dollar" },
    { code: "mxn", name: "MXN - Mexican Peso" },
    { code: "brl", name: "BRL - Brazilian Real" },
    { code: "ars", name: "ARS - Argentine Peso" },
    { code: "clp", name: "CLP - Chilean Peso" },
    { code: "cop", name: "COP - Colombian Peso" },
    { code: "pen", name: "PEN - Peruvian Sol" },
    { code: "uyu", name: "UYU - Uruguayan Peso" },
    { code: "bob", name: "BOB - Bolivian Boliviano" },
    { code: "pyg", name: "PYG - Paraguayan Guarani" },
    { code: "crc", name: "CRC - Costa Rican Colon" },
    { code: "jmd", name: "JMD - Jamaican Dollar" }
  ],
  "Oceania": [
    { code: "aud", name: "AUD - Australian Dollar" },
    { code: "nzd", name: "NZD - New Zealand Dollar" },
    { code: "fjd", name: "FJD - Fijian Dollar" },
    { code: "pgk", name: "PGK - Papua New Guinean Kina" }
  ]
};

const ALL_CURRENCIES = Object.values(currencyGroups).flat();
const codeToName = (code) => ALL_CURRENCIES.find((c) => c.code === code)?.name || code.toUpperCase();

// Custom searchable "select country/currency" dropdown — replaces the native <select>
function CurrencyPicker({ value, onChange, label }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const wrapRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 0);
    else setQuery('');
  }, [open]);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const q = query.trim().toLowerCase();
  const filteredGroups = Object.entries(currencyGroups)
    .map(([region, currencies]) => [
      region,
      currencies.filter(
        (c) => c.code.includes(q) || c.name.toLowerCase().includes(q)
      )
    ])
    .filter(([, currencies]) => currencies.length > 0);

  const triggerStyle = {
    padding: '8px 10px',
    fontSize: '14px',
    fontWeight: '600',
    borderRadius: '8px',
    border: '1px solid #374151',
    backgroundColor: '#1f2937',
    color: '#ffffff',
    cursor: 'pointer',
    width: '100%',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '8px'
  };

  return (
    <div ref={wrapRef} style={{ position: 'relative', width: '100%' }}>
      <span style={{ fontSize: '13px', color: '#8e9aa8', fontWeight: '500', display: 'block', marginBottom: '6px' }}>
        {label}
      </span>
      <button type="button" style={triggerStyle} onClick={() => setOpen((o) => !o)}>
        <span
          style={{
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
            color: value ? '#ffffff' : '#8e9aa8',
            fontWeight: value ? '600' : '500'
          }}
        >
          {value ? value.toUpperCase() : 'Select currency'}
        </span>
        <span style={{ fontSize: '11px', opacity: 0.8 }}>{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div
          style={{
            position: 'absolute',
            top: 'calc(100% + 6px)',
            right: 0,
            width: '260px',
            maxWidth: '80vw',
            backgroundColor: '#1f2937',
            border: '1px solid #374151',
            borderRadius: '10px',
            boxShadow: '0 12px 28px rgba(0,0,0,0.5)',
            zIndex: 50,
            overflow: 'hidden'
          }}
        >
          <div style={{ padding: '8px' }}>
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search country or currency"
              style={{
                width: '100%',
                boxSizing: 'border-box',
                padding: '8px 10px',
                fontSize: '13px',
                borderRadius: '6px',
                border: '1px solid #374151',
                backgroundColor: '#111827',
                color: '#ffffff',
                outline: 'none'
              }}
            />
          </div>

          <div style={{ maxHeight: '260px', overflowY: 'auto', padding: '0 4px 8px' }}>
            {filteredGroups.length === 0 && (
              <div style={{ padding: '10px', fontSize: '13px', color: '#8e9aa8' }}>No matches</div>
            )}
            {filteredGroups.map(([region, currencies]) => (
              <div key={region}>
                <div
                  style={{
                    fontSize: '11px',
                    fontWeight: 'bold',
                    color: '#9ca3af',
                    padding: '8px 10px 4px'
                  }}
                >
                  {region}
                </div>
                {currencies.map((curr) => (
                  <div
                    key={curr.code}
                    onClick={() => {
                      onChange(curr.code);
                      setOpen(false);
                    }}
                    style={{
                      padding: '8px 10px',
                      fontSize: '14px',
                      borderRadius: '6px',
                      cursor: 'pointer',
                      color: curr.code === value ? '#ffffff' : '#e5e7eb',
                      backgroundColor: curr.code === value ? '#2563eb' : 'transparent'
                    }}
                    onMouseEnter={(e) => {
                      if (curr.code !== value) e.currentTarget.style.backgroundColor = '#374151';
                    }}
                    onMouseLeave={(e) => {
                      if (curr.code !== value) e.currentTarget.style.backgroundColor = 'transparent';
                    }}
                  >
                    {curr.name}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function App() {
  const [amountFrom, setAmountFrom] = useState('');
  const [amountTo, setAmountTo] = useState('');
  const [fromCurrency, setFromCurrency] = useState('');
  const [toCurrency, setToCurrency] = useState('');
  const [apiDataRates, setApiDataRates] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const [rateSource, setRateSource] = useState(null); // 'live' | 'cached' | 'fallback'
  const [lastUpdated, setLastUpdated] = useState(null);

  const FALLBACK_RATES = {
    usd: 1,
    // Asia
    pkr: 277.85, inr: 83.5, bdt: 119.5, lkr: 302, npr: 133.5, cny: 7.24,
    jpy: 151.5, krw: 1365, sgd: 1.35, myr: 4.72, thb: 35.8, idr: 15850,
    php: 58.4, vnd: 25400, hkd: 7.82, twd: 32.3, mmk: 2100, khr: 4100,
    mnt: 3450, kzt: 480, uzs: 12700, afn: 70.5,
    // Middle East
    sar: 3.75, aed: 3.67, qar: 3.64, kwd: 0.307, bhd: 0.376, omr: 0.385,
    jod: 0.709, ils: 3.7, try: 32.9, iqd: 1310, lbp: 89500, syp: 13000, yer: 250,
    // Europe
    eur: 0.92, gbp: 0.79, chf: 0.88, sek: 10.5, nok: 10.6, dkk: 6.86,
    pln: 4.0, rub: 92.5, czk: 23.2, huf: 358, ron: 4.57, bgn: 1.8,
    hrk: 6.93, isk: 138, uah: 40.2, rsd: 107.8,
    // Africa
    zar: 18.6, ngn: 1550, kes: 129, ghs: 15.2, mad: 9.95, dzd: 134.5,
    tnd: 3.11, ugx: 3750, tzs: 2550, etb: 118, xof: 603, xaf: 603,
    // Americas
    cad: 1.36, mxn: 17.0, brl: 5.15, ars: 875, clp: 950, cop: 3900,
    pen: 3.75, uyu: 39.5, bob: 6.91, pyg: 7350, crc: 505, jmd: 156,
    // Oceania
    aud: 1.52, nzd: 1.64, fjd: 2.26, pgk: 3.8
  };

  const CACHE_KEY = 'kallue_fx_rates_cache_v1';
  const CACHE_MAX_AGE_MS = 6 * 60 * 60 * 1000; // 6 hours

  const fetchWithTimeout = (url, ms) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), ms);
    return fetch(url, { signal: controller.signal }).finally(() => clearTimeout(timer));
  };

  const loadRates = async () => {
    setIsLoading(true);

    // 1) Instant paint from cache if it's fresh enough, while we refresh in the background.
    try {
      const cachedRaw = localStorage.getItem(CACHE_KEY);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (cached?.rates && Date.now() - cached.timestamp < CACHE_MAX_AGE_MS) {
          setApiDataRates(cached.rates);
          setRateSource('cached');
          setLastUpdated(new Date(cached.timestamp));
          setIsLoading(false);
        }
      }
    } catch (e) {
      // Corrupt cache, ignore and continue to network fetch
    }

    // 2) Try primary API, then a secondary API, then hardcoded fallback.
    const primaryUrl = 'https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/usd.json';
    const secondaryUrl = 'https://open.er-api.com/v6/latest/USD';

    try {
      const res = await fetchWithTimeout(primaryUrl, 6000);
      const data = await res.json();
      if (data && data.usd) {
        applyRates(data.usd, 'live');
        return;
      }
      throw new Error('Primary API returned no usable data');
    } catch (primaryErr) {
      console.warn('Primary rate API failed, trying secondary:', primaryErr);
      try {
        const res2 = await fetchWithTimeout(secondaryUrl, 6000);
        const data2 = await res2.json();
        if (data2 && data2.rates) {
          const normalized = Object.fromEntries(
            Object.entries(data2.rates).map(([k, v]) => [k.toLowerCase(), v])
          );
          applyRates(normalized, 'live');
          return;
        }
        throw new Error('Secondary API returned no usable data');
      } catch (secondaryErr) {
        console.error('Both rate APIs failed, using offline fallback rates:', secondaryErr);
        setApiDataRates(FALLBACK_RATES);
        setRateSource('fallback');
        setLastUpdated(new Date());
        setIsLoading(false);
      }
    }
  };

  const applyRates = (rates, source) => {
    setApiDataRates(rates);
    setRateSource(source);
    const now = new Date();
    setLastUpdated(now);
    setIsLoading(false);
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ rates, timestamp: now.getTime() }));
    } catch (e) {
      // Storage full or unavailable — non-fatal, app still works
    }
  };

  useEffect(() => {
    loadRates();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const parseSmartAmount = (inputStr) => {
    if (!inputStr) return 0;

    let cleanStr = inputStr.toString().trim().toLowerCase();
    let multiplier = 1;

    if (cleanStr.endsWith('k')) {
      multiplier = 1000;
      cleanStr = cleanStr.slice(0, -1);
    } else if (cleanStr.endsWith('m')) {
      multiplier = 1000000;
      cleanStr = cleanStr.slice(0, -1);
    } else if (cleanStr.endsWith('b')) {
      multiplier = 1000000000;
      cleanStr = cleanStr.slice(0, -1);
    }

    const baseValue = parseFloat(cleanStr);
    return isNaN(baseValue) ? 0 : baseValue * multiplier;
  };

  const handleConvert = () => {
    const normalizedAmount = parseSmartAmount(amountFrom);

    if (!fromCurrency || !toCurrency) {
      setAmountTo("Select currencies");
      return;
    }

    if (isLoading || Object.keys(apiDataRates).length === 0) {
      setAmountTo("Loading rates...");
      return;
    }

    if (normalizedAmount === 0) {
      setAmountTo('0');
      return;
    }

    if (normalizedAmount < 0 || !apiDataRates[fromCurrency] || !apiDataRates[toCurrency]) {
      setAmountTo('0');
      return;
    }

    if (apiDataRates[fromCurrency] === 0) {
      setAmountTo("Infinity (Rate Error)");
      return;
    }

    const amountInBaseUSD = normalizedAmount / apiDataRates[fromCurrency];
    const targetCalculatedOutput = amountInBaseUSD * apiDataRates[toCurrency];

    if (targetCalculatedOutput === Infinity || targetCalculatedOutput === -Infinity || !isFinite(targetCalculatedOutput)) {
      setAmountTo("Value too high (∞)");
      return;
    }

    setAmountTo(
      targetCalculatedOutput.toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
      })
    );
  };

  const sanitizeAmountInput = (raw) => {
    if (!raw) return '';

    let val = raw;
    let suffix = '';

    // Preserve a single trailing k/m/b shortcut (e.g. "2.5m"), strip it before
    // filtering so it isn't caught by the digits-only pass below.
    const lastChar = val.slice(-1).toLowerCase();
    if (['k', 'm', 'b'].includes(lastChar)) {
      suffix = lastChar;
      val = val.slice(0, -1);
    }

    // Strip anything that isn't a digit or a decimal point.
    val = val.replace(/[^0-9.]/g, '');

    // Collapse to at most one decimal point.
    const firstDot = val.indexOf('.');
    if (firstDot !== -1) {
      val = val.slice(0, firstDot + 1) + val.slice(firstDot + 1).replace(/\./g, '');
    }

    return val + suffix;
  };

  const handleInputChange = (e) => {
    const val = sanitizeAmountInput(e.target.value);
    setAmountFrom(val);
    if (val === '' || parseSmartAmount(val) === 0) {
      setAmountTo('0');
    }
  };

  const handleSwap = () => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
    setAmountFrom(amountTo.toString().replace(/,/g, ''));
    setAmountTo(amountFrom);
  };

  const pageWrapperStyle = {
    background: 'radial-gradient(circle at 10% 20%, rgb(4, 21, 71) 0%, rgb(13, 10, 48) 90%)',
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: "'Segoe UI', Roboto, sans-serif",
    padding: '90px 20px 20px',
    boxSizing: 'border-box',
    position: 'relative',
    overflowX: 'hidden',
    width: '100%'
  };

  const brandBarStyle = {
    position: 'absolute',
    top: '20px',
    left: '24px',
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    cursor: 'default'
  };

  const glassCardStyle = {
    background: 'rgba(255, 255, 255, 0.07)',
    backdropFilter: 'blur(16px)',
    border: '1px solid rgba(255, 255, 255, 0.15)',
    borderRadius: '16px',
    padding: '30px',
    width: '100%',
    maxWidth: '560px',
    boxShadow: '0 20px 40px rgba(0, 0, 0, 0.4)',
    position: 'relative'
  };

  const ioSectionStyle = {
    background: '#ffffff',
    borderRadius: '12px',
    padding: '16px 20px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    margin: '12px 0',
    boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.06)'
  };

  const labelGroupStyle = {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    flexGrow: 1,
    width: '55%'
  };

  const labelTitleStyle = {
    fontSize: '13px',
    color: '#8e9aa8',
    fontWeight: '500'
  };

  const textInputStyle = {
    fontSize: '22px',
    fontWeight: '600',
    color: '#1a202c',
    border: 'none',
    outline: 'none',
    width: '100%',
    background: 'transparent'
  };

  const selectGroupStyle = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
    gap: '6px',
    width: '42%'
  };

  const swapBtnStyle = {
    position: 'absolute',
    left: '50%',
    top: '41.5%',
    transform: 'translate(-50%, -50%)',
    backgroundColor: '#2563eb',
    color: '#ffffff',
    border: '3px solid rgb(13, 10, 48)',
    borderRadius: '50%',
    width: '42px',
    height: '42px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '18px',
    fontWeight: 'bold',
    cursor: 'pointer',
    zIndex: 10,
    boxShadow: '0 4px 14px rgba(37, 99, 235, 0.5)',
    transition: 'transform 0.25s ease, box-shadow 0.25s ease'
  };

  const mainConvertBtnStyle = {
    width: '100%',
    backgroundColor: isLoading ? '#64748b' : '#2563eb',
    color: '#ffffff',
    border: 'none',
    borderRadius: '10px',
    padding: '16px',
    fontSize: '16px',
    fontWeight: '600',
    cursor: isLoading ? 'not-allowed' : 'pointer',
    marginTop: '16px',
    boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)',
    transition: 'all 0.2s'
  };

  return (
    <div className="fx-page" style={pageWrapperStyle}>
      <style>{`
        * { box-sizing: border-box; }
        html, body, #root {
          margin: 0;
          overflow-x: hidden;
          min-height: 100%;
          background: rgb(13, 10, 48);
        }
        @keyframes fxFadeIn {
          from { opacity: 0; transform: translateY(6px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fx-swap-btn:hover {
          transform: translate(-50%, -50%) rotate(180deg) scale(1.08) !important;
          box-shadow: 0 6px 20px rgba(37, 99, 235, 0.65) !important;
        }
        .fx-card {
          animation: fxFadeIn 0.5s ease;
        }
        .fx-brand:hover .fx-brand-icon {
          transform: rotate(-12deg);
        }

        @media (max-width: 480px) {
          .fx-page { padding: 64px 12px 24px !important; align-items: flex-start !important; }
          .fx-brand { top: 12px !important; left: 12px !important; gap: 8px !important; }
          .fx-brand-name { font-size: 13px !important; }
          .fx-brand-sub { display: none !important; }
          .fx-tagline { font-size: 11px !important; padding: 5px 12px !important; }
          .fx-card { padding: 18px !important; }
          .fx-io { flex-direction: column !important; align-items: stretch !important; gap: 10px !important; padding: 14px !important; }
          .fx-label-group, .fx-select-group { width: 100% !important; align-items: stretch !important; }
          .fx-select-group { align-items: stretch !important; }
          .fx-amount-input { font-size: 19px !important; }
        }
      `}</style>

      <div className="fx-brand" style={brandBarStyle}>
        <span className="fx-brand-icon" style={{ fontSize: '22px', transition: 'transform 0.3s ease', display: 'inline-block' }}>
          💱
        </span>
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.1 }}>
          <span className="fx-brand-name" style={{ color: '#ffffff', fontWeight: '700', fontSize: '15px', letterSpacing: '0.3px' }}>
            Currency Exchanger
          </span>
          <span className="fx-brand-sub" style={{ color: 'rgba(255,255,255,0.4)', fontSize: '10px', letterSpacing: '0.5px' }}>
            by KALLUE IT
          </span>
        </div>
      </div>

      <div style={{ width: '100%', maxWidth: '560px' }}>
        <div style={{ textAlign: 'center', marginBottom: '22px' }}>
          <div
            className="fx-tagline"
            style={{
              display: 'inline-block',
              color: 'rgba(255,255,255,0.55)',
              fontSize: '13px',
              letterSpacing: '0.6px',
              padding: '6px 16px',
              borderRadius: '999px',
              border: '1px solid rgba(255,255,255,0.12)',
              background: 'rgba(255,255,255,0.04)',
              maxWidth: '100%'
            }}
          >
            Fast &amp; reliable exchange rates, worldwide
          </div>
        </div>
      <div className="fx-card" style={glassCardStyle}>

        <div className="fx-io" style={ioSectionStyle}>
          <div className="fx-label-group" style={labelGroupStyle}>
            <span style={labelTitleStyle}>From</span>
            <input
              type="text"
              inputMode="decimal"
              value={amountFrom}
              className="fx-amount-input"
              style={textInputStyle}
              onChange={handleInputChange}
              placeholder="0"
            />
          </div>
          <div className="fx-select-group" style={selectGroupStyle}>
            <CurrencyPicker label="Currency Type" value={fromCurrency} onChange={setFromCurrency} />
          </div>
        </div>

        <button className="fx-swap-btn" style={swapBtnStyle} onClick={handleSwap} title="Swap currencies">
          ⇅
        </button>

        <div className="fx-io" style={ioSectionStyle}>
          <div className="fx-label-group" style={labelGroupStyle}>
            <span style={labelTitleStyle}>To</span>
            <input
              type="text"
              value={amountTo}
              className="fx-amount-input"
              style={textInputStyle}
              readOnly
              placeholder="0"
            />
          </div>
          <div className="fx-select-group" style={selectGroupStyle}>
            <CurrencyPicker label="Currency Type" value={toCurrency} onChange={setToCurrency} />
          </div>
        </div>

        <button
          style={mainConvertBtnStyle}
          onClick={handleConvert}
          disabled={isLoading}
        >
          {isLoading
            ? "Fetching Rates..."
            : fromCurrency && toCurrency
            ? `Convert ${fromCurrency.toUpperCase()} to ${toCurrency.toUpperCase()}`
            : "Select currencies to convert"}
        </button>

        {!isLoading && fromCurrency && toCurrency && apiDataRates[fromCurrency] && apiDataRates[toCurrency] && (
          <div style={{ textAlign: 'center', marginTop: '10px', fontSize: '13px', color: 'rgba(255,255,255,0.65)' }}>
            1 {codeToName(fromCurrency)} = {(apiDataRates[toCurrency] / apiDataRates[fromCurrency]).toFixed(4)}{' '}
            {toCurrency.toUpperCase()}
          </div>
        )}

        <div
          style={{
            marginTop: '14px',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            gap: '10px',
            fontSize: '11px',
            color: 'rgba(255,255,255,0.4)'
          }}
        >
          <span>
            {rateSource === 'live' && 'Live rates'}
            {rateSource === 'cached' && 'Cached rates'}
            {rateSource === 'fallback' && 'Offline estimate rates'}
            {lastUpdated ? ` · updated ${lastUpdated.toLocaleTimeString()}` : ''}
          </span>
          <button
            type="button"
            onClick={loadRates}
            disabled={isLoading}
            style={{
              background: 'none',
              border: 'none',
              color: '#60a5fa',
              cursor: isLoading ? 'not-allowed' : 'pointer',
              fontSize: '11px',
              textDecoration: 'underline',
              padding: 0
            }}
          >
            Refresh
          </button>
        </div>

      </div>

      <div
        style={{
          textAlign: 'center',
          marginTop: '18px',
          color: 'rgba(255,255,255,0.55)',
          fontSize: '12px',
          letterSpacing: '0.5px'
        }}
      >
        <div style={{ fontWeight: '700', fontSize: '13px', color: 'rgba(255,255,255,0.75)' }}>
          KALLUE IT
        </div>
        <div>Muhammad Haris Naeem Kallue</div>
        <div>0302-6742902</div>
      </div>

      </div>
    </div>
  );
}

export default App;