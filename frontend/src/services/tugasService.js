import axiosInstance from "../utils/axiosInstance";

const tambah = async (formData) => {
    return axiosInstance.post('/tugas/', formData);
};

const byIdPenggunaStatusPengerjaan = async () => {
    return axiosInstance.get('/tugas/pengerjaan');
};

const byIdPenggunaStatusSelesai = async () => {
    return axiosInstance.get('/tugas/selesai');
};

const byIdTugas = async (idTugas) => {
    return axiosInstance.get(`/tugas/${idTugas}`);
};

const update = async (formData) => {
    return axiosInstance.put('/tugas/', formData);
};

const hapus = async (idTugas) => {
    return axiosInstance.delete(`/tugas/${idTugas}`);
};

export {
    tambah,
    byIdPenggunaStatusPengerjaan,
    byIdPenggunaStatusSelesai,
    byIdTugas,
    update,
    hapus
};