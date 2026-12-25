"""The village: people of the farm game. None of them comes from the other game."""
import numpy as np
from people import person, shape
from riders import straw, kerchief, apron, flatcap, KID

@person('zefa', spec=dict(lowres=True, legmat='skin', **shape('female', dict(african=.62, caucasian=.23, asian=.15), .70, weight=dict(averageweight=.30, maxweight=.70), extra=[('minheight', .30), ('head/head-round', .55), ('nose/nose-volume-incr', .35), ('mouth/mouth-lowerlip-volume-incr', .35), ('mouth/mouth-upperlip-volume-incr', .2), ('mouth/mouth-angles-up', .5), ('neck/neck-double-incr', .3)], lr=[('eyes/@-eye-scale-incr', 1.0), ('eyes/@-eye-bag-incr', .3), ('cheek/@-cheek-volume-incr', .6)])))
def zefa(T):  # up since four: the oven does not light itself
    T.skin(legs=T.Y(.30), forearm=.10, neck=T.J('neck01')[1] - .03); T.sweater('dress', True, .03, .012, 50, False, T.J('neck01')[1] + .015); T.skirt(T.Y(.25), T.Y(1.02), 'dress', .17, 2.0, .010, .008); T.sash(T.Y(1.015), 'dress', .018); apron(T, 'shirt', 1.0, .36, 1.0)
    T.shoes('pump'); T.face(1.05); T.hair('bun'); kerchief(T)

@person('bento', spec=dict(lowres=True, **shape('male', dict(caucasian=.65, african=.15, asian=.20), .92, weight=dict(averageweight=.45, minweight=.55), extra=[('minheight', .06), ('head/head-rectangular', .45), ('chin/chin-prominent-incr', .3), ('nose/nose-scale-vert-incr', .35), ('nose/nose-volume-incr', .35), ('nose/nose-hump-incr', .3), ('mouth/mouth-angles-up', .3)], lr=[('eyes/@-eye-scale-incr', .85), ('eyes/@-eye-bag-incr', .5), ('cheek/@-cheek-bones-incr', .5), ('ears/@-ear-scale-incr', .7)])))
def bento(T):  # seventy harvests, and an opinion about each
    T.skin(); T.shirt(); T.trousers(long=True); T.coat(hem=.84, gap=(.120, .100, .085, .080, .080, .060), mat='vest', trim='vest', name='vest', ease=.014, chains=False, lapel=None, buttons=((1.02, .10), (.96, .10)), pockets=False, belt=False, collar=False, sleeves=False, both=False, slim=.90); T.sleeves('shirt', 'shirt', 'roll'); T.shoes(); T.face(1.7, False, .001, 1.25); T.whiskers('walrus'); T.hair('sides'); straw(T, .100, 'felt', .085, (-3, 4), .016)

@person('nina', spec=dict(lowres=True, **shape('female', dict(asian=.50, caucasian=.30, african=.20), .04, extra=[('head/head-oval', .35), ('nose/nose-point-up', .3), ('nose/nose-scale-horiz-decr', .2), ('mouth/mouth-angles-up', .45), ('mouth/mouth-lowerlip-volume-incr', .3), ('chin/chin-width-decr', .15), ('minheight', .08), ('breast/female-young-averagemuscle-averageweight-mincup-averagefirmness', .5)], lr=[('eyes/@-eye-scale-incr', .95), ('eyes/@-eye-corner2-up', .4), ('cheek/@-cheek-volume-incr', .3)])))
def nina(T):  # looks after the animals of half the village
    T.skin(); T.sweater('shirt', True, -.004, .009, 24, False, T.J('neck01')[1] + .025); T.shirt_collar(); T.trousers(); T.boots(); T.face(.95); T.hair('tranca')

@person('alcides', spec=dict(lowres=True, **shape('male', dict(caucasian=.70, african=.15, asian=.15), .52, weight=dict(averageweight=.20, maxweight=.80), extra=[('minheight', .12), ('head/head-round', .50), ('nose/nose-volume-incr', .30), ('neck/neck-double-incr', .35), ('mouth/mouth-angles-up', .45)], lr=[('eyes/@-eye-scale-incr', .95), ('cheek/@-cheek-volume-incr', .5), ('eyes/@-eye-bag-incr', .3)])))
def alcides(T):  # keeps the grocery, and knows what everybody owes
    T.skin(); T.shirt(); T.trousers(long=True); T.coat(hem=.80, gap=(.060, .030, .015, .010, .040, .050), mat='vest', trim='vest', name='vest', ease=.015, chains=False, lapel=None, buttons=((1.08, .06), (1.02, .06), (.96, .06)), pockets=False, belt=False, collar=False, sleeves=False, both=False, slim=.92); T.sleeves('shirt', 'shirt', 'roll'); apron(T, 'skirt', .99, .50, .95); T.shoes(); T.face(1.6, False, .002, 1.1); T.whiskers('thick'); T.hair('sides')

@person('neide', spec=dict(lowres=True, legmat='skin', **shape('female', dict(caucasian=.55, african=.30, asian=.15), .48, weight=dict(averageweight=.65, maxweight=.35), extra=[('minheight', .10), ('head/head-oval', .35), ('nose/nose-hump-incr', .15), ('mouth/mouth-lowerlip-volume-incr', .25), ('mouth/mouth-angles-up', .35)], lr=[('eyes/@-eye-scale-incr', .95), ('cheek/@-cheek-bones-incr', .35)])))
def neide(T):  # does the sums her husband forgets
    T.skin(legs=T.Y(.34), forearm=.13, neck=T.J('neck01')[1] - .04); T.sweater('dress', True, .03, .011, 50, False, T.J('neck01')[1] + .005); T.skirt(T.Y(.28), T.Y(1.02), 'dress', .19, 2.1, .010, .007); T.sash(T.Y(1.015), 'leather', .016); T.shoes('pump'); T.face(1.0); T.hair('coque'); T.spectacles(.0205)

