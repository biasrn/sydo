import axiosInstance from "../utils/axiosInstance";

const daftar = async (formData) => {
    return axiosInstance.post('/auth/daftar');
};

const login = async (formData) => {
    return axiosInstance.post('/auth/login', formData);
};

module.exports = {
    daftar,
    login
};