import client from "./ApiClient";

// ✅ PERBAIKAN: Ganti "prestasi1" menjadi "prestasi" untuk konsistensi
export const getPrestasi = (params) => {
  return client("prestasi", { 
    params,
    method: "GET" // ✅ Tambahkan method GET secara eksplisit
  });
};

// ✅ PERBAIKAN: Ganti "prestasi1" menjadi "prestasi" untuk konsistensi
export const getDetailPrestasi = (id, params) => {
  return client(`prestasi1/${id}`, { 
    params,
    method: "GET" // ✅ Tambahkan method GET secara eksplisit
  });
};



export const postPrestasi = (body) => {
  return client("prestasi", {
    body,
    method: "POST",
  });
};

export const updatePrestasi = (body, id) => {
  return client(`prestasi1/${id}`, {
    method: "PUT",
    body,
  });
};

export const deletePrestasi = (id) => {
  return client(`prestasi2/${id}`, {
    method: "DELETE",
  });
};