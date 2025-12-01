Vue.component('order-form', {
  template: '#tpl-order-form',
  props: ['paketList','pengirimanList'],
  data(){
    return { nim:'', nama:'', paket:'', ekspedisi:'REG' };
  },
  computed:{
    paketDetail(){ return (this.paketList||[]).find(p=>p.kode===this.paket) || null; }
  },
  methods:{
    fmtRp(v){ return Api.fmtRp(v); },
    selectPaket(){},
    createDO(){
      if(!this.nim || !this.nama || !this.paket) return alert('Lengkapi form');
      const year = new Date().getFullYear();
      // naive: sequence from localStorage or just timestamp
      const seq = Date.now()%100000;
      const doNo = `DO${year}-${String(seq).slice(-3)}`;
      const newDO = {
        [doNo]: {
          nim: this.nim,
          nama: this.nama,
          status: 'Dalam Perjalanan',
          ekspedisi: this.ekspedisi,
          tanggalKirim: (new Date()).toISOString().slice(0,10),
          paket: this.paket,
          total: this.paketDetail? this.paketDetail.harga : 0,
          perjalanan: [{ waktu:(new Date()).toLocaleString(), keterangan:'Order dibuat'}]
        }
      };
      // emit to root to push
      this.$emit('created-new-do', newDO);
      alert('DO dibuat: ' + doNo);
      // reset
      this.nim=''; this.nama=''; this.paket=''; this.ekspedisi='REG';
    }
  }
});
