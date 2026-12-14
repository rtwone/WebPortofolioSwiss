import { resolveLink } from '../lib/shortlink';
import React, { useEffect, useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { usePortfolioData } from '../context/PortfolioDataContext';
import { ExternalLink, AlertTriangle, ArrowLeft } from 'lucide-react';

export default function DynamicShortlinkRedirect() {
  const { slug } = useParams();
  const { siteContent, recordShortlinkClick, loading, settingsError, refreshData, language } = usePortfolioData();
  const { state, url, id } = resolveLink(slug, siteContent?.shortlinks, loading, settingsError);
  const triggered = useRef(null);

  useEffect(() => {
    if (state !== 'ready' || triggered.current === slug) return;
    triggered.current = slug;
    recordShortlinkClick(id);
    window.location.replace(url);
  }, [state, slug, url, id, recordShortlinkClick]);

  if (state === 'error') {
    return (
      <main className="min-h-screen grid place-content-center gap-5 text-center p-6">
        <h1>{language === 'id' ? 'Tautan belum bisa dimuat.' : 'Could not load link.'}</h1>
        <button className="underline" onClick={refreshData}>{language === 'id' ? 'Coba lagi' : 'Retry'}</button>
      </main>
    );
  }

  if (state === 'missing') {
    return (
      <div className="min-h-screen bg-[#181818] text-[#fcfbf9] flex flex-col items-center justify-center p-6 text-center select-none">
        <div className="w-12 h-12 rounded-full bg-red-950/60 border border-red-800 flex items-center justify-center mb-4 text-red-300">
          <AlertTriangle className="w-6 h-6" />
        </div>
        <span className="font-mono font-bold text-xs text-[#8c7355] uppercase tracking-wider block mb-1">
          404 // SHORTLINK NOT FOUND
        </span>
        <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#fcfbf9] tracking-tight">
          Shortlink &quot;/{slug}&quot; Tidak Ditemukan
        </h1>
        <p className="font-sans text-xs sm:text-sm text-[#8c857b] max-w-md mt-2 leading-relaxed">
          Tautan pendek ini mungkin telah dinonaktifkan, dihapus, atau Anda salah mengetikkan alamat URL.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-[#fcfbf9] text-[#181818] hover:bg-[#8c7355] hover:text-[#fcfbf9] font-mono font-bold text-xs uppercase tracking-wider transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Kembali ke Beranda</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#181818] text-[#fcfbf9] flex flex-col items-center justify-center p-6 text-center select-none">
      <div className="w-10 h-10 border-2 border-[#8c7355] border-t-transparent rounded-full animate-spin mb-4" />
      <span className="font-mono font-bold text-xs text-[#8c7355] uppercase tracking-wider block mb-1">
        REDIRECTING // SHORTLINK
      </span>
      <h1 className="font-display font-bold text-xl sm:text-2xl text-[#fcfbf9] tracking-tight">
        Mengarahkan ke tujuan...
      </h1>
      <p className="font-mono text-xs text-[#8c857b] mt-2">
        Harap tunggu sejenak, Anda sedang dialihkan.
      </p>
    </div>
  );
}
