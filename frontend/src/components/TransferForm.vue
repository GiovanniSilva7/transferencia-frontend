<script>
import transferenciaService from "@/services/transferenciaService.js";
import {useToast} from 'vue-toast-notification';
import 'vue-toast-notification/dist/theme-sugar.css';


export default {
  data() {
    return {
      form: { contaOrigem: "", contaDestino: "", valor: "", dataTransferencia: "" },
      mensagem: "",
      erro: "",
      loading: false,
    };
  },
  methods: {
    async agendar() {
      this.mensagem = "";
      this.erro = "";
      const toast = useToast();
      this.loading = true;
      try {
        const res = await transferenciaService.agendarTransferencia(this.form);
         toast.success(`Transferência agendada com sucesso! ID: ${res.id}`, {
          position: "top-right",
          duration: 4000,
        });
      } catch (err) {
        this.erro = err.response?.data?.mensagem || "Erro ao agendar transferência.";
        toast.error(msg, {
          position: "top-right",
          duration: 4000,
        });
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>

<template>
  <div class="max-w-md mx-auto mt-10 bg-white shadow-lg rounded-xl p-8 border border-gray-200">
    <h2 class="text-2xl font-semibold text-center text-blue-600 mb-6">
      Agendar Transferência
    </h2>

    <form @submit.prevent="agendar" class="space-y-5">
      <div>
        <label class="block text-gray-700 font-medium mb-1">Conta de Origem</label>
        <input
          v-model="form.contaOrigem"
          type="text"
          required
          maxlength="10"
          inputmode="numeric"
          pattern="\d{10}"
          class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-500"
        />
      </div>

      <div>
        <label class="block text-gray-700 font-medium mb-1">Conta de Destino</label>
        <input
          v-model="form.contaDestino"
          type="text"
          required
          maxlength="10"
          inputmode="numeric"
          pattern="\d{10}"
          class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-500"
        />
      </div>

      <div>
        <label class="block text-gray-700 font-medium mb-1">Valor</label>
        <input
          v-model="form.valor"
          type="number"
          step="0.01"
          min="0.01"
          required
          class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-500"
        />
      </div>

      <div>
        <label class="block text-gray-700 font-medium mb-1">Data da Transferência</label>
        <input
          v-model="form.dataTransferencia"
          type="date"
          required
          class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-500"
        />
      </div>

      <button
        type="submit"
        :disabled="loading"
        class="w-full py-2 px-4 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span v-if="loading"> Agendando...</span>
        <span v-else>Agendar</span>
      </button>
    </form>

    <p
      v-if="mensagem"
      class="mt-4 text-green-600 bg-green-50 border border-green-200 p-3 rounded-md text-sm text-center"
    >
      {{ mensagem }}
    </p>

    <p
      v-if="erro"
      class="mt-4 text-red-600 bg-red-50 border border-red-200 p-3 rounded-md text-sm text-center"
    >
      {{ erro }}
    </p>
  </div>
</template>
