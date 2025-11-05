<template>
  <div>
    <h2>Extrato de Agendamentos</h2>
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Origem</th>
          <th>Destino</th>
          <th>Valor</th>
          <th>Taxa</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="t in transferencias" :key="t.id">
          <td>{{ t.id }}</td>
          <td>{{ t.contaOrigem }}</td>
          <td>{{ t.contaDestino }}</td>
          <td>R$ {{ t.valor }}</td>
          <td>R$ {{ t.valorTaxaTotal }}</td>
          <td>{{ t.status }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
import api from "@/services/api";

export default {
  data() {
    return { transferencias: [] };
  },
  async mounted() {
    const res = await api.get("/transfers");
    this.transferencias = res.data.content;
  }
};
</script>

<style scoped>
table {
  border-collapse: collapse;
  width: 100%;
}
th, td {
  border: 1px solid #ddd;
  padding: 8px;
}
</style>
