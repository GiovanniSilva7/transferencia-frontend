<template>
  <div class="overflow-x-auto rounded-lg shadow bg-white">
    <table class="min-w-full text-sm text-left border-collapse">
      <thead class="bg-blue-600 text-white">
        <tr>
          <th
            v-for="(coluna, index) in colunas"
            :key="index"
            class="px-4 py-3 font-semibold uppercase tracking-wide text-sm"
          >
            {{ coluna.label }}
          </th>
        </tr>
      </thead>

      <tbody>
        <tr
          v-for="(item, rowIndex) in dados"
          :key="rowIndex"
          class="border-b hover:bg-blue-50 transition"
        >
          <td
            v-for="(coluna, colIndex) in colunas"
            :key="colIndex"
            class="px-4 py-2 text-gray-700"
          >
            {{ formata(item[coluna.key], coluna.tipo) }}
          </td>
        </tr>

        <tr v-if="!dados.length">
          <td :colspan="colunas.length" class="text-center py-4 text-gray-500">
            Nenhum registro encontrado.
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  name: "Tabela",
  props: {
    colunas: { type: Array, required: true },
    dados: { type: Array, required: true },
  },
  methods: {
    formata(valor, tipo) {
      if (valor == null) return "-";
      switch (tipo) {
        case "moeda":
          return `R$ ${Number(valor).toFixed(2)}`;
        case "data":
          return new Date(valor).toLocaleDateString("pt-BR");
        default:
          return valor;
      }
    },
  },
};
</script>

<style scoped>
th:first-child {
  border-top-left-radius: 8px;
}
th:last-child {
  border-top-right-radius: 8px;
}
</style>