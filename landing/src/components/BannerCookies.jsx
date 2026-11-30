import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const CLAVE = 'di-cookies-aceptadas'

// Mientras el aviso está visible, el botón flotante de WhatsApp se acomoda
// dentro de la franja (en el hueco que deja el padding derecho), centrado en
// vertical. Así no tapa el aviso ni ningún botón de la página, sin importar
// el alto de la pantalla. Se publica como variable CSS que lee BotonWhatsApp.
const VARIABLE_ABAJO = '--abajo-whatsapp'
const ALTO_WHATSAPP = 56 // h-14

function publicarAlto(px) {
  const raiz = document.documentElement.style
  if (px > 0) raiz.setProperty(VARIABLE_ABAJO, `${Math.max(0, (px - ALTO_WHATSAPP) / 2)}px`)
  else raiz.removeProperty(VARIABLE_ABAJO)
}

export default function BannerCookies() {
  const [visible, setVisible] = useState(false)
  const aviso = useRef(null)

  useEffect(() => {
    if (localStorage.getItem(CLAVE) !== 'true') setVisible(true)
  }, [])

  useEffect(() => {
    if (!visible || !aviso.current) return
    const observador = new ResizeObserver(([entrada]) =>
      publicarAlto(Math.ceil(entrada.borderBoxSize?.[0]?.blockSize ?? entrada.target.offsetHeight)),
    )
    observador.observe(aviso.current)
    return () => {
      observador.disconnect()
      publicarAlto(0)
    }
  }, [visible])

  function aceptar() {
    localStorage.setItem(CLAVE, 'true')
    publicarAlto(0)
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={aviso}
          // Franja baja y delgada en móvil para no tapar el inicio.
          // pr de 84px: hueco para el botón de WhatsApp (56 + 20 + 8).
          className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-negro/95 py-2.5 pl-4 pr-[84px] backdrop-blur-sm sm:py-5 sm:pl-6"
          initial={{ y: '100%' }}
          animate={{ y: 0 }}
          exit={{ y: '100%' }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          role="region"
          aria-label="Aviso de cookies"
        >
          <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 sm:gap-4">
            <p className="max-w-2xl text-left text-[11px] leading-snug text-white/70 sm:text-sm">
              Usamos cookies propias y de terceros para medir el rendimiento del
              sitio y mostrarte publicidad relevante. Puedes consultar el detalle
              en nuestra{' '}
              <Link
                to="/politica-de-cookies"
                className="font-semibold text-white underline underline-offset-4"
              >
                política de cookies
              </Link>
              .
            </p>
            <button
              type="button"
              onClick={aceptar}
              className="min-h-[40px] shrink-0 rounded-full bg-rojo px-3 text-xs font-bold sm:min-h-[48px] sm:px-8 sm:text-sm text-white transition-colors hover:bg-rojo/90 focus:outline-none focus-visible:ring-4 focus-visible:ring-rojo/40"
            >
              Aceptar
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
