import axiosInstance from "../utils/axiosInstance";

const pengguna = async () => {
    return axiosInstance.get('/pengguna/');
};

const updatePengguna = async () => {
    return axiosInstance.put('/pengguna/')
};

module.exports = {
    pengguna,
    updatePengguna
};