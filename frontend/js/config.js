// Set this to the public URL of the deployed Express API before publishing.
window.API_ORIGIN = "https://chennai-civic-issues-reporting-website-final-production.up.railway.app";

window.getAuthHeaders = function (role) {
    const token = localStorage.getItem(`${role}Token`);
    return token ? { Authorization: `Bearer ${token}` } : {};
};

window.getImageUrl = function (imageValue) {
    if (!imageValue) return "";
    if (/^https?:\/\//i.test(imageValue)) return imageValue;
    return `${window.API_ORIGIN}/uploads/${imageValue}`;
};
