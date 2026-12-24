"""The cast of A Estrela de Minas: a body recipe and a wardrobe for each person."""
from outfit import Tailor
import uniforms as U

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

# ---- what else hangs in her wardrobe. Every set has a coat that opens to the same side, with the same room for the pockets in its lining ----
def head(T): T.face(); T.hair('wavy'); T.jewels()

@person('iris_trench', spec=None)  # belted raincoat, shirt and necktie
def iris_trench(T):
    T.neat = True; T.skin(); T.shirt(); T.necktie(); T.trousers(long=True); T.coat(hem=.40, mat='coat', trim='trim', lapel=(.004, .034, .082, .092, .080, .050), buttons=((1.10, .19), (1.02, .17), (.94, .16)), belt=True, flare=.055, collar=.85, straight=.92); T.shoes(); head(T)

@person('iris_saia', spec=dict(legmat='trousers'))  # turtleneck, plaid skirt, swing coat
def iris_saia(T):
    T.neat = True; T.skin(legs=T.Y(.62)); T.sweater(low=.030); T.parts[-2].tuck = T.Y(.995); T.rollneck(); T.coat(hem=.46, belt=False, pockets=True, flare=.070, straight=.92, collar=.8, buttons=((1.095, .15),)); T.underskirt(T.Y(.36), T.Y(1.0), 'skirt', .030, 1.8, .015); T.under(lambda: T.sash(T.Y(.995), 'leather', .015, .020)); T.boots(); head(T)

@person('iris_japona', spec=None)  # short double-breasted jacket
def iris_japona(T):
    T.skin(); T.sweater(); T.trousers(long=True); T.coat(hem=.70, belt=False, pockets=.86, flare=.012, straight=.80, lapel=(.004, .040, .088, .096, .070, .050), buttons=((1.10, .20), (1.01, .18), (.92, .18), (.83, .20))); T.scarf(); T.shoes(); head(T)

@person('iris_gala', spec=dict(legmat='skin'))  # velvet dress, evening coat with satin lapels, pearls
def iris_gala(T):
    T.neat = True; T.shins = T.Y(.46); T.skin(legs=T.Y(.50), neck=T.J('neck01')[1] - .075); T.sweater('dress', False, .06, .010, 40, False, T.J('neck01')[1] - .030); T.rollneck(); T.coat(hem=.34, trim='satin', belt=False, pockets=False, flare=.060, straight=.92, lapel=(.004, .040, .080, .092, .092, .070), buttons=((.99, .14),), collar=.7); T.underskirt(T.Y(.16), T.Y(1.02), 'dress', .035, 1.8, .010, .004); T.under(lambda: T.sash(T.Y(1.015))); T.shoes('pump'); T.necklace(); head(T)

@person('iris_colete', spec=None)  # three pieces and a bow tie
def iris_colete(T):
    T.neat = True; T.skin(); T.shirt(); T.bowtie(); T.trousers(long=True); T.coat(hem=.60, belt=False, pockets=.86, flare=.030, straight=.88, trim='satin', lapel=(.004, .034, .070, .078, .066, .046), buttons=((.99, .14),), collar=.55)
    T.under(lambda: T.coat(hem=.86, gap=(.045, .012, .005, .005, .035, .050), mat='vest', trim='vest', name='vest', ease=.012, chains=False, lapel=None, buttons=((1.10, .06), (1.05, .06), (1.0, .06), (.95, .06)), pockets=False, belt=False, collar=False, sleeves=False, both=False, slim=.90)); T.shoes(); head(T)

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

