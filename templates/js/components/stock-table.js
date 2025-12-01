Vue.component('ba-stock-table', {
  template: '#tpl-stock-table',
  props: ['items','upbjjList','kategoriList'],
  data(){
    return {
      localItems: JSON.parse(JSON.stringify(this.items || [])),
      filterUpbjj: '',
      filterKategori: '',
      filterReorder: '',
      sortBy: '',
      sortDir: 'asc',
      showForm: false,
      editing:false,
      form: { kode:'', judul:'', kategori:'', upbjj:'', lokasiRak:'', harga:0, qty:0, safety:0, catatanHTML:'' },
      tooltip: { visible:false, html:'', left:0, top:0 }
    };
  },
  computed: {
    kategoriOptions(){
      // if upbjj selected could be dependent (example)
      return this.kategoriList || [];
    },
    displayed(){
      let arr = this.localItems.slice();
      if (this.filterUpbjj) arr = arr.filter(i=>i.upbjj===this.filterUpbjj);
      if (this.filterKategori) arr = arr.filter(i=>i.kategori===this.filterKategori);
      if (this.filterReorder==='below') arr = arr.filter(i=>i.qty < i.safety);
      if (this.filterReorder==='zero') arr = arr.filter(i=>i.qty === 0);
      if (this.sortBy){
        arr.sort((a,b)=>{
          let A=a[this.sortBy], B=b[this.sortBy];
          if(this.sortBy==='judul') { A=a.judul.toLowerCase(); B=b.judul.toLowerCase(); }
          if(this.sortBy==='harga' || this.sortBy==='qty'){ A=Number(A); B=Number(B); }
          if (A < B) return this.sortDir==='asc' ? -1:1;
          if (A > B) return this.sortDir==='asc' ? 1:-1;
          return 0;
        });
      }
      return arr;
    }
  },
  watch: {
    items: { handler(v){ this.localItems = JSON.parse(JSON.stringify(v || [])); }, deep:true }
  },
  methods:{
    fmtRp(v){ return Api.fmtRp(v); },
    toggleDir(){ this.sortDir = this.sortDir==='asc'?'desc':'asc'; },
    resetFilters(){ this.filterUpbjj=''; this.filterKategori=''; this.filterReorder=''; this.sortBy=''; },
    rowClass(it){ if(it.qty===0) return 'row-zero'; if(it.qty < it.safety) return 'row-low'; return ''; },
    showNote(evt,html){ this.tooltip.visible=true; this.tooltip.html=html || ''; const rect = evt.target.getBoundingClientRect(); this.tooltip.left = rect.right + 8 + window.scrollX; this.tooltip.top = rect.top + window.scrollY; },
    hideNote(){ this.tooltip.visible=false; },
    showAddForm(){ this.editing=false; this.form = { kode:'', judul:'', kategori:'', upbjj:'', lokasiRak:'', harga:0, qty:0, safety:0, catatanHTML:'' }; this.showForm=true; this.$nextTick(()=>this.$el.querySelector('input').focus()); },
    edit(item){ this.editing=true; this.form = Object.assign({}, item); this.showForm=true; this.$nextTick(()=>this.$el.querySelector('input').focus()); },
    submitForm(){
      if(!this.form.kode || !this.form.judul) return alert('Lengkapi kode dan judul');
      const idx = this.localItems.findIndex(x=>x.kode===this.form.kode);
      if(idx>-1){
        Vue.set(this.localItems, idx, Object.assign({}, this.form));
      } else {
        this.localItems.push(Object.assign({}, this.form));
      }
      this.showForm=false;
      // emit update to root so root can persist / sync if needed
      this.$emit('update-data', this.localItems);
    },
    cancelForm(){ this.showForm=false; },
    confirmDelete(kode){
      if(!confirm('Hapus ' + kode + ' ?')) return;
      const idx = this.localItems.findIndex(x=>x.kode===kode);
      if(idx>-1) this.localItems.splice(idx,1);
      this.$emit('update-data', this.localItems);
    }
  }
});
