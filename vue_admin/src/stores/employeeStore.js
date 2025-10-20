import { defineStore } from "pinia";

export const useEmployeeStore = defineStore('employee',{
    state:()=>({
        name: '',
        address: '',
        phone: ''
    }),
    actions:{
        setEmployee(name, address, phone){
            this.name = name;
            this.address = address;
            this.phone= phone;
        }
    }
})