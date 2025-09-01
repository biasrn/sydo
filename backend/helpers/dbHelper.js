const isDbSuccess = (result) => {
    if (!result) return false;

    if ('affectedRows' in result) {
        return result.affectedRows > 0;
    }

    return false;
};

module.exports = {
    isDbSuccess,
};
