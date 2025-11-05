<template>
  <div class="form-container">
    <h2>Agendar Transferência</h2>
    <form @submit.prevent="agendar">
      <label>Conta de Origem:</label>
      <input v-model="form.contaOrigem" required maxlength="10" />

      <label>Conta de Destino:</label>
      <input v-model="form.contaDestino" required maxlength="10" />

      <label>Valor:</label>
      <input v-model="form.valor" type="number" required />

      <label>Data da Transferência:</label>
      <input v-model="form.dataTransferencia" type="date" required />

      <button type="submit">Agendar</button>
    </form>

    <p v-if="mensagem" class="success">{{ mensagem }}</p>
    <p v-if="erro" class="error">{{ erro }}</p>
  </div>
</template>

<script>
import api from "@/services/api";

export default {
  data() {
    return {
      form: {
        contaOrigem: "",
        contaDestino: "",
        valor: "",
        dataTransferencia: ""
      },
      mensagem: "",
      erro: ""
    };
  },
  methods: {
    async agendar() {
      this.mensagem = "";
      this.erro = "";
      try {
        const res = await api.post("/transfers", this.form);
        this.mensagem = `Transferência agendada com sucesso! ID: ${res.data.id}`;
      } catch (err) {
        this.erro = err.response?.data?.mensagem || "Erro ao agendar transferência.";
      }
    }
  }
};
</script>

<style scoped>
.form-container {
  max-width: 400px;
  margin: 30px auto;
  display: flex;
  flex-direction: column;
}
label {
  margin-top: 10px;
}
input {
  padding: 5px;
}
button {
  margin-top: 15px;
  padding: 8px;
  background: #007bff;
  color: #fff;
  border: none;
  cursor: pointer;
}
.success {
  color: green;
  margin-top: 10px;
}
.error {
  color: red;
  margin-top: 10px;
}
</style>
