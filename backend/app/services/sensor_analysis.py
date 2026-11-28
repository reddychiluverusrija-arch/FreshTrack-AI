
def analyze_storage_conditions(category, temperature, humidity):

    # Maximum recommended temperatures for our demo rules
    temperature_limits = {
        "dairy": 4,
        "meat": 4,
        "fruits": 10,
        "vegetables": 10,
        "bakery": 25,
        "frozen": -18
    }

    category = category.lower()

    max_temperature = temperature_limits.get(category, 8)

    risk_score = 0

    # Check temperature
    if temperature > max_temperature:
        difference = temperature - max_temperature
        risk_score += difference * 15

    # Check humidity
    if humidity < 30 or humidity > 85:
        risk_score += 20

    risk_score = min(100, risk_score)

    # Determine storage condition
    if risk_score == 0:
        status = "Good"
    elif risk_score <= 40:
        status = "Moderate Risk"
    else:
        status = "High Risk"

    return {
        "risk_score": round(risk_score, 2),
        "storage_status": status
    }
