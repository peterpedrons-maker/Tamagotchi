"""Composes the game's music as MIDI (rendered later with FluidSynth + FluidR3_GM).

Instruments are General MIDI sampled instruments: shamisen, koto, shakuhachi,
taiko, strings, fingered bass, tubular bells and a rock kit.
"""
import sys
import mido

TPB = 480  # ticks per beat

PROG = dict(shamisen=106, koto=107, shakuhachi=77, taiko=116, strings=48, slowstrings=49,
            bass=33, bells=14, choir=52, timpani=47, flute=73)


class Song:
    def __init__(self, bpm):
        self.bpm = bpm
        self.events = []  # (tick, order, channel, msg)
        self.channels = {}

    def inst(self, name, channel, program, vol=100, pan=64, reverb=40, chorus=0):
        self.channels[name] = channel
        if channel != 9:
            self.events.append((0, 0, channel, mido.Message('program_change', channel=channel, program=program)))
        for cc, v in ((7, vol), (10, pan), (91, reverb), (93, chorus)):
            self.events.append((0, 1, channel, mido.Message('control_change', channel=channel, control=cc, value=v)))

    def note(self, name, beat, dur, pitch, vel=90):
        ch = self.channels[name]
        on = int(round(beat * TPB))
        off = int(round((beat + dur) * TPB)) - 8
        vel = max(1, min(127, int(vel)))
        self.events.append((on, 3, ch, mido.Message('note_on', channel=ch, note=pitch, velocity=vel)))
        self.events.append((max(on + 1, off), 2, ch, mido.Message('note_off', channel=ch, note=pitch, velocity=0)))

    def seq(self, name, beat, notes, vel=90, legato=1.0):
        """notes: list of (pitch|None, dur) ; returns end beat"""
        for p, d in notes:
            if p is not None:
                for pp in (p if isinstance(p, (list, tuple)) else [p]):
                    self.note(name, beat, d * legato, pp, vel)
            beat += d
        return beat

    def save(self, path):
        mid = mido.MidiFile(ticks_per_beat=TPB)
        tr = mido.MidiTrack()
        mid.tracks.append(tr)
        tr.append(mido.MetaMessage('set_tempo', tempo=mido.bpm2tempo(self.bpm), time=0))
        last = 0
        for tick, _, _, msg in sorted(self.events, key=lambda e: (e[0], e[1])):
            tr.append(msg.copy(time=tick - last))
            last = tick
        mid.save(path)


def eighths(seq):
    return [(p, 0.5) for p in seq]


# ---------------------------------------------------------------------------
# Driving theme: enka-rock in D minor (yonanuki: D E F A Bb, with C# on the
# dominant), shamisen riffs, shakuhachi melody, koto runs, taiko + rock kit.
# ---------------------------------------------------------------------------

CHORDS = {
    'Dm': (38, [62, 65, 69]),
    'Bb': (34, [58, 62, 65]),
    'C': (36, [60, 64, 67]),
    'A': (33, [61, 64, 69]),
    'Gm': (31, [55, 58, 62]),
}

RIFF = {
    'Dm': [62, None, 69, 62, 65, 64, 62, 57],
    'Bb': [58, None, 65, 58, 62, 65, 62, 58],
    'C': [60, None, 67, 60, 64, 67, 64, 60],
    'A': [57, None, 64, 57, 61, 64, 61, 57],
    'Gm': [55, None, 62, 55, 58, 62, 58, 55],
}


