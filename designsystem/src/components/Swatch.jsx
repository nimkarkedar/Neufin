import { bestText, contrast, rating, hexOf } from '../brand/tokens.js';
import { useCopy } from './ui.jsx';

export function Swatch({ name, hex, token, role, print, size = 'md' }) {
  const [copied, copy] = useCopy();
  const fg = bestText(hex);
  const ratio = contrast(hex, fg);
  return (
    <button className={`swatch swatch-${size}`} onClick={() => copy(hex)} title={`Copy ${hex}`}>
      <div className="swatch-chip" style={{ background: hex, color: fg }}>
        <span className="swatch-name">{name}</span>
        <span className="swatch-hex">{copied === hex ? 'Copied' : hex}</span>
      </div>
      <div className="swatch-meta">
        {token && <code>--{token}</code>}
        {role && <p>{role}</p>}
        {print && (
          <span className="swatch-print">
            <span>RGB</span><span>{print.rgb}</span>
            <span>Pantone</span><span>{print.pantone}</span>
            <span>CMYK</span><span>{print.cmyk}</span>
          </span>
        )}
        <span className="swatch-a11y">{fg === hexOf('near-black') ? 'Near Black' : 'Warm White'} text · {ratio.toFixed(1)}:1 · {rating(ratio)}</span>
      </div>
    </button>
  );
}
