import random


def update_temperature(current_temp, action):
    """
    Simulate temperature change based on HVAC action.

    action:
        0 = OFF
        1 = HEATING
        2 = COOLING
    """

    if action == 1:
        # Heating system
        current_temp += 0.5

    elif action == 2:
        # Cooling system
        current_temp -= 0.5

    else:
        # HVAC is OFF.
        # Temperature changes naturally because of the environment.
        environmental_change = random.choice([
            -0.2,
            -0.1,
            0.1,
            0.2
        ])

        current_temp += environmental_change

    return round(current_temp, 1)