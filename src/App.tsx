/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Copy, Check, QrCode, Trash2, Share2 } from 'lucide-react';

export default function App() {
  const [pixCode, setPixCode] = useState('');
  const [copied, setCopied] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [showButton, setShowButton] = useState(false);

  // Load code from URL on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const codeFromUrl = params.get('c');
    if (codeFromUrl) {
      try {
        const decodedCode = decodeURIComponent(atob(codeFromUrl));
        setPixCode(decodedCode);
        setShowButton(true);
      } catch (e) {
        console.error('Failed to decode PIX code from URL', e);
      }
    }
  }, []);

  const handleCopy = useCallback(async () => {
    if (!pixCode) return;
    try {
      await navigator.clipboard.writeText(pixCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy!', err);
    }
  }, [pixCode]);

  const handleCopyLink = useCallback(async () => {
    if (!pixCode) return;
    try {
      const encodedCode = btoa(encodeURIComponent(pixCode));
      const shareUrl = `${window.location.origin}${window.location.pathname}?c=${encodedCode}`;
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      setTimeout(() => setLinkCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link!', err);
    }
  }, [pixCode]);

  const handleGenerate = () => {
    if (pixCode.trim()) {
      setShowButton(true);
    }
  };

  const handleClear = () => {
    setPixCode('');
    setShowButton(false);
    setCopied(false);
    setLinkCopied(false);
    // Clear URL params without reloading
    window.history.replaceState({}, '', window.location.pathname);
  };

  return (
    <div className="min-h-screen bg-zinc-50 text-zinc-900 font-sans selection:bg-emerald-100 selection:text-emerald-900">
      <div className="max-w-2xl mx-auto px-6 py-12 md:py-24">
        {/* Header */}
        <header className="mb-12 text-center">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center justify-center w-16 h-16 bg-emerald-600 rounded-2xl mb-6 shadow-lg shadow-emerald-200"
          >
            <QrCode className="w-8 h-8 text-white" />
          </motion.div>
          <motion.h1
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-4xl font-bold tracking-tight mb-3"
          >
            PIX Copia e Cola
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-zinc-500 text-lg"
          >
            Cole seu código PIX abaixo para gerar um botão de cópia rápida.
          </motion.p>
        </header>

        <main className="space-y-8">
          {/* Input Section */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-white p-6 rounded-3xl border border-zinc-200 shadow-sm"
          >
            <label htmlFor="pix-input" className="block text-sm font-medium text-zinc-700 mb-2">
              Código PIX
            </label>
            <textarea
              id="pix-input"
              rows={4}
              className="w-full p-4 bg-zinc-50 border border-zinc-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all resize-none font-mono text-sm"
              placeholder="00020126580014br.gov.bcb.pix..."
              value={pixCode}
              onChange={(e) => {
                setPixCode(e.target.value);
                if (showButton) setShowButton(false);
              }}
            />
            
            <div className="flex gap-3 mt-4">
              <button
                onClick={handleGenerate}
                disabled={!pixCode.trim()}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 disabled:bg-zinc-300 text-white font-semibold py-3 px-6 rounded-2xl transition-all shadow-md active:scale-95 flex items-center justify-center gap-2"
              >
                Gerar Botão
              </button>
              {pixCode && (
                <button
                  onClick={handleClear}
                  className="p-3 bg-zinc-100 hover:bg-zinc-200 text-zinc-600 rounded-2xl transition-all active:scale-95"
                  title="Limpar"
                >
                  <Trash2 className="w-6 h-6" />
                </button>
              )}
            </div>
          </motion.div>

          {/* Result Section */}
          <AnimatePresence mode="wait">
            {showButton && (
              <motion.div
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="bg-white p-8 rounded-3xl border-2 border-emerald-100 shadow-xl shadow-emerald-50/50 text-center space-y-6"
              >
                <div className="space-y-2">
                  <h2 className="text-xl font-semibold">Seu botão está pronto!</h2>
                  <p className="text-zinc-500 text-sm">Clique abaixo para testar o código gerado.</p>
                </div>

                <div className="flex flex-col items-center gap-4">
                  <button
                    onClick={handleCopy}
                    className={`group relative w-full max-w-sm flex items-center justify-center gap-3 py-5 px-8 rounded-2xl font-bold text-lg transition-all shadow-lg active:scale-95 ${
                      copied 
                        ? 'bg-emerald-50 text-emerald-700 border-2 border-emerald-200' 
                        : 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-emerald-200'
                    }`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-6 h-6" />
                        Copiado!
                      </>
                    ) : (
                      <>
                        <Copy className="w-6 h-6" />
                        Copiar Código PIX
                      </>
                    )}
                  </button>

                  <button
                    onClick={handleCopyLink}
                    className={`flex items-center justify-center gap-2 py-3 px-6 rounded-xl text-sm font-semibold transition-all active:scale-95 ${
                      linkCopied
                        ? 'text-emerald-600 bg-emerald-50'
                        : 'text-zinc-500 bg-zinc-100 hover:bg-zinc-200'
                    }`}
                  >
                    {linkCopied ? (
                      <>
                        <Check className="w-4 h-4" />
                        Link Copiado!
                      </>
                    ) : (
                      <>
                        <Share2 className="w-4 h-4" />
                        Copiar Link de Compartilhamento
                      </>
                    )}
                  </button>
                  
                  <div className="flex items-center gap-2 text-xs text-zinc-400 uppercase tracking-widest font-semibold pt-4">
                    <div className="h-px w-8 bg-zinc-200" />
                    Preview do Código
                    <div className="h-px w-8 bg-zinc-200" />
                  </div>
                  
                  <div className="w-full bg-zinc-50 p-4 rounded-xl border border-zinc-100 text-left">
                    <p className="text-zinc-400 font-mono text-xs break-all line-clamp-2">
                      {pixCode}
                    </p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        {/* Footer Info */}
        <footer className="mt-16 pt-8 border-t border-zinc-200 text-center">
          <div className="flex justify-center gap-6 text-zinc-400 mb-4">
            <div className="flex items-center gap-1.5 text-sm">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              Seguro
            </div>
            <div className="flex items-center gap-1.5 text-sm">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              Rápido
            </div>
            <div className="flex items-center gap-1.5 text-sm">
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
              Privado
            </div>
          </div>
          <p className="text-zinc-400 text-xs">
            Nenhum dado é armazenado em nossos servidores. Tudo acontece localmente no seu navegador.
          </p>
        </footer>
      </div>
    </div>
  );
}
