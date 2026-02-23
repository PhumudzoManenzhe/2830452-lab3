
/**
 * Groups music tracks by year and returns sorted titles
 * @param {Array} tracks - Array of track objects
 * @returns {Object} - Object with years as keys and sorted title arrays as values
 */
function getMusicTitlesByYear(tracks) {
    if (!Array.isArray(tracks) || tracks.length === 0) return {};

    const grouped = tracks.reduce((result, track) => {
        if (!track || typeof track.year !== 'number' || typeof track.title !== 'string') {
            return result;
        }

        const { year, title } = track;
        if (!result[year]) result[year] = [];
        result[year].push(title);
        
        return result;
    }, {});

    Object.keys(grouped).forEach(year => {
        grouped[year].sort();
    });

    return grouped;
}

/**
 * Filters tracks by criteria and adds decade information
 * @param {Array} tracks - Array of track objects
 * @param {Object} criteria - Filter criteria (minYear, maxYear, artist)
 * @returns {Array} - Filtered and transformed track objects
 */

function filterAndTransformTracks(tracks, criteria = {}) {
    if (!Array.isArray(tracks) || tracks.length === 0) return [];

    return tracks
        .filter(track => {
            if (!track || typeof track.year !== 'number' || typeof track.artist !== 'string') {
                return false;
            }
            if (criteria.minYear !== undefined && track.year < criteria.minYear) return false;
            if (criteria.maxYear !== undefined && track.year > criteria.maxYear) return false;
            if (criteria.artist && track.artist.toLowerCase() !== criteria.artist.toLowerCase()) return false;

            return true;
        })
        .map(track => {
            const decadeNumber = Math.floor(track.year / 10) * 10;
            return {
                title: track.title,
                artist: track.artist,
                year: track.year,
                decade: decadeNumber + "s"
            };
        });
}

module.exports = {
    getMusicTitlesByYear,
    filterAndTransformTracks
};