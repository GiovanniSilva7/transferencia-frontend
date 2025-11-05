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
  <div>
    <h2>Extrato de Agendamentos</h2>

    <div v-if="erro" class="error">{{ erro }}</div>
    <div v-else-if="loading">Carregando...</div>

    <table v-else-if="transferencias.length">
      <thead>
        <tr>
          <th>ID</th><th>Origem</th><th>Destino</th><th>Valor</th><th>Taxa</th><th>Status</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="t in transferencias" :key="t.id">
          <td>{{ t.id }}</td>
          <td>{{ t.contaOrigem }}</td>
          <td>{{ t.contaDestino }}</td>
          <td>R$ {{ Number(t.valor).toFixed(2) }}</td>
          <td>R$ {{ Number(t.valorTaxaTotal).toFixed(2) }}</td>
          <td>{{ t.status }}</td>
        </tr>
      </tbody>
    </table>

    <p v-else>Nenhum agendamento encontrado.</p>
  </div>
</template>