import { motion } from "framer-motion";
import BackgroundParticles from "../common/BackgroundParticles";
import HeroContent from "./HeroContent";
import HeroIllustration from "./HeroIllustration";

export default function Hero() {
  return (
    <section
      className="
        relative
        isolate
        overflow-hidden
        bg-gradient-to-b
        from-sky-50
        via-white
        to-slate-50
      "
    >
      {/* Background Particles */}
      <BackgroundParticles />

      {/* Background Glow */}
      <div className="pointer-events-none absolute inset-0">
        <div
          className="
            absolute
            -left-40
            top-10
            h-96
            w-96
            rounded-full
            bg-sky-400/20
            blur-[140px]
          "
        />

        <div
          className="
            absolute
            right-0
            top-20
            h-[420px]
            w-[420px]
            rounded-full
            bg-cyan-300/20
            blur-[160px]
          "
        />

        <div
          className="
            absolute
            bottom-0
            left-1/2
            h-[320px]
            w-[320px]
            -translate-x-1/2
            rounded-full
            bg-blue-300/10
            blur-[120px]
          "
        />
      </div>

      {/* Grid Pattern */}
      <div
        className="
          absolute
          inset-0
          opacity-[0.035]
          [background-image:linear-gradient(to_right,#64748b_1px,transparent_1px),linear-gradient(to_bottom,#64748b_1px,transparent_1px)]
          [background-size:48px_48px]
        "
      />

      {/* Hero */}
      <div
        className="
          relative
          z-10
          mx-auto
          flex
          min-h-[92vh]
          max-w-7xl
          flex-col
          items-center
          justify-between
          gap-20
          px-6
          pb-16
          pt-32
          lg:flex-row
          lg:px-8
          xl:px-10
        "
      >
        {/* Left */}
        <motion.div
          initial={{
            opacity: 0,
            x: -40,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.8,
          }}
          className="w-full lg:w-1/2"
        >
          <HeroContent />
        </motion.div>

        {/* Right */}
        <motion.div
          initial={{
            opacity: 0,
            x: 40,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{ once: true }}
          transition={{
            duration: 0.9,
            delay: 0.15,
          }}
          className="
            relative
            flex
            w-full
            justify-center
            lg:w-1/2
          "
        >
          <HeroIllustration />
        </motion.div>
      </div>

      {/* Bottom Fade */}
      <div
        className="
          absolute
          bottom-0
          left-0
          h-24
          w-full
          bg-gradient-to-t
          from-white
          to-transparent
        "
      />
    </section>
  );
}