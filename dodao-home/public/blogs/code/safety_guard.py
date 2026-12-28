"""A safety guard around a robot model, in a simple 2D simulation.

Run it:  python3 safety_guard.py      (Python 3.9 or newer, nothing to install)

A gripper has to move 80 cm across a table. The "model" steering it wobbles a little and does
not know about obstacles, so it stands in for a trained model that ignores them. A guard sits
between the model and the motors and checks every movement, 20 times a second.

Written for https://dodao.io/blogs/robot-safety-guard. This is a teaching example, not a
certified safety function: do not use it to protect people.
"""

import math
import random

DT = 0.05  # seconds per step (20 checks a second)
SPEED = 0.25  # metres per second
TIME_LIMIT = 10.0  # seconds
GOAL = (0.8, 0.0)
CONTACT = 0.10  # gripper radius + obstacle radius, metres
SCENES = 2000


def model(position, wobble):
    """Head for the goal, with some wobble. Knows nothing about obstacles."""
    dx, dy = GOAL[0] - position[0], GOAL[1] - position[1]
    angle = math.atan2(dy, dx) + wobble
    speed = min(SPEED, math.hypot(dx, dy) / DT)
    return speed * math.cos(angle), speed * math.sin(angle)


def no_guard(velocity, position, obstacle, margin):
    return velocity


def stop_guard(velocity, position, obstacle, margin):
    """Refuse any movement that would end too close to the obstacle."""
    x, y = position[0] + velocity[0] * DT, position[1] + velocity[1] * DT
    too_close = math.hypot(x - obstacle[0], y - obstacle[1]) < CONTACT + margin
    return (0.0, 0.0) if too_close else velocity


def steer_guard(velocity, position, obstacle, margin, caution=4.0):
    """Allow the movement, but limit how fast the gap to the obstacle may shrink.

    The closer the obstacle, the lower the limit. Only the part of the movement that points at
    the obstacle is reduced, so the gripper can still slide around it. This is a control
    barrier function for one round obstacle.
    """
    away_x, away_y = position[0] - obstacle[0], position[1] - obstacle[1]
    distance = math.hypot(away_x, away_y)
    away_x, away_y = away_x / distance, away_y / distance
    gap = distance - CONTACT - margin
    opening_speed = velocity[0] * away_x + velocity[1] * away_y
    correction = max(0.0, -caution * gap - opening_speed)
    return velocity[0] + correction * away_x, velocity[1] + correction * away_y


def run(guard, seed, margin=0.02, delay=0.0, moving=False):
    """One attempt. Returns (hit the obstacle, reached the goal)."""
    rng = random.Random(seed)
    position = (0.0, rng.uniform(-0.05, 0.05))
    end = (rng.uniform(0.35, 0.55), rng.uniform(-0.12, 0.12))
    side = rng.choice((-1, 1))
    hand_speed = 0.5  # how fast a moving obstacle slides into place, metres per second
    arrival = rng.uniform(0.6, 1.4)  # when it gets there, seconds
    wobble, hit = 0.0, False

    def obstacle_at(time):
        if not moving:
            return end
        return end[0], end[1] + side * hand_speed * max(0.0, arrival - time)

    for step in range(int(TIME_LIMIT / DT)):
        time = step * DT
        wobble = 0.9 * wobble + rng.gauss(0, 0.08)
        seen = obstacle_at(time - delay)  # the guard sees the world as it was `delay` seconds ago
        vx, vy = guard(model(position, wobble), position, seen, margin)
        position = (position[0] + vx * DT, position[1] + vy * DT)
        obstacle = obstacle_at(time + DT)
        if math.hypot(position[0] - obstacle[0], position[1] - obstacle[1]) < CONTACT:
            hit = True
        if math.hypot(position[0] - GOAL[0], position[1] - GOAL[1]) < 0.01:
            return hit, True
    return hit, False


def score(guard, **options):
    results = [run(guard, seed, **options) for seed in range(SCENES)]
    percent = lambda count: 100 * count / SCENES
    return (
        percent(sum(not hit for hit, _ in results)),
        percent(sum(done for _, done in results)),
        percent(sum(done and not hit for hit, done in results)),
    )


if __name__ == "__main__":
    print(f"1. Three guards, obstacle standing still, {SCENES} scenes each")
    print(f"{'':12}{'no collision':>14}{'finished':>10}{'both':>8}")
    for name, guard in (("no guard", no_guard), ("stop", stop_guard), ("steer", steer_guard)):
        print(f"{name:12}" + "{:>13.1f}%{:>9.1f}%{:>7.1f}%".format(*score(guard)))

    print("\n2. Steering guard, obstacle sliding into the path, guard sees it late")
    print(f"{'delay':12}{'collisions':>14}{'finished':>10}")
    for delay in (0.0, 0.1, 0.2, 0.3, 0.4, 0.5):
        safe, done, _ = score(steer_guard, delay=delay, moving=True)
        print(f"{delay * 1000:>4.0f} ms     {100 - safe:>13.1f}%{done:>9.1f}%")

    print("\n3. Smallest margin that keeps collisions under 1%, for each delay")
    for delay in (0.0, 0.1, 0.2, 0.3, 0.4, 0.5):
        for centimetres in range(0, 41):
            safe, done, _ = score(steer_guard, delay=delay, moving=True, margin=centimetres / 100)
            if safe > 99:
                print(f"{delay * 1000:>4.0f} ms: {centimetres} cm (finished {done:.1f}%)")
                break
        else:
            print(f"{delay * 1000:>4.0f} ms: more than 40 cm")
