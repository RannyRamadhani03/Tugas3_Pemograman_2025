// root app - load data then mount Vue root properties
(async function(){
  try {
    const data = await Api.loadAll();
    // create Vue root
    const vm = new Vue({
      el: '#app',
      data: {
        tab: 'dashboard',
        greeting: '',
        data: data,
        dashboard: {
          doQuery: '',
          result: '',
          new: { kodeBarang:'', namaBarang:'', kodeLokasi:'', cover:'' }
        }
      },
      created(){
        const h = new Date().getHours();
        if(h>=5 && h<12) this.greeting = 'Selamat pagi';
        else if(h>=12 && h<18) this.greeting = 'Selamat siang';
        else if(h>=18 && h<20) this.greeting = 'Selamat sore';
        else this.greeting = 'Selamat malam';
      },
      methods: {
        // dashboard quick search (backward compatible)
        dashboardSearch(){
          const q = (this.dashboard.doQuery||'').trim();
          if(!q){ this.dashboard.result = '<p style="color:red">Isi query</p>'; return; }
          // try match DO
          let found = null;
          const t = this.data.tracking || [];
          // normalize
          for(const obj of t){
            const key = Object.keys(obj)[0];
            if(key.includes(q) || (obj[key].nim && obj[key].nim.includes(q))){
              found = Object.assign({ doNo: key }, obj[key]);
              break;
            }
          }
          if(!found){
            // try find by kode bahan ajar
            const stok = (this.data.stok||[]).find(s=>s.kode===q);
            if(stok){
              this.dashboard.result = `<p>Ditemukan bahan ajar: ${stok.judul}</p>`; return;
            }
            this.dashboard.result = `<p style="color:red">Tidak ditemukan: ${q}</p>`; return;
          }
          // render simple HTML
          const gambar = (this.data.stok||[]).find(x=>x.kode===found.paket) ? '': '';
          this.dashboard.result = `<h3>Hasil</h3>
            <table class="result-table">
              <tr><td>Nomor DO</td><td>${found.doNo}</td></tr>
              <tr><td>Nama</td><td>${found.nama}</td></tr>
              <tr><td>Status</td><td>${found.status}</td></tr>
              <tr><td>Ekspedisi</td><td>${found.ekspedisi}</td></tr>
              <tr><td>Tanggal</td><td>${found.tanggalKirim}</td></tr>
            </table>`;
        },
        dashboardClear(){ this.dashboard.doQuery=''; this.dashboard.result=''; },
        dashboardAdd(){
          const nw = this.dashboard.new;
          if(!nw.kodeBarang || !nw.namaBarang || !nw.kodeLokasi) return alert('Lengkapi field');
          // push into data.stok
          this.data.stok.push({
            kode: nw.kodeBarang,
            judul: nw.namaBarang,
            kategori: this.data.kategoriList[0] || '',
            upbjj: this.data.upbjjList[0] || '',
            lokasiRak: nw.kodeLokasi,
            harga: 0, qty: 0, safety: 0, catatanHTML: ''
          });
          // reset
          this.dashboard.new = { kodeBarang:'', namaBarang:'', kodeLokasi:'', cover:'' };
          alert('Bahan ajar ditambahkan (lokal)');
        },
        // handlers from components
        onUpdateStok(newItems){
          // sync root data.stok with updated items
          this.data.stok = newItems;
        },
        onAddDO(newDO){
          // push newDO object into data.tracking array
          if(!Array.isArray(this.data.tracking)) this.data.tracking = [];
          this.data.tracking.push(newDO);
        }
      }
    });

    // expose some methods to window for legacy (if needed)
    window.setGreeting = function(){/* noop handled by Vue */};
    window.tampilkanStok = function(){/* handled by Vue */};
    window.tambahStok = function(){/* handled by Vue */};
  } catch (err){
    console.error('Gagal inisialisasi app', err);
    document.body.innerHTML = '<h2>Gagal load data. Cek console.</h2>';
  }
})();