# ---- chapter 2, Sereno do Mato Dentro ----
@person('leta', spec=dict(lowres=True, legmat='skin', **shape('female', dict(caucasian=.9, asian=.1), .72, weight=dict(averageweight=.55, minweight=.45), extra=[('head/head-rectangular', .3), ('nose/nose-hump-incr', .45), ('nose/nose-volume-incr', .12), ('chin/chin-height-incr', .2), ('neck/neck-scale-vert-incr', .2), ('breast/female-old-averagemuscle-averageweight-mincup-averagefirmness', .8), ('breast/female-young-averagemuscle-averageweight-mincup-averagefirmness', .2)], lr=[('cheek/@-cheek-bones-incr', .6), ('eyes/@-eye-scale-incr', .75), ('eyes/@-eye-bag-incr', .25)])))
def leta(T):  # a high collar, a man's waistcoat and a long skirt: she dresses to work, not to be looked at
    T.skin(legs=.12, neck=T.J('neck01')[1] - .02); T.sweater('shirt', True, -.004, .009, 24, False, T.J('neck01')[1] + .045); T.skirt(T.Y(.13), T.Y(1.005), 'skirt', .13, 1.9, .010, .006); T.sash(T.Y(1.0), 'leather', .014)
    T.coat(hem=.88, gap=(.020, .004, .003, .003, .004, .040), mat='vest', trim='vest', name='vest', ease=.018, chains=False, lapel=None, buttons=((1.10, .06), (1.05, .06), (1.0, .06), (.95, .06), (.91, .06)), pockets=False, belt=False, collar=False, sleeves=False, both=False, slim=.90)
    T.coat(hem=.72, gap=(.150, .130, .105, .098, .094, .066), mat='coat', trim='trim', ease=.026, chains=False, lapel=(.004, .026, .052, .058, .052, .040), buttons=((.98, .16),), pockets=.86, belt=False, flare=.02, slim=.92, collar=.42)
    T.shirt_collar(); T.bowtie(mat='tie'); T.shoes('pump'); T.face(.95); T.hair('bun')

@person('fausto', spec=dict(lowres=True, **shape('male', dict(caucasian=.65, african=.2, asian=.15), .42, weight=dict(averageweight=.75, maxweight=.25), extra=[('head/head-oval', .35), ('nose/nose-scale-vert-incr', .2), ('chin/chin-cleft-incr', .3), ('mouth/mouth-angles-up', .45), ('maxheight', .10)], lr=[('cheek/@-cheek-volume-incr', .35), ('eyes/@-eye-scale-incr', .95)])))
def fausto(T):  # three pieces, not a crease out of place
    T.skin(); T.shirt(); T.necktie(); T.trousers(long=True, belt=False); T.coat(hem=.83, gap=(.045, .012, .005, .005, .035, .050), mat='vest', trim='vest', name='vest', ease=.013, chains=False, lapel=None, buttons=((1.10, .06), (1.05, .06), (1.0, .06), (.95, .06)), pockets=False, belt=False, collar=False, sleeves=False, both=False, slim=.88)
    T.coat(hem=.70, gap=(.120, .100, .080, .074, .072, .058), mat='coat', trim='trim', ease=.024, chains=False, lapel=(.004, .028, .062, .072, .064, .044), buttons=((.98, .14),), pockets=.86, belt=False, flare=.02, slim=.90, collar=.46); T.shoes(); T.face(1.35, False, .001, 1.05); T.whiskers('thin'); T.hair('slick'); T.spectacles(.0205)

@person('tonico', spec=dict(lowres=True, **shape('male', dict(african=.7, caucasian=.3), 0., muscle='averagemuscle', weight=dict(averageweight=.3, minweight=.7), extra=[('head/head-oval', .3), ('nose/nose-volume-incr', .15), ('mouth/mouth-angles-up', .4), ('maxheight', .15)], lr=[('eyes/@-eye-scale-incr', 1.), ('ears/@-ear-scale-incr', .7)])))
def tonico(T):  # the hotel's only uniform, made for the porter before him
    T.skin(); T.shirt(); T.bowtie(); T.trousers(long=True); T.closed = True; T.coat(hem=.80, gap=(.004, .004, .004, .004, .012, .030), mat='coat', trim='trim', ease=.022, chains=False, lapel=None, buttons=((1.13, .16), (1.06, .15), (.99, .14), (.92, .13)), pockets=False, belt=False, both=True, flare=.012, slim=.92, collar=False); T.closed = False; T.shoes(); T.face(1.2, False, .002, 1.0); T.hair('crop')

