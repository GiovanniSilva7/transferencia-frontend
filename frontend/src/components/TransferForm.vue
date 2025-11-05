<script>
import transferenciaService from "@/services/transferenciaService.js";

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
      this.loading = true;
      try {
        const res = await transferenciaService.agendarTransferencia(this.form);
        this.mensagem = `Transferência agendada com sucesso! ID: ${res.id}`;
      } catch (err) {
        this.erro = err.response?.data?.mensagem || "Erro ao agendar transferência.";
      } finally {
        this.loading = false;
      }
    },
  },
};
</script>
<template>
  <div class="form-container">
    <h2>Agendar Transferência</h2>
    <form @submit.prevent="agendar">
      <label>Conta de Origem:</label>
      <input v-model="form.contaOrigem" required maxlength="10"  inputmode="numeric" pattern="\d{10}"/>

      <label>Conta de Destino:</label>
      <input v-model="form.contaDestino" required maxlength="10" inputmode="numeric" pattern="\d{10}"/>

      <label>Valor:</label>
      <input v-model="form.valor" type="number" step="0.01" min="0.01" required />

      <label>Data da Transferência:</label>
      <input v-model="form.dataTransferencia" type="date" required />

      <button type="submit">Agendar</button>
    </form>

    <p v-if="mensagem" class="success">{{ mensagem }}</p>
    <p v-if="erro" class="error">{{ erro }}</p>
  </div>
</template>




