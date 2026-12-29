"""Independent apparent solar longitude, UTC+7. Offline QA only, no application inputs.
Python 3.12, pyerfa 2.0.1.5 (ERFA 2.0.1), numpy 2.3.5. See docs/R26-QA.md.
"""
from datetime import datetime, timedelta, timezone
import erfa
import numpy as np

VN = timezone(timedelta(hours=7))
# UTC to TT. No unannounced future leap seconds are assumed.
leaps = erfa.leap_seconds.get()
if tuple(leaps[-1]) != (2017, 1, 37.0):
    raise ValueError('Revisit the UTC assumptions before updating the evidence')


def longitude(tt):
    # TT is measured in JD days since J2000.0. Observer at Earth's centre.
    zero = erfa.DJ00
    tdb = tt + erfa.dtdb(zero, tt, 0, 0, 0, 0) / erfa.DAYSEC
    helio, bary = erfa.epv00(zero, tdb)
    radius = np.linalg.norm(helio['p'], axis=-1)
    # Solar barycentric position at emission minus Earth at reception.
    sun_h, sun_b = erfa.epv00(zero, tdb - radius / erfa.DC)
    direction = sun_b['p'] - sun_h['p'] - bary['p']
    direction /= np.linalg.norm(direction, axis=-1, keepdims=True)
    velocity = bary['v'] / erfa.DC
    bm1 = np.sqrt(1 - (velocity ** 2).sum(axis=-1))
    apparent = erfa.ab(direction, velocity, radius, bm1)
    vector = erfa.rxp(erfa.ecm06(zero, tt), apparent)
    dpsi, _ = erfa.nut06a(zero, tt)
    return np.degrees(np.arctan2(vector[..., 1], vector[..., 0]) + dpsi) % 360


def transitions():
    # The 12 month gates are at 285°, 315°, 345°, 15° ... 255°.
    # Seed with the sixth day of each month, not either R25 calculation.
    anchors = [datetime(y, m, 6, 12, tzinfo=VN)
               for y in range(1976, 2051) for m in range(1, 13)]
    target = np.array([(255 + 30 * date.month) % 360 for date in anchors])
    offsets = []
    for date in anchors:
        tai = next(item['tai_utc'] for item in reversed(leaps)
                   if (item['year'], item['month']) <= (date.year, date.month))
        offsets.append(tai + 32.184)
    tt = np.array([date.timestamp() for date in anchors]) + offsets
    tt = tt / erfa.DAYSEC + (2440587.5 - erfa.DJ00)
    def residual(delta):
        return (longitude(tt + delta) - target + 180) % 360 - 180
    a, b = np.full(len(tt), -5.), np.full(len(tt), 5.)
    fa, fb = residual(a), residual(b)
    assert np.all((fa < 0) & (fb > 0))
    for _ in range(6):
        step = (b - a) / np.where(abs(fb - fa) > 1.e-12, fb - fa, 1.)
        a, fa, b = b, fb, b - fb * step
        fb = residual(b)
    assert np.max(abs(fb)) < 1.e-8
    assert np.all(residual(b - 0.1 / erfa.DAYSEC) < 0)
    assert np.all(residual(b + 0.1 / erfa.DAYSEC) > 0)
    for date, angle, days, offset in zip(anchors, target, b, offsets):
        moment = date + timedelta(days=float(days))
        assert moment.month == date.month and moment.year == date.year
        yield date.year, date.month, angle, moment.isoformat(timespec='milliseconds'), f'{offset:.3f}'


if __name__ == '__main__':
    print('year,month,longitude,utcPlus7,ttMinusUTCSeconds')
    for row in transitions():
        print(*row, sep=',')
