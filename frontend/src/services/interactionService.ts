import axios from "axios";

const API_URL = "http://127.0.0.1:8000/api";

export const saveInteraction = async (interaction: any) => {

    // New Interaction
    if (interaction.id === 0) {

        const response = await axios.post(
            `${API_URL}/interactions`,
            interaction
        );

        return response.data;
    }

    // Existing Interaction
    const response = await axios.put(
        `${API_URL}/interactions/${interaction.id}`,
        interaction
    );

    return response.data;
};