<script>
import transferenciaService from "@/services/transferenciaService.js";

export default {
  data() {
    return { transferencias: [], erro: "", loading: false };
  },
  async mounted() {
    this.loading = true;
    this.erro = "";
    try {
      const page = await transferenciaService.listarTransferencias(); 
      this.transferencias = page.content;
    } catch (e) {
      this.erro = e?.response?.data?.mensagem || "Erro ao carregar extrato.";
      console.error(e);
    } finally {
      this.loading = false;
    }
  }
};
</script>

<template>
  <div class="max-w-5xl mx-auto mt-10 bg-white p-8 rounded-xl shadow-lg border border-gray-200">
    <h2 class="text-2xl font-semibold text-blue-600 mb-6 text-center">
      Extrato de Agendamentos
    </h2>

    <div v-if="erro" class="bg-red-50 border border-red-300 text-red-700 p-3 rounded-md text-center">
      {{ erro }}
    </div>

    <div v-else-if="loading" class="text-gray-600 text-center py-4 animate-pulse">
      Carregando dados...
    </div>

    <div v-else-if="transferencias.length" class="overflow-x-auto rounded-lg border border-gray-200">
      <table class="min-w-full text-sm text-gray-700">
        <thead class="bg-blue-600 text-white uppercase text-xs font-semibold">
          <tr>
            <th class="py-3 px-4 text-left">ID</th>
            <th class="py-3 px-4 text-left">Origem</th>
            <th class="py-3 px-4 text-left">Destino</th>
            <th class="py-3 px-4 text-left">Valor</th>
            <th class="py-3 px-4 text-left">Taxa</th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="t in transferencias"
            :key="t.id"
            class="hover:bg-blue-50 transition-colors border-b"
          >
            <td class="py-3 px-4">{{ t.id }}</td>
            <td class="py-3 px-4">{{ t.contaOrigem }}</td>
            <td class="py-3 px-4">{{ t.contaDestino }}</td>
            <td class="py-3 px-4">R$ {{ Number(t.valor).toFixed(2) }}</td>
            <td class="py-3 px-4">R$ {{ Number(t.valorTaxaTotal).toFixed(2) }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <p v-else class="text-center text-gray-500 italic mt-4">
      Nenhum agendamento encontrado.
    </p>
  </div>
</template>