def drive_theme():
    s = Song(138)
    s.inst('shamisen', 0, PROG['shamisen'], vol=100, pan=38, reverb=35)
    s.inst('shakuhachi', 1, PROG['shakuhachi'], vol=112, pan=64, reverb=70)
    s.inst('koto', 2, PROG['koto'], vol=96, pan=92, reverb=55)
    s.inst('bass', 3, PROG['bass'], vol=104, pan=64, reverb=10)
    s.inst('strings', 4, PROG['strings'], vol=72, pan=64, reverb=80, chorus=30)
    s.inst('taiko', 5, PROG['taiko'], vol=118, pan=64, reverb=50)
    s.inst('kit', 9, 0, vol=96, pan=64, reverb=25)

    def bar_rhythm(bar, chord, kit=True, taiko=True, bass=True, riff=True, riff_vel=88, push=False):
        b0 = bar * 4
        root, tri = CHORDS[chord]
        if bass:
            pat = [root, root, root + 12, root, root, root, root + 12, root + 7]
            for i, p in enumerate(pat):
                s.note('bass', b0 + i * 0.5, 0.45, p, 100 if i % 2 == 0 else 82)
        if riff:
            for i, p in enumerate(RIFF[chord]):
                if p is not None:
                    s.note('shamisen', b0 + i * 0.5, 0.4, p, riff_vel + (10 if i == 0 else 0))
        if kit:
            for i in range(8):
                s.note('kit', b0 + i * 0.5, 0.2, 42, 70 if i % 2 else 92)  # closed hat
            for bt in (0, 1.5, 2) if push else (0, 2):
                s.note('kit', b0 + bt, 0.3, 36, 112)
            for bt in (1, 3):
                s.note('kit', b0 + bt, 0.3, 38, 104)
        if taiko:
            s.note('taiko', b0, 0.9, 45, 118)
            s.note('taiko', b0 + 2, 0.9, 45, 100)
            s.note('taiko', b0 + 3.5, 0.4, 48, 84)

    def pad(bar, chord, bars=1, vel=62):
        _, tri = CHORDS[chord]
        for p in tri:
            s.note('strings', bar * 4, 4 * bars - 0.1, p, vel)
            s.note('strings', bar * 4, 4 * bars - 0.1, p - 12, vel - 8)

    def koto_arp(bar, chord, vel=70):
        _, tri = CHORDS[chord]
        up = [tri[0] + 12, tri[1] + 12, tri[2] + 12, tri[1] + 12]
        for i in range(8):
            s.note('koto', bar * 4 + i * 0.5, 0.9, up[i % 4], vel + (12 if i == 0 else 0))

    bar = 0
    # Intro: 4 bars
    intro = ['Dm', 'Dm', 'Bb', 'A']
    for i, c in enumerate(intro):
        bar_rhythm(bar + i, c, kit=i >= 2, push=i == 3)
    s.note('kit', (bar + 2) * 4, 1, 49, 100)  # crash
    bar += 4

    # Section A: shakuhachi melody, 8 bars
    a_chords = ['Dm', 'Dm', 'Bb', 'C', 'Dm', 'Bb', 'Gm', 'A']
    melody_a = [
        [(69, 1.5), (70, 0.5), (69, 1), (65, 1)],
        [(64, 1), (65, 0.5), (64, 0.5), (62, 2)],
        [(65, 1.5), (69, 0.5), (70, 1), (74, 1)],
        [(76, 2), (74, 1), (70, 1)],
        [(69, 1), (74, 1), (69, 1), (65, 1)],
        [(70, 1.5), (69, 0.5), (65, 1), (64, 1)],
        [(62, 1), (65, 1), (64, 1), (62, 1)],
        [(64, 3), (None, 1)],
    ]

    def section_a(start, strings=False, koto_double=False):
        s.note('kit', start * 4, 1, 49, 104)
        for i, c in enumerate(a_chords):
            bar_rhythm(start + i, c, riff_vel=74, push=i == 7)
            koto_arp(start + i, c, vel=58)
            if strings:
                pad(start + i, c, vel=58)
            end = s.seq('shakuhachi', (start + i) * 4, melody_a[i], vel=108, legato=0.97)
            if koto_double:
                s.seq('koto', (start + i) * 4, [(p + 12 if p else None, d) for p, d in melody_a[i]], vel=74, legato=0.9)

    section_a(bar)
    bar += 8

    # Section B: koto lead runs over shamisen stabs, 8 bars
    b_chords = ['Bb', 'C', 'A', 'Dm', 'Bb', 'C', 'A', 'A']
    koto_b = [
        eighths([74, 77, 76, 74, 70, 69, 70, 74]),
        eighths([76, None, 76, 77, 76, 74, 70, 69]),
        eighths([69, 76, 69, 76, 77, 76, 74, 73]),
        [(74, 2), (69, 0.5), (65, 0.5), (62, 1)],
        eighths([74, 77, 81, 77, 74, 70, 74, 77]),
        eighths([76, 77, 76, 74, 72, 74, 76, 72]),
        eighths([69, 73, 76, 73, 69, 64, 69, 73]),
        [(76, 1), (73, 1), (69, 1), (64, 1)],
    ]
    s.note('kit', bar * 4, 1, 49, 108)
    for i, c in enumerate(b_chords):
        bar_rhythm(bar + i, c, riff=False, push=True)
        b0 = (bar + i) * 4
        _, tri = CHORDS[c]
        for bt in (0.5, 1.5, 2.5, 3.5):  # shamisen off-beat stabs
            for p in tri[:2]:
                s.note('shamisen', b0 + bt, 0.3, p, 92)
        pad(bar + i, c, vel=60)
        s.seq('koto', b0, koto_b[i], vel=104, legato=0.95)
    bar += 8

    # Section A': melody with strings and koto doubling
    section_a(bar, strings=True, koto_double=True)
    bar += 8

    # Break: taiko ensemble + shamisen tremolo, 4 bars
    taiko_pat = [(0, 45, 124), (0.75, 48, 90), (1, 45, 110), (2, 45, 120), (2.5, 50, 96), (3, 48, 104), (3.5, 45, 112)]
    for i in range(4):
        b0 = (bar + i) * 4
        for bt, p, v in taiko_pat:
            s.note('taiko', b0 + bt, 0.6, p, v)
        if i == 3:
            for k in range(4):
                s.note('taiko', b0 + 2 + k * 0.5, 0.4, 48 + k * 2, 100 + k * 6)
        for k in range(16):
            s.note('shamisen', b0 + k * 0.25, 0.22, 62 if i < 2 else (58 if i == 2 else 57), 60 + k * 2)
        s.note('bass', b0, 3.8, CHORDS[['Dm', 'Dm', 'Bb', 'A'][i]][0], 96)
    s.seq('shakuhachi', (bar + 2) * 4, [(69, 2), (70, 1), (73, 1), (76, 4)], vel=110)
    bar += 4
    return s, bar * 4


