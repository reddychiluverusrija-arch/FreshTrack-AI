
from datetime import date


def calculate_shelf_life(manufacturing_date, expiry_date):

    today = date.today()

    total_shelf_life = (expiry_date - manufacturing_date).days

    remaining_days = (expiry_date - today).days

    if total_shelf_life <= 0:
        freshness_score = 0
    else:
        freshness_score = (remaining_days / total_shelf_life) * 100

    freshness_score = max(0, min(100, freshness_score))

    if remaining_days < 0:
        status = "Expired"
    elif remaining_days <= 2:
        status = "Critical"
    elif remaining_days <= 5:
        status = "Warning"
    else:
        status = "Fresh"

    return {
        "total_shelf_life": total_shelf_life,
        "remaining_days": remaining_days,
        "freshness_score": round(freshness_score, 2),
        "status": status
    }
