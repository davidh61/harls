import { useState, useEffect } from 'react';
import {
    CLOUDINARY_CLOUD_NAME,
    PORTFOLIO_GRID_TAG,
    fetchCloudinaryTagList,
    sortCloudinaryResources,
    normalizePortfolioItem,
} from '../utils/cloudinary';

let cachedItems = null;
let inflightRequest = null;

const loadPortfolioItems = (cloudName, tag) => {
    if (cachedItems) {
        return Promise.resolve(cachedItems);
    }
    if (!inflightRequest) {
        inflightRequest = fetchCloudinaryTagList(tag, cloudName)
            .then((resources) => {
                const sorted = sortCloudinaryResources(resources);
                const items = sorted.map((resource) => normalizePortfolioItem(resource, cloudName));
                cachedItems = items;
                return items;
            })
            .finally(() => {
                inflightRequest = null;
            });
    }
    return inflightRequest;
};

export const useCloudinaryPortfolio = (
    cloudName = CLOUDINARY_CLOUD_NAME,
    tag = PORTFOLIO_GRID_TAG
) => {
    const [items, setItems] = useState(() => cachedItems || []);
    const [loading, setLoading] = useState(() => !cachedItems);
    const [error, setError] = useState(null);

    useEffect(() => {
        let cancelled = false;

        loadPortfolioItems(cloudName, tag)
            .then((result) => {
                if (!cancelled) {
                    setItems(result);
                    setError(null);
                    setLoading(false);
                }
            })
            .catch((err) => {
                if (!cancelled) {
                    console.error('Cloudinary Portfolio Error:', err);
                    setError(err);
                    setLoading(false);
                }
            });

        return () => {
            cancelled = true;
        };
    }, [cloudName, tag]);

    return { items, loading, error };
};
