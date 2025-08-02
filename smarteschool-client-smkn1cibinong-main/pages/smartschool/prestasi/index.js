import AnimatePage from "../../../components/Shared/AnimatePage/AnimatePage";
import TablePrestasi from "../../../components/Shared/Table/TablePrestasi";
import Layout from "../../../components/Layout/Layout";
import { FaPen, FaPlus, FaTrashAlt } from "react-icons/fa";
import { useEffect, useState } from "react";
import MyJoyride from "../../../components/Shared/MyJoyride/MyJoyride";
import { getPrestasi } from "../../../client/PrestasiClient";
import { useRouter } from "next/router";
import { joyridePrestasi } from "../../../utilities/JoyrideUtils";
import useUser from "../../../hooks/useUser";
import { ssURL } from "../../../client/clientAxios";

const PrestasiPage = ({ initialTingkat, initialTaId }) => {
  const router = useRouter();
  const { user } = useUser();
  const [loading, setLoading] = useState(false);
  const [editData, setEditData] = useState(null);
  const [prestasiData, setPrestasiData] = useState({
    prestasi: [],
    tingkat: [],
    semuaTa: [],
    total: 0,
  });

  const { prestasi: listPrestasi, tingkat: tingkatPrestasi, semuaTa: listTa } = prestasiData;

  // 🔁 Mapping data tingkat untuk statistik
  const listTingkatCount = tingkatPrestasi?.map((item) => ({
    tingkatPrestasi: item.tingkat,
    count: item.meta?.total || 0,
  })) || [];

  // 🔁 Ambil data dari API
  const fetchPrestasi = async () => {
    setLoading(true);
    try {
      const params = {
        ...router.query,
        page: router.query.page || 1,
      };

      const { data } = await getPrestasi(params);

      if (data) {
        setPrestasiData({
          prestasi: data.prestasi?.data || [],
          tingkat: data.tingkat || [],
          semuaTa: data.semuaTa || [],
          total: data.prestasi?.total || 0,
        });
      } else {
        console.error("Data prestasi kosong atau tidak ditemukan");
      }
    } catch (error) {
      console.error("Gagal muat data prestasi:", error);
    } finally {
      setLoading(false);
    }
  };

  // ✅ Load saat query berubah (page, filter)
  useEffect(() => {
    if (user) fetchPrestasi();
  }, [router.query, user]);

  // 🔁 Loading jika user belum ada
  if (!user) {
    return <div className="text-center py-5">Memuat profil...</div>;
  }

  return (
    <Layout>
      <AnimatePage>
        <MyJoyride steps={joyridePrestasi} />

        <div className="row gy-4">
          {/* Header Prestasi */}
          <div className="col-md-12">
            <div className="card card-ss bg-white rounded-ss p-0">
              <div className="card-header card-header-ss p-4 pb-0">
                <div className="d-flex align-items-center flex-md-row flex-column">
                  <div
                    className="rounded-circle shadow-primary-ss me-4"
                    style={{ width: "86px", height: "86px" }}
                  >
                    <img
                      src="/img/icon-prestasi.svg"
                      alt="Prestasi"
                      width="86"
                      height="86"
                    />
                  </div>
                  <h1 className="color-dark fw-black m-0" style={{ fontSize: "48px" }}>
                    Prestasi
                  </h1>
                </div>
              </div>

              <div className="card-body p-4">
                <div className="row">
                  {/* Statistik per Tingkat */}
                  <div className="col-md-9 mb-lg-0 mb-3">
                    <div
                      className="status-info p-3 pb-md-3 pb-0 rounded-ss d-flex flex-wrap justify-content-between h-100"
                      style={{ backgroundColor: "#f8f8fb" }}
                    >
                      {listTingkatCount.length === 0 ? (
                        <p className="text-muted">Belum ada data prestasi</p>
                      ) : (
                        listTingkatCount.map((item, index) => (
                          <div
                            key={`${item.tingkatPrestasi}-${index}`}
                            className="status-info-items me-md-5 mb-lg-0 mb-3 p-3 p-md-0"
                          >
                            <h6 className="fw-bold fs-14-ss color-secondary mb-2">
                              {item.tingkatPrestasi}
                            </h6>
                            <h4 className="fw-extrabold fs-5 color-primary m-0">
                              {item.count} Prestasi
                            </h4>
                          </div>
                        ))
                      )}
                    </div>
                  </div>

                  {/* Tombol Tambah Prestasi (Guru saja) */}
                  <div className="col-md-3 ps-2">
                    {user?.role === "guru" && (
                      <button
                        className="btn btn-primary btn-primary-ss rounded-ss d-flex align-items-center justify-content-lg-start justify-content-md-center justify-content-start py-3 px-4 h-100 w-100"
                        data-bs-toggle="modal"
                        data-bs-target="#ModalTambahPenghargaan"
                        onClick={() => setEditData(null)}
                        data-joyride="btn-tambah-prestasi"
                      >
                        <div className="d-flex align-items-center">
                          <img
                            src="/img/icon-tambah-prestasi.svg"
                            alt="Tambah Prestasi"
                            style={{ width: "50px", height: "50px" }}
                          />
                          <p className="m-0 text-white fw-bold px-lg-4 px-md-0 px-4 py-lg-0 py-md-2 py-0">
                            Tambah Prestasi
                          </p>
                        </div>
                      </button>
                    )}
                  </div>
                </div>

                {/* Daftar Prestasi */}
                <div className="mt-4">
                  <h5 className="fw-bold mb-3">Daftar Prestasi</h5>
                  {listPrestasi.length === 0 ? (
                    <p className="text-muted">Belum ada data prestasi di database.</p>
                  ) : (
                    <div className="row">
                      {listPrestasi.map((prestasi, idx) => (
                        <div className="col-md-6 mb-3" key={prestasi.id || idx}>
                          <div className="card shadow-sm p-3">
                            <h6 className="fw-bold">{prestasi.nama || prestasi.judul || "Tanpa Nama"}</h6>
                            <p className="mb-1">Tingkat: {prestasi.tingkat || "-"}</p>
                            <p className="mb-1">Tahun: {prestasi.tahun || "-"}</p>
                            <p className="mb-1">Deskripsi: {prestasi.deskripsi || "-"}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabel Prestasi */}
        <div className="col-md-12">
          <TablePrestasi
            editData={editData}
            setEditData={setEditData}
            tingkatProps={initialTingkat}
            tingkatPrestasi={tingkatPrestasi}
            loading={loading}
            listPrestasi={listPrestasi} // <-- pastikan ini berisi data dari database
            prestasiData={prestasiData}
            _getPrestasi={fetchPrestasi}
            taProps={initialTaId}
            listTa={listTa}
            user={user}
          />
        </div>
      </AnimatePage>
    </Layout>
  );
}

// ✅ Props dari server
export async function getServerSideProps({ query }) {
  return {
    props: {
      initialTingkat: query.tingkat || null,
      initialTaId: query.m_ta_id || null,
    },
  };
}

export default PrestasiPage;