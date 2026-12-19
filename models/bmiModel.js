function calculateBMI(rawWeight, rawHeight){
    if (
        rawWeight === undefined || rawWeight === null || rawWeight === '' || typeof(rawWeight) === 'boolean' ||
        rawHeight === undefined || rawHeight === null || rawHeight === '' || typeof(rawHeight) === 'boolean'
    )
    {
        return {error: 'Weight and Height are required'};
    }

    const weight = Number(rawWeight);
    const height = Number(rawHeight);
        
    if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0){
        return {error: "Weight and Height must be finite positive numbers"};
    }

    const rawBMI = weight / (height * height);

    let category = '';

    if (rawBMI < 18.5) {
        category = 'Underweight';
    } else if (rawBMI < 25) {
        category = 'Normal weight';
    } else if (rawBMI < 30) {
        category = 'Overweight';
    } else {
        category = 'Obese';
    }

    return {
        bmi: Number(rawBMI.toFixed(2)),
        category
    };
}

module.exports = {calculateBMI}