@person('bia', spec=dict(lowres=True, legmat='skin', **shape('female', dict(caucasian=.62, african=.24, asian=.14), .0, extra=[('minheight', .10), ('head/head-round', .30), ('nose/nose-point-up', .35), ('nose/nose-scale-depth-decr', .15), ('mouth/mouth-angles-up', .5), ('mouth/mouth-lowerlip-volume-incr', .3), ('breast/female-young-averagemuscle-averageweight-mincup-averagefirmness', .5)], lr=[('eyes/@-eye-scale-incr', 1.0), ('cheek/@-cheek-volume-incr', .4)])))
def bia(T):  # Alcides's daughter: helps at the shop, would rather be at the pier
    T.skin(legs=T.Y(.50), forearm=.215, neck=T.J('neck01')[1] - .05); T.sweater('shirt', True, -.004, .009, 30, False, T.J('neck01')[1] + .005); T.skirt(T.Y(.42), T.Y(1.02), 'skirt', .20, 2.2, .010, .007); T.sash(T.Y(1.015), 'leather', .014); T.shoes('pump'); T.face(.9); T.hair('rabo')

@person('tiao', spec=dict(lowres=True, **shape('male', dict(african=.80, caucasian=.15, asian=.05), .36, muscle='maxmuscle', extra=[('head/head-square', .35), ('chin/chin-prominent-incr', .25), ('nose/nose-volume-incr', .3), ('mouth/mouth-lowerlip-volume-incr', .3), ('mouth/mouth-angles-up', .25)], lr=[('eyes/@-eye-scale-incr', .9), ('cheek/@-cheek-bones-incr', .4)])))
def tiao(T):  # the smith
    T.skin(); T.shirt(); T.trousers(long=True); T.coat(hem=.70, gap=(.090, .050, .020, .010, .020, .040), mat='vest', trim='vest', name='vest', ease=.016, chains=False, lapel=None, buttons=((1.02, .06),), pockets=False, belt=False, collar=False, sleeves=False, both=False, slim=.92); T.sleeves('shirt', 'shirt', 'roll'); apron(T, 'leather', .99, .44, 1.0); T.shoes(); T.face(1.7, False, .001, 1.15); T.hair('crop')

@person('lurdes', spec=dict(lowres=True, legmat='skin', **shape('female', dict(caucasian=.50, asian=.30, african=.20), .74, weight=dict(averageweight=.25, maxweight=.75), extra=[('minheight', .20), ('head/head-round', .40), ('nose/nose-volume-incr', .25), ('mouth/mouth-angles-up', .5), ('neck/neck-double-incr', .4)], lr=[('eyes/@-eye-scale-incr', .95), ('eyes/@-eye-bag-incr', .4), ('cheek/@-cheek-volume-incr', .7)])))
def lurdes(T):  # nobody leaves her table hungry
    T.skin(legs=T.Y(.30), forearm=.12, neck=T.J('neck01')[1] - .03); T.sweater('dress', True, .03, .012, 50, False, T.J('neck01')[1] + .012); T.skirt(T.Y(.25), T.Y(1.02), 'dress', .17, 2.0, .010, .008); T.sash(T.Y(1.015), 'dress', .018); apron(T, 'skirt', 1.0, .40, 1.0); T.shoes('pump'); T.face(1.0); T.hair('bun')

@person('chico', spec=dict(lowres=True, **shape('male', dict(african=.40, caucasian=.40, asian=.20), .72, weight=dict(averageweight=.6, minweight=.4), extra=[('head/head-rectangular', .30), ('nose/nose-hump-incr', .25), ('nose/nose-scale-vert-incr', .2), ('mouth/mouth-angles-up', .3)], lr=[('eyes/@-eye-scale-incr', .85), ('eyes/@-eye-bag-incr', .5), ('cheek/@-cheek-bones-incr', .5), ('ears/@-ear-scale-incr', .5)])))
def chico(T):  # fisherman, up before the birds
    T.skin(); T.sweater('sweater', True, -.004, .010, 26, False, T.J('neck01')[1] + .025); T.trousers(long=True, belt=False); T.boots(); T.face(1.5, False, .001, 1.2); T.whiskers('walrus'); T.hair('sides'); flatcap(T)

@person('juca', spec=dict(lowres=True, **KID('male', dict(african=.65, caucasian=.20, asian=.15))))
def juca(T):  # Zefa's grandson
    T.skin(); T.sweater('sweater', True, -.004, .008, 24, False, T.J('neck01')[1] + .020); T.trousers(long=True, belt=False); T.shoes(); T.face(.8, False, .0, .9); T.hair('crop')

@person('olavo', spec=dict(lowres=True, **shape('male', dict(asian=.40, caucasian=.45, african=.15), .60, weight=dict(averageweight=.5, maxweight=.5), extra=[('head/head-square', .30), ('chin/chin-prominent-incr', .2), ('nose/nose-volume-incr', .25), ('mouth/mouth-angles-up', .2)], lr=[('eyes/@-eye-scale-incr', .85), ('eyes/@-eye-bag-incr', .4), ('cheek/@-cheek-bones-incr', .4)])))
def olavo(T):  # cattle man, Nina's father
    T.skin(); T.shirt(); T.trousers(long=True); T.sleeves('shirt', 'shirt', 'roll'); T.boots(); T.face(1.6, False, .001, 1.2); T.whiskers('thick'); T.hair('sides'); straw(T, .105, 'felt', .090, (-3, 3), .012)
