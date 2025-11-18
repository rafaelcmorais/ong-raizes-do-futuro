const { createApp } = Vue;

createApp({
  data() {
    return {
      contador: 0,
      doacoes: 0,
      itens: [
        { id: 1, nome: 'Cestas básicas', prioridade: 'alta', ok: false },
        { id: 2, nome: 'Material escolar', prioridade: 'média', ok: false },
        { id: 3, nome: 'Roupas infantis', prioridade: 'média', ok: false }
      ],
      agradecer: false
    };
  }
}).mount('#app');


// const { createApp } = Vue;

// createApp({
//   data() {
//     return {
//       contador: 0,
//       doacoes: 0,
//       itens: [
//         { id: 1, nome: 'Cestas básicas', prioridade: 'alta', ok: false },
//         { id: 2, nome: 'Material escolar', prioridade: 'média', ok: false },
//         { id: 3, nome: 'Roupas infantis', prioridade: 'média', ok: false }
//       ],
//       agradecer: false
//     };
//   }
// }).mount('#app');




// const { createApp } = Vue;
// createApp({
//  data() {
//  return { menuAberto: false,
//     contador: 0,
//     doacoes: 0,
//     itens: [
//         { id: 1, nome: 'Cestas básicas', prioridade: 'alta', ok: false },
//         { id: 2, nome: 'Material escolar', prioridade: 'média', ok: false },
//         { id: 3, nome: 'Roupas infantis', prioridade: 'média', ok: false }
//         ]
//     };
//  }
//  agradecer: false

// }).mount('#app');


// versão 2

// const { createApp } = Vue;

// createApp({
//   data() {
//     return {
//       menuAberto: false,
//       contador: 0,
//       doacoes: 0,
//       itens: [
//         { id: 1, nome: 'Cestas básicas', prioridade: 'alta', ok: false },
//         { id: 2, nome: 'Material escolar', prioridade: 'média', ok: false },
//         { id: 3, nome: 'Roupas infantis', prioridade: 'média', ok: false }
//       ],
//       // 👇 AQUI estava o problema: isso precisa ficar DENTRO do return
//       agradecer: false
//     };
//   }
// }).mount('#app');



