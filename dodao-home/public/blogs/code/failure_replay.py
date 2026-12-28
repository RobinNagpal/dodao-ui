"""Replaying robot failures from their logs, in a simple 2D simulation.

Run it:  python3 failure_replay.py      (Python 3.9 or newer, nothing to install)

A wheeled robot has to drive through a 90 cm doorway. In each run one hidden thing is wrong: a
wheel slips, the camera is late, or a heavy load makes the motors slow. We keep the runs where
it hits the door frame, then use only the log of each run to
  1. make the same crash happen again,
  2. work out which of the three faults caused it,
  3. test two possible fixes.

Written for https://dodao.io/blogs/replay-robot-failures.
"""

import math
import random
from collections import deque

DT = 0.05  # seconds per step
SPEED = 0.8  # metres per second
DOOR_X = 4.0
FRAMES = ((DOOR_X, 0.45), (DOOR_X, -0.45))  # the two sides of the doorway
ROBOT_RADIUS = 0.28
WHEEL_GAP = 0.4  # distance between the wheels, metres
CRASHES = 200

HEALTHY = {"slip": 0.0, "delay": 0, "lag": 0.0}
# The sizes we try for each fault when looking for the cause
GUESSES = {
    "slip": [i * 0.03 for i in range(1, 11)],  # share of its grip the left wheel loses
    "delay": list(range(2, 21, 2)),  # how late the camera is, in steps of 50 ms
    "lag": [i * 0.12 for i in range(1, 11)],  # seconds the motors need to react
}


def steer(pose, speed):
    """The robot's own software: aim at a point on the centre line, 80 cm ahead."""
    x, y, heading = pose
    error = math.atan2(-y, 0.8) - heading
    error = math.atan2(math.sin(error), math.cos(error))
    return speed, max(-1.5, min(1.5, 2.5 * error))


def move(pose, actual, command, fault):
    """Physics for one step. `actual` is how fast the robot is really driving and turning."""
    follow = 1.0 if fault["lag"] <= DT else DT / fault["lag"]
    speed = actual[0] + (command[0] - actual[0]) * follow
    turn = actual[1] + (command[1] - actual[1]) * follow
    left, right = speed - turn * WHEEL_GAP / 2, speed + turn * WHEEL_GAP / 2
    if pose[0] > 1.5:  # the slippery part of the floor starts here
        left *= 1 - fault["slip"]
    ground_speed, ground_turn = (left + right) / 2, (right - left) / WHEEL_GAP
    x, y, heading = pose
    new_pose = (x + ground_speed * math.cos(heading) * DT, y + ground_speed * math.sin(heading) * DT, heading + ground_turn * DT)
    return new_pose, (speed, turn)


def crashed(pose):
    return any(math.hypot(pose[0] - fx, pose[1] - fy) < ROBOT_RADIUS for fx, fy in FRAMES)


def predict(view, sent, steps):
    """Where the robot should be now: an old camera reading plus the commands sent since."""
    x, y, heading = view
    for speed, turn in sent[len(sent) - steps :] if steps else ():
        x, y, heading = x + speed * math.cos(heading) * DT, y + speed * math.sin(heading) * DT, heading + turn * DT
    return x, y, heading


def drive(start, fault, rng=None, commands=None, missed=None, speed=SPEED, correct_delay=0):
    """One run. Returns its log and where it crashed (None if it got through).

    With `rng` this is the "real" robot: a noisy camera, and a control loop that sometimes
    misses a beat. Without it, this is the simulator. The simulator can play back recorded
    `commands`, or let the robot's software decide again, with the beats it `missed` that day.
    """
    pose, actual, held = start, (0.0, 0.0), (0.0, 0.0)
    seen = deque([start] * (fault["delay"] + 1), maxlen=fault["delay"] + 1)
    log, sent = [], []
    for step in range(400):
        noise = (rng.gauss(0, 0.01), rng.gauss(0, 0.01), rng.gauss(0, 0.01)) if rng else (0.0, 0.0, 0.0)
        measured = tuple(value + error for value, error in zip(pose, noise))
        seen.append(measured)
        if commands is not None:
            if step >= len(commands):
                break
            command = commands[step]
        else:
            command = steer(predict(seen[0], sent, min(correct_delay, len(sent))), speed)
        sent.append(command)
        if rng:
            skip = rng.random() < 0.15
        else:
            skip = missed is not None and step < len(missed) and missed[step]
        held = held if skip else command  # after a missed beat the old command stays active
        log.append({"command": command, "missed": skip, "measured": measured})
        pose, actual = move(pose, actual, held, fault)
        if crashed(pose):
            return log, pose
        if pose[0] > DOOR_X + 0.6:
            break
    return log, None


