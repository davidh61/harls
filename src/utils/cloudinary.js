export const CLOUDINARY_CLOUD_NAME = 'dxmcgwo5g';
export const PORTFOLIO_GRID_TAG = 'portfolio-grid';

export const buildCloudinaryUrl = (resource, transforms = 'f_auto,q_auto', cloudName = CLOUDINARY_CLOUD_NAME) => {
    const transformSegment = transforms ? `${transforms}/` : '';
    return `https://res.cloudinary.com/${cloudName}/image/upload/${transformSegment}v${resource.version}/${resource.public_id}.${resource.format}`;
};

export const buildCloudinarySrcSet = (
    resource,
    widths = [600, 1200],
    cloudName = CLOUDINARY_CLOUD_NAME
) =>
    widths
        .map((width) => `${buildCloudinaryUrl(resource, `f_auto,q_auto,w_${width}`, cloudName)} ${width}w`)
        .join(', ');

export const slugify = (value = '') =>
    String(value)
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');

export const getCustomContext = (resource) => resource?.context?.custom || {};

export const parseOrder = (value) => {
    if (value === undefined || value === null || String(value).trim() === '') {
        return null;
    }
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
};

export const sortCloudinaryResources = (resources = []) =>
    resources
        .map((resource, index) => ({
            resource,
            index,
            order: parseOrder(getCustomContext(resource).order),
        }))
        .sort((a, b) => {
            if (a.order !== null && b.order !== null) {
                return a.order !== b.order ? a.order - b.order : a.index - b.index;
            }
            if (a.order !== null) return -1;
            if (b.order !== null) return 1;
            return a.index - b.index;
        })
        .map((entry) => entry.resource);

export const normalizeVimeoUrl = (value) => {
    const trimmed = String(value || '').trim().replace(/\/+$/, '');
    if (!trimmed) return null;
    if (/^\d+$/.test(trimmed)) {
        return `https://vimeo.com/${trimmed}`;
    }
    return trimmed;
};

const deriveTitle = (resource, custom) => {
    if (custom.title?.trim()) return custom.title.trim();
    if (resource.asset_folder) {
        const folderName = resource.asset_folder.split('/').filter(Boolean).pop();
        if (folderName) return folderName;
    }
    return resource.public_id;
};

export const normalizePortfolioItem = (resource, cloudName = CLOUDINARY_CLOUD_NAME) => {
    const custom = getCustomContext(resource);
    const title = deriveTitle(resource, custom);
    const videoSrc = normalizeVimeoUrl(custom.vimeo);
    const type = videoSrc ? 'video' : 'photo';

    let projectTag = null;
    let slug = null;

    if (type === 'photo') {
        projectTag = custom.project_tag?.trim() || `project-${slugify(title)}`;
        slug = projectTag.replace(/^project-/, '') || slugify(title);
    }

    return {
        id: resource.asset_id || resource.public_id,
        publicId: resource.public_id,
        type,
        title,
        description: custom.description?.trim() || '',
        src: buildCloudinaryUrl(resource, 'f_auto,q_auto,w_1200', cloudName),
        srcSet: buildCloudinarySrcSet(resource, [600, 1200], cloudName),
        videoSrc,
        projectTag,
        slug,
        order: parseOrder(custom.order),
    };
};

export const fetchCloudinaryTagList = async (tag, cloudName = CLOUDINARY_CLOUD_NAME) => {
    const response = await fetch(
        `https://res.cloudinary.com/${cloudName}/image/list/${encodeURIComponent(tag)}.json`
    );

    if (!response.ok) {
        const error = new Error(
            response.status === 404
                ? `No Cloudinary assets found for tag '${tag}'.`
                : `Failed to fetch Cloudinary tag '${tag}': ${response.status} ${response.statusText}`
        );
        error.status = response.status;
        throw error;
    }

    const data = await response.json();
    return Array.isArray(data?.resources) ? data.resources : [];
};
