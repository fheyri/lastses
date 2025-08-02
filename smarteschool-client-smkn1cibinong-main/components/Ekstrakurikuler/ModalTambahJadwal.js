import React, { useState } from "react";
import { FaPlus } from "react-icons/fa";
import Modal from "react-modal";
import { getProfil } from "client/sharedClient";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

const ModalTambahJadwal = ({ eskulId, onSuccess }) => {
  const { register, handleSubmit, reset } = useForm();
  const [loading, setLoading] = useState(false);

  const handlePostJadwal = async (data) => {
    try {
      setLoading(true);
      const payload = {
        eskul_id: eskulId,
        ...data,
      };
      const { data: response } = await postJadwal(payload); // Ganti dengan API tambah jadwal
      if (response) {
        toast.success(response.message || "Berhasil menambahkan jadwal");
        reset();
        onSuccess();
      }
    } catch (error) {
      toast.error(error.message || "Gagal menambahkan jadwal");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={true}
      onRequestClose={() => {}}
      contentLabel="Tambah Jadwal Ekstrakurikuler"
      className="modal-content"
      overlayClassName="modal-overlay"
    >
      <form onSubmit={handleSubmit(handlePostJadwal)}>
        <div className="modal-header">
          <h5 className="modal-title">Tambah Jadwal Ekstrakurikuler</h5>
          <button type="button" className="btn-close" data-bs-dismiss="modal"></button>
        </div>
        <div className="modal-body">
          <div className="mb-3">
            <label htmlFor="nama">Nama Ekstrakurikuler</label>
            <input
              type="text"
              className="form-control"
              {...register("nama")}
              placeholder="Nama Ekstrakurikuler"
            />
          </div>
          <div className="mb-3">
            <label htmlFor="hari">Hari</label>
            <select className="form-control" {...register("hari")}>
              <option value="">Pilih Hari</option>
              <option value="Senin">Senin</option>
              <option value="Selasa">Selasa</option>
              <option value="Rabu">Rabu</option>
              <option value="Kamis">Kamis</option>
              <option value="Jumat">Jumat</option>
              <option value="Sabtu">Sabtu</option>
              <option value="Minggu">Minggu</option>
            </select>
          </div>
          <div className="mb-3">
            <label htmlFor="jam">Jam</label>
            <input
              type="text"
              className="form-control"
              {...register("jam")}
              placeholder="Jam (contoh: 14:00)"
            />
          </div>
          <div className="mb-3">
            <label htmlFor="lokasi">Lokasi</label>
            <input
              type="text"
              className="form-control"
              {...register("lokasi")}
              placeholder="Lokasi"
            />
          </div>
        </div>
        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" data-bs-dismiss="modal">
            Batal
          </button>
          <button type="submit" className="btn btn-primary">
            Simpan
          </button>
        </div>
      </form>
    </Modal>
  );
};

export default ModalTambahJadwal;