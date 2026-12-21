import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useEffect } from 'react';
import { useCloudinaryGallery } from '../hooks/useCloudinaryGallery';
import { useCloudinaryPortfolio } from '../hooks/useCloudinaryPortfolio';

const formatSlugTitle = (slug = '') =>
    slug
        .split('-')
        .filter(Boolean)
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

const ProjectDetail = () => {
    const { slug } = useParams();
    const { items } = useCloudinaryPortfolio();

    const gridIndex = items.findIndex((item) => item.type === 'photo' && item.slug === slug);
    const project = gridIndex >= 0 ? items[gridIndex] : null;

    const photoProjects = items.filter((item) => item.type === 'photo' && item.slug);
    const photoIndex = photoProjects.findIndex((item) => item.slug === slug);
    const nextProject =
        photoProjects.length > 1 && photoIndex >= 0
            ? photoProjects[(photoIndex + 1) % photoProjects.length]
            : null;

    const galleryTag = project?.projectTag || (slug ? `project-${slug}` : null);
    const { images, loading, error } = useCloudinaryGallery(galleryTag);

    const displayTitle = project?.title || formatSlugTitle(slug) || 'Unknown Project';
    const displayNumber =
        gridIndex >= 0 ? String(gridIndex + 1).padStart(3, '0') : (slug || '000').toUpperCase();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="min-h-screen w-full bg-neutral-950 text-white p-4 md:p-10">
            <nav className="fixed top-0 left-0 w-full p-6 z-50 mix-blend-difference flex justify-between items-center">
                <Link to="/" className="font-mono text-sm hover:text-[var(--color-accent)] transition-colors">
                    ← BACK
                </Link>
                <span className="font-mono text-sm">PROJECT // {displayNumber}</span>
            </nav>

            <header className="mt-20 mb-12">
                <motion.h1
                    key={slug}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-8xl font-black uppercase tracking-tighter mb-4"
                >
                    {displayTitle}
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    className="font-mono text-neutral-400 max-w-xl"
                >
                    {/* {project?.description} */}
                </motion.p>
            </header>

            {loading && (
                <div className="flex justify-center items-center h-64 font-mono text-neutral-500 motion-safe:animate-pulse">
                    LOADING_ASSETS...
                </div>
            )}

            {!loading && error && (
                <div className="flex flex-col justify-center items-center h-64 font-mono text-neutral-500 gap-4 text-center">
                    <span className="text-[var(--color-accent)]">
                        {error.status === 404 ? 'NO_ASSETS_FOUND' : 'FAILED_TO_LOAD_MEDIA'}
                    </span>
                    <Link to="/" className="text-xs text-neutral-400 hover:text-white transition-colors">
                        ← RETURN_HOME
                    </Link>
                </div>
            )}

            {!loading && !error && images.length === 0 && (
                <div className="flex flex-col justify-center items-center h-64 font-mono text-neutral-500 gap-4 text-center">
                    <span>NO_ASSETS_FOUND</span>
                    <Link to="/" className="text-xs text-neutral-400 hover:text-white transition-colors">
                        ← RETURN_HOME
                    </Link>
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {images.map((img, index) => (
                    <motion.div
                        key={img.src}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, margin: '-50px' }}
                        transition={{ duration: 0.4 }}
                        className={`relative overflow-hidden ${index % 4 === 0 || index % 4 === 3 ? 'md:col-span-2' : ''}`}
                    >
                        <img
                            src={img.src}
                            srcSet={img.srcSet}
                            sizes={
                                index % 4 === 0 || index % 4 === 3
                                    ? '(min-width: 768px) 66vw, 100vw'
                                    : '(min-width: 768px) 33vw, 100vw'
                            }
                            alt={`${displayTitle} ${index + 1}`}
                            className="w-full h-auto"
                            loading={index < 4 ? 'eager' : 'lazy'}
                        />
                    </motion.div>
                ))}
            </div>

            <footer className="mt-20 py-10 border-t border-neutral-900 flex justify-between items-center font-mono text-xs text-neutral-600">
                {nextProject ? (
                    <Link
                        to={`/project/${nextProject.slug}`}
                        className="hover:text-[var(--color-accent)] transition-colors"
                    >
                        NEXT PROJECT →
                    </Link>
                ) : (
                    <Link to="/" className="hover:text-[var(--color-accent)] transition-colors">
                        ← ALL WORKS
                    </Link>
                )}
                <button
                    type="button"
                    onClick={scrollToTop}
                    className="hover:text-[var(--color-accent)] transition-colors"
                >
                    SCROLL_TOP
                </button>
            </footer>
        </div>
    );
};

export default ProjectDetail;
