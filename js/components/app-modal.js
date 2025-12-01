Vue.component('app-modal',{
  template: '#tpl-app-modal',
  data(){ return { visible:false } },
  methods: {
    open(){ this.visible = true },
    close(){ this.visible = false }
  }
});
