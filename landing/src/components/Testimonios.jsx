import { motion } from 'framer-motion'
import { fadeUp, stagger, viewportOnce } from '../lib/motion'

// Fotograma del propio video que sirve de portada (segundo 1.6: se ven
// las dos personas y el subtítulo es corto). 760px = 2x del contenedor.
const SEGUNDO_PORTADA = 1.6

const EMBED =
  'https://player.cloudinary.com/embed/?cloud_name=ipmphp3x&public_id=Testimonio-digital-impacto&player[showLogo]=false&player[fluid]=true' +
  `&player[posterOptions][transformation][startOffset]=${SEGUNDO_PORTADA}` +
  '&player[posterOptions][transformation][width]=760'

// Misma portada como fondo del contenedor, para que no se vea negro
// mientras el iframe del reproductor termina de cargar.
const PORTADA = `https://res.cloudinary.com/ipmphp3x/video/upload/so_${SEGUNDO_PORTADA},c_fill,ar_9:16,w_760,q_auto,f_auto/Testimonio-digital-impacto.jpg`

export default function Testimonios() {
  return (
    <section className="bg-white px-6 py-12 sm:py-24">
      <motion.div
        className="mx-auto max-w-5xl text-center"
        variants={stagger}
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
      >
        <motion.h2
          className="text-3xl font-black tracking-tight text-negro sm:text-4xl"
          variants={fadeUp}
        >
          Clientes que transformaron sus marcas
        </motion.h2>

        {/* El video es vertical (576x1024), de ahí el aspect 9/16 */}
        <motion.div
          className="mx-auto mt-10 w-full max-w-[380px]"
          variants={fadeUp}
        >
          <div
            className="relative aspect-[9/16] overflow-hidden rounded-2xl bg-negro bg-cover bg-center shadow-2xl"
            style={{ backgroundImage: `url(${PORTADA})` }}
          >
            <iframe
              src={EMBED}
              title="Testimonio de un cliente de Digital Impacto"
              className="absolute inset-0 h-full w-full border-0"
              allow="autoplay; fullscreen; encrypted-media; picture-in-picture"
              allowFullScreen
              loading="lazy"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
