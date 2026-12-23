"""The cast of A Estrela de Minas: a body recipe and a wardrobe for each person."""
from outfit import Tailor

def shape(sex, race, old=0., muscle='averagemuscle', weight=None, extra=(), lr=()):
    """race: {name: share}; old: 0 young .. 1 old; weight: {averageweight|minweight|maxweight: share}"""
    S = []; ages = [(a, w) for a, w in (('young', 1 - old), ('old', old)) if w > 0]
    for a, wa in ages:
        S += [(f'macrodetails/{r}-{sex}-{a}', w * wa) for r, w in race.items()]
        S += [(f'macrodetails/universal-{sex}-{a}-{muscle}-{q}', w * wa) for q, w in (weight or {'averageweight': 1}).items()]
        for h in [x for x in extra if x[0] in ('maxheight', 'minheight')]: S.append((f'macrodetails/height/{sex}-{a}-averagemuscle-averageweight-{h[0]}', h[1] * wa))
    return dict(shape=S + [x for x in extra if '/' in x[0]], lr=list(lr))

CAST = {}
def person(name, **k):
    def wrap(f): CAST[name] = (k, f); return f
    return wrap

@person('iris', spec=None)
def iris(T):
    T.skin(); T.sweater(); T.trousers(); T.coat(straight=.92); T.scarf(); T.boots(); T.face(); T.hair('wavy'); T.jewels()

@person('lia', spec=dict(lowres=True, legmat='skin', **shape('female', dict(caucasian=.35, african=.45, asian=.2), 0, extra=[('minheight', .25), ('head/head-round', .35), ('nose/nose-scale-horiz-decr', .2), ('nose/nose-point-up', .35), ('nose/nose-scale-depth-decr', .2), ('mouth/mouth-upperlip-volume-incr', .3), ('mouth/mouth-lowerlip-volume-incr', .3), ('mouth/mouth-angles-up', .3), ('breast/female-young-averagemuscle-averageweight-mincup-averagefirmness', .4)], lr=[('eyes/@-eye-scale-incr', .8), ('eyes/@-eye-height2-incr', .3), ('cheek/@-cheek-volume-incr', .3)])))
def lia(T):
    T.skin(legs=T.Y(.52), neck=T.J('neck01')[1] - .02); T.sweater('shirt', True, -.004, .009, 24, False, T.J('neck01')[1] + .045)
    T.skirt(T.Y(.37), T.Y(1.005), 'skirt', .17, 1.9, .010, .008); T.sash(T.Y(1.0), 'leather', .014); T.coat(hem=.90, gap=(.060, .055, .050, .050, .056, .060), mat='coat', trim='trim', ease=.020, chains=False, lapel=None, buttons=((1.06, .10), (1.0, .10), (.945, .10)), pockets=False, belt=False, collar=False, both=False, slim=.90)
    T.shirt_collar(); T.bowtie(mat='tie'); T.shoes('pump'); T.face(.9); T.hair('tail'); T.spectacles(.0215)

@person('celeste', spec=dict(lowres=True, legmat='skin', **shape('female', dict(caucasian=.8, asian=.2), .80, extra=[('head/head-oval', .4), ('nose/nose-hump-incr', .3), ('nose/nose-scale-horiz-decr', .2), ('mouth/mouth-lowerlip-volume-incr', .2), ('neck/neck-scale-vert-incr', .3), ('breast/female-old-averagemuscle-averageweight-mincup-averagefirmness', .8), ('breast/female-young-averagemuscle-averageweight-mincup-averagefirmness', .2)], lr=[('cheek/@-cheek-bones-incr', .5), ('eyes/@-eye-scale-incr', .95)])))
def celeste(T):
    T.skin(forearm=.215, legs=.12, neck=T.J('neck01')[1] - .11); T.sweater('dress', True, .06, .011, 60, False, T.J('neck01')[1] - .035); T.skirt(T.Y(.05), T.Y(1.02), 'dress', .25, 2.2, .010, .005); T.sash(T.Y(1.015))
    T.surface(T.Y(.80), .020, chains=False); T.stole(); T.shoes('pump'); T.face(.75); T.hair('bun'); T.necklace(); T.jewels()

