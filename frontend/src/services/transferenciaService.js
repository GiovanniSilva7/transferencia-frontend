import api from './api';

async function agendarTransferencia(payload) {
    const { data } = await api.post("/transfers", payload);
    return data;

}
async function listarTransferencias({ page = 0, size = 10, sort = "id,desc" } = {}) {
    const { data } = await api.get("/transfers", { params: { page, size, sort } });
    return data;
}
export default {
    agendarTransferencia,
    listarTransferencias,
};