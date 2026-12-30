import { defineStore } from 'pinia';

export const useMachineLocationStore = defineStore('location', {
  state: () => ({
    location: '',
  }),
  actions: {
    setLocationData(data) {
      switch (data) {
        case 'A':
          this.location = '3F';
          break;
        case 'B':
          this.location = '1F';
      }
    },
    clearLocationData() {
      this.location = '';
    },
  }
});