function removeLegacyPersonalData() {
    try {
        localStorage.removeItem("lifestyleAnswers");
        localStorage.removeItem("lifestyleAims");

    } catch (error) {
        // Browser storage may be unavailable
        console.warn("Unable to remove legacy browser data.");
    }
}

removeLegacyPersonalData();
