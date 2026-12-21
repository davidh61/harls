import { useState, useEffect } from 'react';
import {
    CLOUDINARY_CLOUD_NAME,
    buildCloudinaryUrl,
    buildCloudinarySrcSet,
    fetchCloudinaryTagList,
    sortCloudinaryResources,
} from '../utils/cloudinary';

export const useCloudinaryGallery = (tag, cloudName = CLOUDINARY_CLOUD_NAME) => {
    const [state, setState] = useState({ tag: null, images: [], error: null });

    useEffect(() => {
        if (!tag) return;

        let cancelled = false;

        fetchCloudinaryTagList(tag, cloudName)
            .then((resources) => {
                if (!cancelled) {
                    const sorted = sortCloudinaryResources(resources);
                    const galleryImages = sorted.map((resource) => ({
                        src: buildCloudinaryUrl(resource, 'f_auto,q_auto,w_1800', cloudName),
                        srcSet: buildCloudinarySrcSet(resource, [600, 1200, 1800], cloudName),
                    }));
                    setState({ tag, images: galleryImages, error: null });
                }
            })
            .catch((err) => {
                if (!cancelled) {
                    console.error('Cloudinary Gallery Error:', err);
                    setState({ tag, images: [], error: err });
                }
            });

        return () => {
            cancelled = true;
        };
    }, [cloudName, tag]);

    const loading = Boolean(tag) && state.tag !== tag;
    const images = state.tag === tag ? state.images : [];
    const error = state.tag === tag ? state.error : null;

    return { images, loading, error };
};
