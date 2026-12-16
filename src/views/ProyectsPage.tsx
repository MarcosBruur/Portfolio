import ProjectCard from "../components/ProjectCard";
import { projects } from "../data";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function ProyectsPage() {
  const [imagesLoaded, setImagesLoaded] = useState(false);

  useEffect(() => {
    let active = true;

    Promise.all(
      projects.map((project) => {
        const image = new Image();
        image.src = project.img;
        return image.decode().catch(() => {});
      }),
    ).then(() => {
      if (active) setImagesLoaded(true);
    });

    return () => {
      active = false;
    };
  }, []);

  if (!imagesLoaded) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center text-xl font-bold text-primary" role="status">
        CARGANDO...
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-5">
        <img
          src="devgif.gif"
          alt=""
          className="size-24 sm:size-30 2xl:size-36"
        />
        <div><p className="text-sm text-text-soft">// repositories</p><h1 className="text-4xl font-bold text-text sm:text-5xl">Proyectos</h1></div>
      </div>
      <motion.div
        className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3 lg:gap-7"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={{
          hidden: {},
          visible: {
            transition: {
                staggerChildren: 0.12,
            },
          },
        }}
      >
        {projects.map((project) => (
          <motion.div
            key={project.title}
            variants={{
              hidden: { opacity: 0, y: 16 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{
              duration: 0.5,
              ease: [0.25, 0.1, 0.25, 1],
            }}
          >
            <ProjectCard project={project} />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