# ---------------------------------------------------------------------------
# Title theme: calm, In scale on D (D Eb G A Bb): koto arpeggios, shakuhachi,
# string drone, temple bell, soft taiko.
# ---------------------------------------------------------------------------

def title_theme():
    s = Song(72)
    s.inst('koto', 0, PROG['koto'], vol=104, pan=80, reverb=80)
    s.inst('shakuhachi', 1, PROG['shakuhachi'], vol=110, pan=56, reverb=90)
    s.inst('strings', 2, PROG['slowstrings'], vol=76, pan=64, reverb=100, chorus=40)
    s.inst('bells', 3, PROG['bells'], vol=70, pan=64, reverb=110)
    s.inst('taiko', 4, PROG['taiko'], vol=92, pan=64, reverb=90)
    s.inst('shamisen', 5, PROG['shamisen'], vol=84, pan=40, reverb=70)

    arps = {
        'D': [62, 69, 74, 75, 74, 69, 67, 69],
        'Bb': [58, 65, 70, 74, 70, 65, 62, 65],
        'G': [55, 62, 67, 70, 67, 62, 58, 62],
        'Eb': [51, 58, 63, 67, 70, 67, 63, 58],
    }
    drone = {'D': [50, 57], 'Bb': [46, 53], 'G': [43, 50], 'Eb': [51, 58]}
    prog = ['D', 'D', 'Bb', 'G', 'D', 'D', 'Eb', 'D', 'Bb', 'Bb', 'G', 'D', 'Eb', 'Bb', 'D', 'D']
    for bar, c in enumerate(prog):
        b0 = bar * 4
        for i, p in enumerate(arps[c]):
            s.note('koto', b0 + i * 0.5, 1.4, p, 70 + (16 if i == 0 else (8 if i == 4 else 0)))
        for p in drone[c]:
            s.note('strings', b0, 3.95, p, 56)
        if bar % 4 == 3:
            s.note('taiko', b0 + 3, 1, 43, 80)
            s.note('taiko', b0 + 3.5, 0.5, 45, 64)
    for bar in (0, 8):
        s.note('bells', bar * 4, 6, 62, 74)
        s.note('bells', bar * 4, 6, 50, 60)

    phrase = [
        [(None, 2), (69, 2)], [(70, 3), (69, 1)], [(67, 2), (63, 1), (62, 1)], [(62, 4)],
        [(None, 1), (74, 3)], [(75, 2), (74, 1), (70, 1)], [(69, 3), (67, 1)], [(69, 4)],
        [(70, 2), (69, 2)], [(67, 1), (69, 1), (70, 2)], [(74, 3), (75, 1)], [(74, 4)],
        [(70, 2), (69, 1), (67, 1)], [(63, 2), (62, 2)], [(62, 4)], [(None, 4)],
    ]
    for bar, notes in enumerate(phrase):
        beat = bar * 4
        for p, d in notes:
            if p is not None:
                # shakuhachi "meri" style grace note from a semitone below
                if d >= 2:
                    s.note('shakuhachi', beat, 0.12, p - 1, 70)
                    s.note('shakuhachi', beat + 0.1, d - 0.15, p, 96)
                else:
                    s.note('shakuhachi', beat, d * 0.95, p, 92)
            beat += d
    # a few shamisen plucks as punctuation in the second half
    for bar in (9, 11, 13):
        s.seq('shamisen', bar * 4 + 2, [(74, 0.5), (69, 0.5), (67, 0.5), (62, 0.5)], vel=70)
    return s, len(prog) * 4


