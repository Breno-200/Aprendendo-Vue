<script setup lang="ts">
import { reactive, ref } from 'vue';
import {Usuario} from './Usuario';

const list = reactive<Usuario[]>([])
const nome = ref('');
const cargo = ref('');
const mensagem = ref('');
const tipoMensagem = ref('');

const addUsuario = () =>{
  if(nome.value.trim() && cargo.value.trim()){
    list.push(new Usuario(nome.value,cargo.value))
    nome.value = ''
    cargo.value = ''
    mensagem.value = 'Usuário Criado!';
    tipoMensagem.value = 'sucesso'
    setTimeout(() => {
    mensagem.value = '';
  }, 3000);
  }

}
const removeUsuario= (index:number) => {
  if(index != null){
    list.splice(index, 1)
    mensagem.value = 'Usuário removido!';
    tipoMensagem.value = 'excluido'
    setTimeout(() => {
    mensagem.value = '';
  }, 3000);
  }
}
</script>

<template>
  <div v-if="mensagem" :class="[
      'p-2 rounded mb-2 text-center',
      tipoMensagem === 'sucesso' ? 'bg-green-200 text-green-800' : 'bg-red-200 text-red-800'
    ]">
  {{ mensagem }}
</div>
  <div class="p-6 max-w-sm mx-auto bg-slate-100 rounded-xl shadow-md mt-10">
    <div class="flex flex-col gap-1">
      <input type="text" placeholder="Digite o nome...." v-model="nome"  class="w-full px-4 py-2 text-[20px] font-bold border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors mb-1">
      <input type="text" placeholder="Digite o cargo...." v-model="cargo"  class="w-full px-4 py-2 text-[20px] font-bold border border-gray-300 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors mb-1">
      <button @click="addUsuario" class="w-full px-4 py-2 bg-blue-500 rounded-2xl text-amber-50 font-bold hover:bg-blue-800"> Criar Card</button>
    </div>
    
    <div v-if="list.length != 0">
      <div  v-for="(card, index) in list" :key="index" @dblclick="removeUsuario(index)" class="p-6 flex flex-row justify-between max-w-sm mx-auto bg-slate-100 rounded-xl shadow-md mt-10">
        <h2>{{card.nome}}</h2>
        <h3>cargo: <strong>{{card.cargo}}</strong></h3>
        <i class="pi pi-times text-red-500" @click="removeUsuario(index)"></i>
      </div>
    </div>
    <div v-else class="p-6 flex justify-center max-w-sm mx-auto bg-slate-100 rounded-xl shadow-md mt-10 font-bold">
      <h2>Sua lista esta vazia 😭</h2>
    </div>
  </div>
</template>
