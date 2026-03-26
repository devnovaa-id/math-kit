/**
 * Calculates speed given distance and time.
 * @param distance - Distance traveled.
 * @param time - Time taken.
 * @throws Error if time is zero.
 * @returns Speed = distance / time.
 */
export async function speed(distance: number, time: number): Promise<number> {
  if (time === 0) throw new Error('Time cannot be zero');
  return distance / time;
}

/**
 * Calculates distance given speed and time.
 * @param speed - Speed.
 * @param time - Time.
 * @returns Distance = speed * time.
 */
export async function distance(speed: number, time: number): Promise<number> {
  return speed * time;
}

/**
 * Calculates time given distance and speed.
 * @param distance - Distance.
 * @param speed - Speed.
 * @throws Error if speed is zero.
 * @returns Time = distance / speed.
 */
export async function time(distance: number, speed: number): Promise<number> {
  if (speed === 0) throw new Error('Speed cannot be zero');
  return distance / speed;
}
