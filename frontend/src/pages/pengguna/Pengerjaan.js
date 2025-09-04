import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    tambah,
    byIdPenggunaStatusPengerjaan,
    byIdTugas,
    update,
    hapus
} from '../../services/tugasService';

import styles from './Pengerjaan.module.css';

const Pengerjaan = () => {
    const navigate = useNavigate();

    const [tugasList, setTugasList] = useState([]);
    const [judulBaru, setJudulBaru] = useState('');
    const [tugasTerpilih, setTugasTerpilih] = useState(null);
    const [formData, setFormData] = useState({
        idTugas: '',
        judul: '',
        deskripsi: '',
        tenggatWaktu: '',
        status: 'pengerjaan'
    });

    const fetchTugasPengerjaan = async () => {
        try {
            const response = await byIdPenggunaStatusPengerjaan();
            setTugasList(response.data.tugas);
        } catch (error) {
            console.error('Gagal ambil tugas:', error);
        }
    };

    useEffect(() => {
        fetchTugasPengerjaan();
    }, []);

    const handleTambahTugas = async () => {
        if (!judulBaru.trim()) return;

        try {
            await tambah({ judul: judulBaru });
            setJudulBaru('');
            fetchTugasPengerjaan();
        } catch (error) {
            console.error('Gagal tambah tugas:', error);
        }
    };

    const handlePilihTugas = async (idTugas) => {
        try {
            const response = await byIdTugas(idTugas);
            const tugas = response.data.tugas;

            setTugasTerpilih(tugas.id_tugas);
            setFormData({
                idTugas: tugas.id_tugas,
                judul: tugas.judul,
                deskripsi: tugas.deskripsi || '',
                tenggatWaktu: tugas.tenggat_waktu || '',
                status: tugas.status
            });
        } catch (error) {
            console.error('Gagal ambil detail tugas:', error);
        }
    };

    const handleChangeForm = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleUpdate = async () => {
        try {
            await update(formData);
            fetchTugasPengerjaan();
        } catch (error) {
            console.error('Gagal update tugas:', error);
        }
    };

    const handleHapus = async () => {
        try {
            await hapus(formData.idTugas);
            setTugasTerpilih(null);
            setFormData({
                idTugas: '',
                judul: '',
                deskripsi: '',
                tenggatWaktu: '',
                status: 'pengerjaan'
            });
            fetchTugasPengerjaan();
        } catch (error) {
            console.error('Gagal hapus tugas:', error);
        }
    };

    const handleChecklist = async (judul, idTugas) => {
        try {
            await update({ judul: judul, status: 'selesai', idTugas: idTugas });
            fetchTugasPengerjaan();
        } catch (error) {
            console.error('Gagal update status tugas:', error);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/');
    };

    return (
        <div className={styles.container}>
            {/* Sidebar */}
            <div className={styles.sidebar}>
                <div style={{ marginBottom: '2rem' }}>
                    <button onClick={handleLogout} className={styles.logoutButton}>
                        Logout
                    </button>
                </div>

                <div style={{ marginBottom: '1rem' }}>
                    <input
                        type="text"
                        value={judulBaru}
                        onChange={(e) => setJudulBaru(e.target.value)}
                        placeholder="Tugas baru"
                        className={styles.inputBaru}
                    />
                    <button onClick={handleTambahTugas} className={styles.tambahButton}>
                        Tambah
                    </button>
                </div>
            </div>

            {/* Daftar Tugas */}
            <div className={styles.listTugas}>
                {tugasList.map((tugas) => (
                    <div
                        key={tugas.id_tugas}
                        className={styles.tugasCard}
                        onClick={() => handlePilihTugas(tugas.id_tugas)}
                    >
                        <div className={styles.tugasInfo}>
                            <div className={styles.tugasJudul}>{tugas.judul}</div>
                            {tugas.tenggat_waktu && (
                                <div className={styles.tugasTanggal}>📅 {tugas.tenggat_waktu}</div>
                            )}
                        </div>

                        <input
                            type="checkbox"
                            onClick={(e) => {
                                e.stopPropagation();
                                handleChecklist(tugas.judul, tugas.id_tugas);
                            }}
                        />
                    </div>
                ))}
            </div>

            {/* Form Detail Tugas */}
            <div className={styles.detailContainer}>
                {tugasTerpilih ? (
                    <>
                        <div>
                            <h3>{formData.judul}</h3>

                            <input
                                type="date"
                                name="tenggatWaktu"
                                value={formData.tenggatWaktu}
                                onChange={handleChangeForm}
                                className={styles.inputDate}
                            />

                            <textarea
                                name="deskripsi"
                                placeholder="Deskripsi tugas"
                                value={formData.deskripsi}
                                onChange={handleChangeForm}
                                className={styles.textareaDeskripsi}
                            />
                        </div>

                        <div className={styles.buttonGroup}>
                            <button onClick={handleUpdate} className={styles.updateButton}>
                                Update
                            </button>
                            <button onClick={handleHapus} className={styles.hapusButton}>
                                Hapus
                            </button>
                        </div>
                    </>
                ) : (
                    <p>Pilih tugas untuk melihat detail</p>
                )}
            </div>
        </div>
    );
};

export default Pengerjaan;