def win_jingle():
    s = Song(120)
    s.inst('koto', 0, PROG['koto'], vol=110, pan=80, reverb=70)
    s.inst('shakuhachi', 1, PROG['shakuhachi'], vol=112, reverb=80)
    s.inst('strings', 2, PROG['strings'], vol=90, reverb=90)
    s.inst('taiko', 3, PROG['taiko'], vol=120, reverb=70)
    s.inst('shamisen', 4, PROG['shamisen'], vol=100, pan=40, reverb=60)
    for k, p in enumerate([62, 64, 67, 69, 71, 74, 76, 79, 81, 83, 86]):  # Yo-scale glissando up
        s.note('koto', k * 0.12, 2.5, p, 80 + k * 3)
    for k in range(6):
        s.note('taiko', k * 0.25, 0.3, 45 + (k % 2) * 3, 96 + k * 4)
    s.note('taiko', 1.5, 2, 43, 124)
    s.seq('shamisen', 1.5, [([62, 69, 74], 0.5), ([62, 69, 74], 0.5), ([66, 69, 74], 2)], vel=104)
    s.seq('shakuhachi', 1.5, [(74, 0.5), (76, 0.5), (78, 3)], vel=112)
    for p in (50, 54, 57, 62, 66):
        s.note('strings', 1.5, 3.5, p, 86)
    return s, 6


def lose_jingle():
    s = Song(80)
    s.inst('shakuhachi', 0, PROG['shakuhachi'], vol=112, reverb=100)
    s.inst('strings', 1, PROG['slowstrings'], vol=84, reverb=100)
    s.inst('taiko', 2, PROG['taiko'], vol=110, reverb=90)
    s.inst('koto', 3, PROG['koto'], vol=96, pan=80, reverb=90)
    s.note('taiko', 0, 2, 40, 120)
    s.seq('shakuhachi', 0.25, [(69, 0.12), (70, 0.88), (69, 0.5), (67, 0.5), (63, 1), (62, 2.5)], vel=100)
    for p in (50, 53, 57):
        s.note('strings', 0, 5, p, 70)
    for k, p in enumerate([74, 70, 69, 67, 63, 62]):
        s.note('koto', 2.5 + k * 0.15, 2, p, 70 - k * 4)
    return s, 6


def koto_sprite():
    """One koto pluck per second on the Yo scale, for combo chimes."""
    s = Song(60)
    s.inst('koto', 0, PROG['koto'], vol=120, reverb=60)
    s.inst('shamisen', 1, PROG['shamisen'], vol=110, reverb=40)
    s.inst('taiko', 2, PROG['taiko'], vol=127, reverb=60)
    notes = [74, 76, 79, 81, 83, 86, 88, 91]
    for k, p in enumerate(notes):
        s.note('koto', k, 0.9, p, 112)
        s.note('koto', k + 0.06, 0.8, p + 12, 70)
    s.note('shamisen', 8, 0.5, 74, 120)  # close-call accent
    s.note('shamisen', 8.05, 0.5, 81, 110)
    s.note('taiko', 9, 1, 40, 127)       # crash boom
    s.note('taiko', 9.04, 1, 43, 110)
    return s, 10


if __name__ == '__main__':
    out = sys.argv[1]
    for name, fn in (('drive', drive_theme), ('title', title_theme), ('win', win_jingle), ('lose', lose_jingle), ('koto', koto_sprite)):
        song, beats = fn()
        if name in ('drive', 'title'):
            # three passes so the middle one carries the previous pass's reverb
            # tail: cutting it out gives a seamless loop
            base = list(song.events)
            for k in (1, 2):
                song.events += [(t + int(beats * TPB * k), o, c, m) for t, o, c, m in base if t > 0 or m.type.startswith('note')]
        song.save(f'{out}/{name}.mid')
        print(name, 'beats', beats, 'seconds', round(beats * 60 / song.bpm, 3))
