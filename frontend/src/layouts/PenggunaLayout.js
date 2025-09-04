import { Routes, Route } from "react-router-dom";
import Pengerjaan from "../pages/pengguna/Pengerjaan";

export default function PenggunaLayout() {
    return (
        <Routes>
            <Route path="/" element={<Pengerjaan />}/>
        </Routes>
    );
};