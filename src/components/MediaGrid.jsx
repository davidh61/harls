import { motion } from 'framer-motion';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import VideoModal from './VideoModal';
import { useCloudinaryPortfolio } from '../hooks/useCloudinaryPortfolio';

const MediaGrid = () => {
    const [selectedVideo, setSelectedVideo] = useState(null);
    const navigate = useNavigate();
    const { items, loading, error } = useCloudinaryPortfolio();

    const handleItemClick = (item) => {
        if (item.type === 'video') {
            setSelectedVideo(item);
        } else if (item.slug) {
            navigate(`/project/${item.slug}`);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64 font-mono text-neutral-500 motion-safe:animate-pulse">
                LOADING_ASSETS...
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col justify-center items-center h-64 font-mono text-neutral-500 gap-2 text-center px-4">
                <span className="text-[var(--color-accent)]">FAILED_TO_LOAD_MEDIA</span>
                <span className="text-xs text-neutral-600">{error.message}</span>
            </div>
        );
    }

    if (items.length === 0) {
        return (
            <div className="flex justify-center items-center h-64 font-mono text-neutral-500">
                NO_ASSETS_FOUND
            </div>
        );
    }

    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-4">
                {items.map((item, index) => {
                    const displayIndex = String(index + 1).padStart(3, '0');
                    return (
                        <motion.button
                            key={item.id}
                            type="button"
                            aria-label={`${item.type === 'video' ? 'Play video' : 'View project'}: ${item.title}`}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative block w-full text-left overflow-hidden border border-neutral-800 bg-neutral-900 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-accent)]"
                            onClick={() => handleItemClick(item)}
                        >
                            <div className="aspect-video w-full overflow-hidden">
                                <img
                                    src={item.src}
                                    srcSet={item.srcSet}
                                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                                    alt={item.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 group-hover:grayscale-0 grayscale"
                                    loading={index < 6 ? 'eager' : 'lazy'}
                                />
                            </div>

                            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                                <h3 className="text-2xl font-bold tracking-widest text-white uppercase glitch-text">
                                    {/* {item.title} */}
                                </h3>
                            </div>

                            <div className="absolute bottom-2 right-2 text-xs text-[var(--color-accent)] font-mono">
                                {item.type.toUpperCase()} // {displayIndex}
                            </div>
                        </motion.button>
                    );
                })}
            </div>

            <VideoModal
                isOpen={!!selectedVideo}
                onClose={() => setSelectedVideo(null)}
                videoSrc={selectedVideo?.videoSrc}
                title={selectedVideo?.title}
            />
        </>
    );
};

export default MediaGrid;
