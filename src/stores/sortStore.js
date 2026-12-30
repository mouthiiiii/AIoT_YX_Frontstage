import { defineStore } from "pinia";

export const useSortStore = defineStore("sort", {
  state: () => ({
    sortProperty: ''
  }),
  actions: {
    setProperty(property) {
        // 設定要排序的依據屬性
        // EX: [{ examplename: 'abc'}, { examplename: 'def' }]
        // 要排序上面的陣列要先把 sortProperty 設定成 examplename
        this.sortProperty = property
    },
    sort(array) {
        return array.slice().sort((a, b) => {
            let charA
            let charB
            if(this.sortProperty) {
                charA = a[this.sortProperty].charAt(0);
                charB = b[this.sortProperty].charAt(0);
            } else {
                charA = a.charAt(0);
                charB = b.charAt(0);
            }
            
            if (charA.match(/[a-z]/) && charB.match(/[a-z]/)) {
                return charA.localeCompare(charB);
            }
            if (charA.match(/[a-z]/)) return -1;
            if (charB.match(/[a-z]/)) return 1;
            
            if (charA.match(/[A-Z]/) && charB.match(/[A-Z]/)) {
                return charA.localeCompare(charB);
            }
            if (charA.match(/[A-Z]/)) return -1;
            if (charB.match(/[A-Z]/)) return 1;
            
            if (charA.match(/[\u4e00-\u9fa5]/) && charB.match(/[\u4e00-\u9fa5]/)) {
                return charA.localeCompare(charB, "zh-Hant");
            }
            if (charA.match(/[\u4e00-\u9fa5]/)) return 1;
            if (charB.match(/[\u4e00-\u9fa5]/)) return -1;
            
            return charA.localeCompare(charB);
        });
    },
},
});

/**
 * 排序法function
 * 順序: 小寫英文 > 大寫英文 > 中文
 * 參數型別: 陣列 Array, 比較的屬性 String
 */