@person('otavio', spec=dict(lowres=True, **shape('male', dict(caucasian=.7, african=.3), .38, weight=dict(averageweight=.35, maxweight=.65), extra=[('head/head-square', .35), ('neck/neck-double-incr', .35), ('nose/nose-volume-incr', .2), ('chin/chin-cleft-incr', .5), ('mouth/mouth-angles-up', .3)], lr=[('cheek/@-cheek-volume-incr', .3), ('eyes/@-eye-bag-incr', .5), ('eyes/@-eye-scale-incr', .95)])))
def otavio(T):
    T.skin(); T.shirt(); T.bowtie(loose=True); T.trousers(long=True); T.coat(hem=.735, gap=(.105, .085, .070, .066, .070, .056), mat='coat', trim='satin', ease=.018, chains=False, lapel=(.004, .030, .062, .070, .064, .040), buttons=((.945, .14),), pockets=.88, belt=False, both=True, flare=.02, slim=.90, collar=.42)
    T.shoes(); T.face(1.6, False, .002, 1.05); T.whiskers('thin'); T.hair('slick'); T.jewels()

@person('severino', spec=dict(lowres=True, gloves=True, **shape('male', dict(african=.75, caucasian=.25), .85, weight=dict(averageweight=.4, minweight=.6), extra=[('maxheight', .05), ('head/head-rectangular', .4), ('chin/chin-height-incr', .2), ('nose/nose-scale-vert-incr', .2)], lr=[('eyes/@-eye-bag-incr', .5), ('eyes/@-eye-scale-incr', .95), ('cheek/@-cheek-bones-incr', .4)])))
def severino(T):
    T.skin(); T.shirt(); T.bowtie(); T.trousers(long=True, belt=False); T.coat(hem=.83, gap=(.045, .012, .005, .005, .035, .050), mat='vest', trim='vest', name='vest', ease=.013, chains=False, lapel=None, buttons=((1.10, .06), (1.05, .06), (1.0, .06), (.95, .06)), pockets=False, belt=False, collar=False, sleeves=False, both=False, slim=.88)
    T.coat(hem=.66, gap=(.135, .115, .090, .080, .075, .058), mat='coat', trim='satin', ease=.026, chains=False, lapel=(.004, .026, .055, .062, .054, .040), buttons=((.99, .14),), pockets=False, belt=False, flare=.02, slim=.90, collar=.42); T.shoes(); T.face(1.5, False, .001, 1.1); T.hair('sides')

@person('barros', spec=dict(lowres=True, **shape('male', dict(caucasian=.5, african=.3, asian=.2), .35, weight=dict(averageweight=.15, maxweight=.85), extra=[('minheight', .30), ('head/head-round', .55), ('nose/nose-volume-incr', .4), ('neck/neck-double-incr', .4)], lr=[('cheek/@-cheek-volume-incr', .5), ('eyes/@-eye-scale-incr', .95)])))
def barros(T):
    T.skin(); T.shirt(); T.necktie(); T.trousers(long=True); T.coat(hem=.44, gap=(.050, .030, .012, .010, .045, .058), mat='coat', trim='trim', ease=.026, chains=True, lapel=(.004, .030, .075, .088, .080, .052), buttons=((1.10, .20), (1.01, .16), (.92, .13)), pockets=True, belt=True, flare=.05, slim=.93, collar=.85, straight=.92)
    T.shoes(); T.face(1.9, False, .002, 1.15); T.whiskers('thick'); T.hair('crop'); T.fedora()

@person('augusto', spec=dict(lowres=True, **shape('male', dict(caucasian=1.), .95, weight=dict(averageweight=.55, maxweight=.45), extra=[('head/head-rectangular', .2), ('nose/nose-volume-incr', .5), ('nose/nose-hump-incr', .3), ('head/head-fat-incr', .3)], lr=[('eyes/@-eye-bag-incr', .6), ('ears/@-ear-scale-incr', .4)])))
def augusto(T):
    T.skin(); T.shirt(); T.bowtie(); T.trousers(long=True); T.coat(hem=.70, gap=(.085, .050, .020, .018, .048, .055), mat='coat', trim='satin', ease=.020, chains=False, lapel=(.010, .050, .070, .074, .074, .056), buttons=((.96, .10),), pockets=False, belt=False, flare=.02, slim=.92, collar=.46)
    T.shoes(); T.face(2.0, False, .001, 1.35); T.whiskers('walrus'); T.hair('sides'); T.spectacles(.021)