@person('jussara', spec=dict(lowres=True, legmat='skin', **shape('female', dict(african=.55, caucasian=.35, asian=.1), .5, weight=dict(averageweight=.25, maxweight=.75), extra=[('minheight', .15), ('head/head-round', .45), ('nose/nose-volume-incr', .2), ('mouth/mouth-lowerlip-volume-incr', .3), ('neck/neck-double-incr', .3)], lr=[('eyes/@-eye-scale-incr', 1.), ('cheek/@-cheek-volume-incr', .4)])))
def jussara(T):  # black from head to foot, and a red petticoat of opinion underneath
    T.skin(legs=.12, neck=T.J('neck01')[1] - .06); T.sweater('dress', True, .02, .011, 60, False, T.J('neck01')[1] + .015); T.skirt(T.Y(.10), T.Y(1.02), 'dress', .24, 2.2, .010, .005); T.sash(T.Y(1.015)); T.shoes('pump'); T.face(.9); T.hair('bun'); T.necklace(); T.jewels(); T.mantilla()

@person('vidal', spec=dict(lowres=True, **shape('male', dict(caucasian=.9, asian=.1), .62, weight=dict(averageweight=.25, minweight=.75), extra=[('minheight', .35), ('head/head-oval', .4), ('nose/nose-scale-vert-incr', .35), ('nose/nose-hump-incr', .3), ('chin/chin-height-decr', .3)], lr=[('eyes/@-eye-scale-incr', 1.), ('eyes/@-eye-bag-incr', .5), ('ears/@-ear-scale-incr', .7)])))
def vidal(T):  # a jacket one size too large, as if he meant to hide in it
    T.skin(); T.shirt(); T.bowtie(); T.trousers(long=True); T.coat(hem=.83, gap=(.045, .012, .005, .005, .035, .050), mat='vest', trim='vest', name='vest', ease=.013, chains=False, lapel=None, buttons=((1.10, .06), (1.05, .06), (1.0, .06), (.95, .06)), pockets=False, belt=False, collar=False, sleeves=False, both=False, slim=.88)
    T.coat(hem=.66, gap=(.120, .100, .080, .074, .072, .058), mat='coat', trim='trim', ease=.034, chains=False, lapel=(.004, .028, .058, .066, .060, .044), buttons=((.98, .14),), pockets=.86, belt=False, flare=.02, slim=.97, collar=.46); T.shoes(); T.face(1.3, False, .001, 1.05); T.whiskers('thin'); T.hair('sides'); T.spectacles(.0225)

@person('anacleto', spec=dict(lowres=True, gloves=True, **shape('male', dict(caucasian=.75, asian=.25), .32, weight=dict(averageweight=.25, minweight=.75), extra=[('maxheight', .30), ('head/head-rectangular', .3), ('chin/chin-height-incr', .25), ('nose/nose-scale-vert-incr', .3)], lr=[('eyes/@-eye-bag-incr', .8), ('eyes/@-eye-scale-incr', .95), ('cheek/@-cheek-bones-incr', .5)])))
def anacleto(T):  # dressed against a draught nobody else can feel
    T.skin(); T.sweater(); T.trousers(long=True); T.coat(hem=.46, belt=True, pockets=True, flare=.04, ease=.031, straight=.90, trim='trim', lapel=(.004, .034, .076, .084, .068, .046), buttons=((1.06, .14), (.98, .14), (.90, .14)), collar=.75); T.scarf(); T.shoes(); T.face(1.3, False, .002, 1.05); T.hair('slick')

