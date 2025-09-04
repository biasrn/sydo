import axiosInstance from "../utils/axiosInstance";

const daftar = async (formData) => {
    return axiosInstance.post('/auth/daftar', formData);
};

const login = async (formData) => {
    return axiosInstance.post('/auth/login', formData);
};

export { daftar, login };