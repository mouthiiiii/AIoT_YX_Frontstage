import { defineStore } from "pinia";

export const useRecommendationStore = defineStore("recommendation", {
    state: () => ({
        list: [],
        status: false,
    }),
    actions: {
        setList(data) {
            this.list = data
            this.status = true
        },
        clearList() {
            this.list = []
            this.status = false
        }
    }
})