def mismatch(log, replay):
    """Average distance between where the log says the robot was and where the replay put it."""
    steps = min(len(log), len(replay))
    apart = sum(math.dist(log[i]["measured"][:2], replay[i]["measured"][:2]) for i in range(steps))
    return apart / steps + 0.02 * abs(len(log) - len(replay))


def collect_crashes():
    crashes, seed = [], 0
    while len(crashes) < CRASHES:
        seed += 1
        rng = random.Random(seed)
        cause = ("slip", "delay", "lag")[len(crashes) % 3]
        size = {"slip": rng.uniform(0.05, 0.3), "delay": rng.randint(3, 20), "lag": rng.uniform(0.2, 1.2)}[cause]
        start = (0.0, rng.uniform(-0.6, 0.6), rng.uniform(-0.4, 0.4))
        log, crash = drive(start, {**HEALTHY, cause: size}, rng)
        if crash:
            # The robot stands still for a second before it sets off, so the log holds 20 readings of its start
            readings = [[value + rng.gauss(0, 0.01) for value in start] for _ in range(20)]
            logged_start = tuple(sum(axis) / 20 for axis in zip(*readings))
            crashes.append({"log": log, "start": logged_start, "crash": crash, "cause": cause, "size": size})
    return crashes, seed


def find_cause(case):
    """Run the software again under every fault at every size. Keep the run closest to the log."""
    best = None
    missed = [entry["missed"] for entry in case["log"]]
    for name, sizes in GUESSES.items():
        for size in sizes:
            fault = {**HEALTHY, name: size}
            replay, crash = drive(case["start"], fault, missed=missed)
            gap = mismatch(case["log"], replay)
            if best is None or gap < best[0]:
                best = (gap, name, fault, crash)
    return best


def same_crash(real, replayed):
    return replayed is not None and math.dist(real[:2], replayed[:2]) < 0.10


if __name__ == "__main__":
    crashes, runs = collect_crashes()
    print(f"Kept {len(crashes)} crashes from {runs} runs\n")

    print("1. Does the replay crash in the same place (within 10 cm)?")
    counts = [0, 0, 0, 0]
    for case in crashes:
        commands = [entry["command"] for entry in case["log"]]
        missed = [entry["missed"] for entry in case["log"]]
        case["guess"] = find_cause(case)
        attempts = (
            drive((0.0, 0.0, 0.0), HEALTHY, commands=commands)[1],
            drive(case["start"], HEALTHY, commands=commands)[1],
            drive(case["start"], HEALTHY, commands=commands, missed=missed)[1],
            case["guess"][3],
        )
        for i, crash in enumerate(attempts):
            counts[i] += same_crash(case["crash"], crash)
    for name, count in zip(("commands only", "+ start position", "+ missed beats", "+ the fault, found from the log"), counts):
        print(f"   {name:32}{count:>4} of {CRASHES}  ({100 * count / CRASHES:.1f}%)")

    print("\n2. Is the fault that fits the log best the real one?")
    for cause in GUESSES:
        cases = [c for c in crashes if c["cause"] == cause]
        print(f"   {cause:8}{sum(c['guess'][1] == cause for c in cases):>4} of {len(cases)}")

    print("\n3. Run every saved failure again with a fix. How many no longer crash?")
    for name, options in (("no fix", {}), ("drive 40% slower", {"speed": SPEED * 0.6}), ("allow for the camera delay", None)):
        line = f"   {name:32}"
        for cause in GUESSES:
            cases = [c for c in crashes if c["cause"] == cause]
            passed = 0
            for case in cases:
                missed = [entry["missed"] for entry in case["log"]]
                fault = case["guess"][2]
                extra = {"correct_delay": fault["delay"]} if options is None else options
                passed += drive(case["start"], fault, missed=missed, **extra)[1] is None
            line += f"{cause} {passed} of {len(cases)}    "
        print(line)