# ---- chapter 3, Sanatorio Boa Vista ----
@person('aristeu', spec=dict(lowres=True, **shape('male', dict(caucasian=.85, asian=.15), .88, weight=dict(averageweight=.55, maxweight=.45), extra=[('head/head-square', .35), ('nose/nose-volume-incr', .45), ('nose/nose-hump-incr', .25), ('chin/chin-height-incr', .15), ('mouth/mouth-angles-up', .25)], lr=[('eyes/@-eye-bag-incr', .5), ('eyes/@-eye-scale-incr', .95), ('cheek/@-cheek-volume-incr', .35), ('ears/@-ear-scale-incr', .8)])))
def aristeu(T):  # eleven years in bed, and the only man of the ward with a silk dressing gown
    T.skin(); T.shirt(); T.trousers(long=True, belt=False); T.coat(hem=.36, gap=(.120, .100, .070, .062, .066, .056), mat='coat', trim='satin', ease=.030, chains=False, lapel=(.012, .044, .066, .070, .068, .054), buttons=(), pockets=.86, belt=False, both=False, flare=.030, slim=.95, collar=.60); U.cord(T, T.Y(.985), 'satin', .0085, .20, .30, 1)
    T.shoes('pump', 'felt'); T.face(1.9, False, .001, 1.3); U.handlebar(T); T.hair('sides'); U.nightcap(T)

@person('custodia', spec=dict(lowres=True, legmat='skin', bald=True, **shape('female', dict(caucasian=.75, african=.25), .74, weight=dict(averageweight=.7, maxweight=.3), extra=[('head/head-square', .25), ('nose/nose-volume-incr', .25), ('nose/nose-hump-incr', .2), ('chin/chin-height-incr', .2), ('maxheight', .10), ('breast/female-old-averagemuscle-averageweight-mincup-averagefirmness', .8), ('breast/female-young-averagemuscle-averageweight-mincup-averagefirmness', .2)], lr=[('cheek/@-cheek-bones-incr', .4), ('eyes/@-eye-scale-incr', .85), ('eyes/@-eye-bag-incr', .4)])))
def custodia(T):  # blue wool to the floor, and two wings of starch that arrive before she does
    T.skin(legs=.12, neck=T.J('neck01')[1] + .02); T.sweater('dress', False, .02, .013, 50, False, T.J('neck01')[1] + .015); T.skirt(T.Y(.09), T.Y(1.02), 'dress', .24, 2.4, .012, .006); T.sleeves('dress', 'dress', 'roll'); T.sash(T.Y(1.015), 'leather', .012); T.shoes('pump'); T.face(1.25); T.surface(T.Y(.80), .020, chains=False); U.coif(T); U.cornette(T)

@person('norma', spec=dict(lowres=True, legmat='skin', **shape('female', dict(african=.45, caucasian=.40, asian=.15), .22, weight=dict(averageweight=.8, minweight=.2), extra=[('head/head-oval', .35), ('nose/nose-point-up', .15), ('mouth/mouth-lowerlip-volume-incr', .35), ('mouth/mouth-upperlip-volume-incr', .2), ('breast/female-young-averagemuscle-averageweight-mincup-averagefirmness', .5)], lr=[('eyes/@-eye-scale-incr', .95), ('eyes/@-eye-bag-incr', .35), ('cheek/@-cheek-bones-incr', .3)])))
def norma(T):  # a white uniform, a cardigan against the open windows, shoes for standing
    T.skin(legs=T.Y(.50), neck=T.J('neck01')[1] - .02); T.sweater('dress', True, .02, .010, 40, False, T.J('neck01')[1] + .045); T.skirt(T.Y(.36), T.Y(1.005), 'dress', .10, 1.6, .012, .007); T.sash(T.Y(1.0), 'dress', .018)
    T.coat(hem=.80, gap=(.120, .100, .085, .080, .078, .062), mat='coat', trim='trim', ease=.022, chains=False, lapel=None, buttons=((1.08, .012), (1.01, .012), (.94, .012), (.87, .012)), pockets=False, belt=False, collar=False, both=False, slim=.92); T.shirt_collar(); T.shoes('pump'); T.face(1.0); T.hair('bob'); U.cap(T)

