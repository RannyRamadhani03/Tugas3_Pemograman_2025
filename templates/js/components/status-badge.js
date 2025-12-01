Vue.component('status-badge', {
  props: ['qty','safety'],
  computed: {
    info() {
      const q = Number(this.qty || 0);
      const s = Number(this.safety || 0);
      if (q === 0) return { text: 'Kosong', cls: 'badge-danger', title: 'Stok kosong' };
      if (q < s) return { text: 'Menipis', cls: 'badge-warning', title: 'Stok menipis' };
      return { text: 'Aman', cls: 'badge-success', title: 'Stok aman' };
    }
  },
  template: '#tpl-status-badge',
  computed: {} // template uses info
});
