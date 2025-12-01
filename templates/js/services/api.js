const Api = {
  async loadAll() {
    const res = await fetch('data/dataBahanAjar.json');
    if (!res.ok) throw new Error('Gagal load data');
    const json = await res.json();
    return json;
  },
  fmtRp(v) {
    return 'Rp ' + Number(v).toLocaleString('id-ID');
  },
  formatDateISO(d) {
    const dt = new Date(d);
    const months = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
    return `${dt.getDate()} ${months[dt.getMonth()]} ${dt.getFullYear()}`;
  }
};
