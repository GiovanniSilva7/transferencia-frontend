<script>
import transferenciaService from "@/services/transferenciaService.js";
import { useToast } from "vue-toast-notification";
import "vue-toast-notification/dist/theme-sugar.css";

export default {
  data() {
    return {
      form: {
        contaOrigem: "",
        contaDestino: "",
        valor: "",
        dataTransferencia: ""
      },
      loading: false,
    };
  },
  methods: {
    async agendar() {
      const toast = useToast();
      this.loading = true;

      try {
        const res = await transferenciaService.agendarTransferencia(this.form);
        toast.success(`Transferência agendada com sucesso! ID: ${res.id}`, {
          position: "top-right",
          duration: 4000,
        });
        this.form = { contaOrigem: "", contaDestino: "", valor: "", dataTransferencia: "" };
      } catch (err) {
        const msg =
          err.response?.data?.mensagem || "Erro ao agendar transferência.";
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
  <div
    class="max-w-2xl mx-auto mt-10 bg-white shadow-lg rounded-xl p-8 border border-gray-200"
  >
    <h2 class="text-2xl font-semibold text-center text-blue-600 mb-6">
      Agendar Transferência
    </h2>

    <form @submit.prevent="agendar" class="space-y-6">
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label class="block text-gray-700 font-medium mb-1"
            >Conta de Origem</label
          >
          <input
            v-model="form.contaOrigem"
            type="text"
            required
            maxlength="10"
            inputmode="numeric"
            pattern="\d{10}"
            placeholder="Ex: 1234567890"
            class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-500"
          />
        </div>

        <div>
          <label class="block text-gray-700 font-medium mb-1"
            >Conta de Destino</label
          >
          <input
            v-model="form.contaDestino"
            type="text"
            required
            maxlength="10"
            inputmode="numeric"
            pattern="\d{10}"
            placeholder="Ex: 0987654321"
            class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-500"
          />
        </div>
      </div>

      <div class="grid grid-cols-3 sm:grid-cols-4 gap-8">
        <div>
          <label class="block text-gray-700 font-medium mb-1">Valor</label>
          <input
            v-model="form.valor"
            type="number"
            step="0.01"
            min="0.01"
            required
            placeholder="Ex: 250.00"
            class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-500"
          />
        </div>

        <div>
          <label class="block text-gray-700 font-medium mb-1"
            >Data da Transferência</label
          >
          <input
            v-model="form.dataTransferencia"
            type="date"
            required
            class="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-blue-500"
          />
        </div>
      </div>

      <div class="pt-4">
        <button
          type="submit"
          :disabled="loading"
          class="w-full py-3 bg-blue-600 text-white font-semibold rounded-md hover:bg-blue-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span v-if="loading">Agendando...</span>
          <span v-else>Agendar</span>
        </button>
      </div>
    </form>
  </div>
</template>
