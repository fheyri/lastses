import {
  FaPlus,
  FaTrashAlt,
  FaPen,
} from "react-icons/fa";
import Layout from "../../../components/Layout/Layout";
import AnimatePage from "../../../components/Shared/AnimatePage/AnimatePage";
import useTa from "../../../hooks/useTa";
import Link from "next/link";
import { ssURL } from "../../../client/clientAxios";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import swal from "sweetalert";
import { Pagination } from "antd";
import { useRouter } from "next/router";
import { deleteEskul, getEskul } from "../../../client/EskulClient";
import { useDebounce } from "use-debounce";
import useUser from "../../../hooks/useUser";

// ✅ IMPORT MODAL TAMBAH EKSTRAKURIKULER (yang untuk tambah ekskul, bukan anggota)
import ModalTambahEkstrakurikuler from "../../../components/Ekstrakurikuler/ModalTambahEkstrakurikuler";

const EkstrakurikulerPage = () => {
  const router = useRouter();
  const { ta } = useTa();
  const { user } = useUser();

  const [listEskul, setListEskul] = useState([]);
 const [total, setTotal] = useState(1); // ✅ BENAR 
  const [editData, setEditData] = useState(null); // Untuk edit ekskul
  const [search, setSearch] = useState("");
  const [debounceSearch] = useDebounce(search, 600);

  // ✅ Ambil data ekskul
  const fetchData = async () => {
    try {
      const { data } = await getEskul({
        page: parseInt(router.query.page) || 1,
        search: debounceSearch,
      });
      if (data?.data) {
        setListEskul(data.data.data);
        setTotal(data.data.total);
      }
    } catch (error) {
      toast.error("Gagal muat data ekstrakurikuler");
    }
  };

  // ✅ Hapus ekskul
  const handleDelete = (id) => {
    swal({
      title: "Yakin ingin dihapus?",
      text: "Data yang dihapus tidak bisa dikembalikan",
      icon: "warning",
      buttons: ["Batal", "Hapus"],
      dangerMode: true,
    }).then(async (confirmed) => {
      if (confirmed) {
        const { data, error } = await deleteEskul(id);
        if (data) {
          toast.success(data.message || "Berhasil hapus ekstrakurikuler");
          fetchData();
        } else {
          toast.error(error?.message || "Gagal hapus ekstrakurikuler");
        }
      }
    });
  };

  const handleChangePage = (page) => {
    router.push(`/ekstrakurikuler?page=${page}`);
  };

  useEffect(() => {
    if (ta) {
      fetchData();
    }
  }, [ta, router.query.page, debounceSearch]);

  // 🔁 Loading jika user belum ada
  if (!user) {
    return <div className="text-center py-5">Memuat profil...</div>;
  }

  return (
    <Layout>
      <AnimatePage>
        <div className="row g-4">
          {/* Header */}
          <div className="col-12">
            <div className="card card-ss">
              <div className="card card-ss p-4">
                <div className="row justify-content-between align-items-center">
                  <div className="col-md-3">
                    <h4 className="fw-extrabold m-0 color-dark">Ekstrakurikuler</h4>
                  </div>
                  <div className="col-lg-6 col-md-8 d-flex align-items-md-center justify-content-end flex-md-row flex-column gap-2">
                    {/* Search */}
                    <input
                      type="text"
                      className="form-control form-search rounded-pill fw-semibold border-secondary-ss flex-grow-1"
                      style={{ height: "42px" }}
                      placeholder="Cari Ekstrakurikuler"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                    />
                    {/* ✅ TOMBOL TAMBAH EKSTRAKURIKULER - Hanya untuk Guru */}
                    {user?.role === "guru" && (
                      <button
                        className="btn btn-primary bg-gradient-primary rounded-pill shadow-primary-ss fw-bold d-flex align-items-center"
                        data-bs-toggle="modal"
                        data-bs-target="#modalTambahEkstrakurikuler"
                        onClick={() => setEditData(null)}
                      >
                        <FaPlus className="me-2" />
                        Tambah Ekstrakurikuler
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Daftar Ekskul */}
          {listEskul.length === 0 ? (
            <div className="col-12">
              <div className="card card-ss p-4 text-center">
                <p className="text-muted">Belum ada ekstrakurikuler.</p>
              </div>
            </div>
          ) : (
            listEskul.map((d) => (
              <div className="col-md-6" key={d.id}>
                <div
                  className="card card-ss p-4"
                  style={{
                    minHeight: "130px",
                    backgroundImage: `url("/img/bg-card-ekstrakurikuler.png")`,
                    backgroundRepeat: "no-repeat",
                    backgroundPosition: "right bottom",
                    backgroundColor: "white",
                  }}
                >
                  <div className="d-flex justify-content-between">
                    {/* Nama & Anggota */}
                    <Link href={`/ekstrakurikuler/${d.id}`}>
                      <a className="flex-grow-1">
                        <div>
                          <h4 className="fw-extrabold color-dark mb-2">{d.nama}</h4>
                          <h6 className="fs-14-ss fw-bold mb-0 color-secondary">
                            {d.anggotaEkskul?.length || 0} Anggota
                          </h6>
                        </div>
                      </a>
                    </Link>

                    {/* Dropdown Aksi - Hanya untuk Guru */}
                    {user?.role === "guru" ? (
                      <div className="dropdown dropdown-ss">
                        <div
                          role="button"
                          id={`dropdown-${d.id}`}
                          data-bs-toggle="dropdown"
                          aria-expanded="false"
                        >
                          <img
                            src="/img/icon-dropdown-option.svg"
                            alt="option"
                            className="ms-auto pb-3 ps-3"
                          />
                        </div>
                        <ul
                          className="dropdown-menu dropdown-menu-ss my-1"
                          aria-labelledby={`dropdown-${d.id}`}
                        >
                          <li
                            onClick={() => setEditData(d)}
                            data-bs-toggle="modal"
                            data-bs-target="#modalTambahEkstrakurikuler"
                          >
                            <a className="dropdown-item">
                              <FaPen className="me-2" />
                              Edit
                            </a>
                          </li>
                          <li onClick={() => handleDelete(d.id)}>
                            <a className="dropdown-item text-danger">
                              <FaTrashAlt className="me-2" />
                              Hapus
                            </a>
                          </li>
                        </ul>
                      </div>
                    ) : user?.role === "siswa" ? (
                      // 🔥 TOMBOL "DAFTAR" & "JADWAL" - Hanya untuk Siswa
                      <div className="d-flex gap-2">
                        <Link href={`/ekstrakurikuler/${d.id}/daftar`}>
                          <a className="btn btn-primary bg-gradient-primary rounded-pill shadow-primary-ss d-flex align-items-center">
                            <FaPlus className="me-2" />
                            Daftar
                          </a>
                        </Link>
                        <Link href={`/ekstrakurikuler/${d.id}/jadwal`}>
                          <a className="btn btn-secondary bg-gradient-secondary rounded-pill shadow-secondary-ss">
                            Jadwal
                          </a>
                        </Link>
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            ))
          )}

          {/* Pagination */}
          {total > 10 && (
            <div className="col-12">
              <Pagination
                current={parseInt(router.query.page) || 1}
                total={total}
                pageSize={10}
                onChange={handleChangePage}
                className="float-end"
              />
            </div>
          )}
        </div>

        {/* ✅ Modal Tambah/Edit Ekstrakurikuler */}
        <ModalTambahEkstrakurikuler
          editData={editData}
          setEditData={setEditData}
          onSuccess={fetchData}
        />
      </AnimatePage>
    </Layout>
  );
};

export default EkstrakurikulerPage;