@person('heitor', spec=dict(lowres=True, **shape('male', dict(caucasian=.95, asian=.05), .55, weight=dict(averageweight=.8, maxweight=.2), extra=[('maxheight', .25), ('head/head-rectangular', .3), ('chin/chin-cleft-incr', .5), ('chin/chin-height-incr', .2), ('nose/nose-scale-vert-incr', .2), ('neck/neck-scale-vert-incr', .15)], lr=[('eyes/@-eye-scale-incr', .85), ('cheek/@-cheek-bones-incr', .45)])))
def heitor(T):  # a white coat cut by a tailor
    T.skin(); T.shirt(); T.necktie(); T.trousers(long=True); T.coat(hem=.46, gap=(.105, .085, .070, .064, .070, .056), mat='coat', trim='trim', ease=.024, chains=False, lapel=(.004, .032, .070, .080, .070, .048), buttons=((.99, .14), (.90, .14)), pockets=True, belt=True, both=False, flare=.026, slim=.92, collar=.55); T.shoes(); T.face(1.3, False, .001, 1.05); T.whiskers('thin'); T.hair('slick'); U.stethoscope(T)

@person('olimpia', spec=dict(lowres=True, legmat='skin', gloves=True, **shape('female', dict(caucasian=.9, asian=.1), .76, weight=dict(averageweight=.35, maxweight=.65), extra=[('minheight', .30), ('head/head-round', .5), ('nose/nose-point-up', .3), ('mouth/mouth-angles-up', .4), ('neck/neck-double-incr', .3), ('breast/female-old-averagemuscle-averageweight-mincup-averagefirmness', .8), ('breast/female-young-averagemuscle-averageweight-mincup-averagefirmness', .2)], lr=[('cheek/@-cheek-volume-incr', .5), ('eyes/@-eye-scale-incr', 1.)])))
def olimpia(T):  # furs, pearls and a feather: everything she has left, all at once
    T.skin(legs=T.Y(.42), neck=T.J('neck01')[1] - .06); T.sweater('dress', True, .02, .011, 60, False, T.J('neck01')[1] + .010); T.skirt(T.Y(.26), T.Y(1.02), 'dress', .16, 2.0, .010, .005); T.sash(T.Y(1.015)); T.surface(T.Y(.80), .026, chains=False); T.stole(); T.shoes('pump'); T.face(.8); T.hair('curto'); T.necklace(); T.jewels(); U.toque(T)

@person('inacio', spec=dict(lowres=True, legmat='skin', **shape('male', dict(caucasian=.55, african=.30, asian=.15), .34, weight=dict(averageweight=.55, minweight=.45), extra=[('head/head-oval', .35), ('nose/nose-scale-vert-incr', .15), ('mouth/mouth-angles-up', .15)], lr=[('eyes/@-eye-scale-incr', 1.), ('eyes/@-eye-bag-incr', .55)])))
def inacio(T):  # the habit was cut for a shorter friar
    T.skin(legs=T.Y(.46), neck=T.J('neck01')[1] - .06); T.sweater('dress', False, .02, .013, 50, False, T.J('neck01')[1] + .010); T.skirt(T.Y(.30), T.Y(1.0), 'dress', .10, 2.2, .020, .010); T.sleeves('dress', 'dress', 'roll'); U.cord(T, T.Y(.985), 'lace', .0085, .30, .42); T.surface(T.Y(.80), .022, chains=False); U.bib(T, 'dress', 10, T.J('neck01')[1] + .036); U.hood(T); T.shoes('pump', 'felt'); T.face(1.45, False, .002, 1.1); U.scar(T); T.hair('crop')

@person('barros_pijama', spec=CAST['barros'][0]['spec'])
def barros_pijama(T):  # admitted against his will. The hat stays
    T.skin(neck=T.J('neck01')[1] - .29); U.pyjama(T); T.shoes('pump', 'felt'); T.face(1.9, False, .002, 1.15); T.whiskers('thick'); T.hair('crop'); T.fedora()

import riders  # chapter 4: the night train
