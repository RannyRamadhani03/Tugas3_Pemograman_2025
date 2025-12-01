Vue.component('do-tracking', {
  template: '#tpl-do-tracking',
  props: ['tracking','paketList','pengirimanList'],
  data(){
    return {
      q:'',
      results: [],
      form: { doNo:'', nim:'', nama:'', paket:'', ekspedisi:'', tanggalKirim:'', total:0 },
      newKeterangan: {}
    };
  },
  mounted(){
    this.prepareNewDo();
  },
  methods:{
    fmtRp(v){ return Api.fmtRp(v); },
    formatTanggal(d){ return Api.formatDateISO(d); },
    toArrayTrack(){
      // normalize tracking to array of objects { doNo, ... }
      const t = this.tracking || [];
      if (Array.isArray(t)) {
        // t is array of objects with single key each (as in provided JSON)
        const out = [];
        t.forEach(obj=>{
          const key = Object.keys(obj)[0];
          const val = obj[key];
          out.push(Object.assign({doNo:key}, val));
        });
        return out;
      }
      return [];
    },
    search(){
      const q = (this.q||'').trim();
      if(!q){ this.results = []; return; }
      const arr = this.toArrayTrack();
      this.results = arr.filter(r => r.doNo.includes(q) || (r.nim && r.nim.includes(q)));
    },
    clear(){ this.q=''; this.results=[]; },
    prepareNewDo(){
      const year = new Date().getFullYear();
      const arr = this.toArrayTrack();
      const seq = arr.length + 1;
      this.form.doNo = `DO${year}-${String(seq).padStart(3,'0')}`;
      this.form.nim=''; this.form.nama=''; this.form.paket=''; this.form.ekspedisi='REG';
      this.form.tanggalKirim = (new Date()).toISOString().slice(0,10);
      this.form.total = 0;
    },
    choosePaket(){
      const p = (this.paketList||[]).find(x=>x.kode===this.form.paket);
      this.form.total = p ? p.harga : 0;
    },
    submitDo(){
      if(!this.form.nim || !this.form.nama || !this.form.paket) return alert('Lengkapi NIM, Nama, Paket');
      const newDO = {
        [this.form.doNo]: {
          nim: this.form.nim,
          nama: this.form.nama,
          status: 'Dalam Perjalanan',
          ekspedisi: this.form.ekspedisi,
          tanggalKirim: this.form.tanggalKirim,
          paket: this.form.paket,
          total: Number(this.form.total),
          perjalanan: [{ waktu: (new Date()).toLocaleString(), keterangan: 'Order diterima' }]
        }
      };
      // push to original tracking array (assumes prop is reference to root data.tracking)
      if (Array.isArray(this.tracking)) {
        this.tracking.push(newDO);
      }
      this.$emit('added-do', newDO);
      alert('DO tersimpan: ' + this.form.doNo);
      this.prepareNewDo();
      this.search();
    },
    addPerjalanan(doNo){
      const k = (this.newKeterangan[doNo] || '').trim();
      if(!k) return alert('Isi keterangan');
      // find in array
      const arr = this.toArrayTrack();
      const obj = arr.find(x=>x.doNo===doNo);
      if(obj){ obj.perjalanan.push({ waktu:(new Date()).toLocaleString(), keterangan:k }); }
      // write back into this.tracking (simple approach: find original key)
      for(let i=0;i<this.tracking.length;i++){
        const key = Object.keys(this.tracking[i])[0];
        if(key===doNo){
          this.tracking[i][key].perjalanan.push({ waktu:(new Date()).toLocaleString(), keterangan:k });
          break;
        }
      }
      this.search();
      this.newKeterangan[doNo] = '';
    }
  }
});
