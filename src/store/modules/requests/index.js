import mutations from './mutations.js';
import actions from './actions.js';
import getters from './getters.js';

export default {
  namespaced: true,
  state() {
    return {
      requests: [],
    };
  },
  mutations,
  actions,
  getters,

  //   actions: {
  //     submitRequest(context, payload) {
  //       context.commit('addRequest', payload);
  //     },
  //   },
  //   getters: {
  //     getRequests(state) {
  //       return state.requests;
  //     },
  //   },
};
