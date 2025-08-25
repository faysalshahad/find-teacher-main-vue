export default {
  async registerCoach(context, payload) {
    const userId = context.rootGetters.userId;
    const coachData = {
      firstName: payload.first,
      lastName: payload.last,
      areas: payload.areas,
      description: payload.desc,
      hourlyRate: payload.rate,
    };

    const token = context.rootGetters.token;

    const response = await fetch(
      `put the link from the microsoft word document right outside this project folder`,
      {
        method: 'PUT',
        body: JSON.stringify(coachData),
      }
    );

    //const responseData = await response.json();

    if (!response.ok) {
      // error handling
      // const error = new Error(
      //   responseData.message || 'Failed to register coach.'
      // );
      // throw error;
    }
    context.commit('registerCoach', { ...coachData, id: userId });
    // Return the userId after the action is complete
    // return userId;
  },

  async loadCoaches(context, payload) {
    if (!payload.forcedRefresh && !context.getters.shouldUpdate) {
      return;
    }
    const response = await fetch(
      `put the link from the microsoft word document right outside this project folder`
    );

    const responseData = await response.json();

    if (!response.ok) {
      // error handling
      const error = new Error(
        responseData.message || 'Failed to load teachers.'
      );
      throw error;
    }
    const coaches = [];
    for (const key in responseData) {
      const coach = {
        id: key,
        firstName: responseData[key].firstName,
        lastName: responseData[key].lastName,
        areas: responseData[key].areas,
        description: responseData[key].description,
        hourlyRate: responseData[key].hourlyRate,
      };
      coaches.push(coach);
    }
    context.commit('setCoaches', coaches);
    context.commit('setFetchTimeStamp');
  },
};
