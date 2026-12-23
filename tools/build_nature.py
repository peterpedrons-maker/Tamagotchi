"""Builds public/nature/atlas.webp and atlas_n.webp (vegetation, see src/game/nature.ts).

Sources: CC0 Poly Haven models (.blend, 1k) in MODELS/<name>/<name>.blend: fir_tree_01,
pine_tree_01, tree_small_02, island_tree_01, shrub_01, shrub_02, shrub_04, searsia_lucida,
fern_02, grass_medium_02. Maple, ginkgo, cherry, bamboo, rice, susuki and flowers are modelled here.
Needs `pip install bpy numpy pillow`.

  1. python tools/build_nature.py clusters MODELS WORK [names|all]   Blender renders -> WORK/clusters
  2. python tools/build_nature.py atlas MODELS WORK [public/nature]  packs the atlases
  3. impostors: render every card tree of nature.ts unlit into WORK/imp/<plant>.png with the
     browser snippet below, then run step 2 again.

w.imp = (n: string) => { const p = plant(n as any); const f = impostorFrame(p.geo); const s = new THREE.Scene(); const tall = f.height > 2.2 * f.half || n.startsWith('cedar') || n==='bamboo1';
  const m = new THREE.MeshBasicMaterial({ map: (p.mat as any).map, alphaTest: .5, vertexColors: true, side: THREE.DoubleSide }); s.add(new THREE.Mesh(p.geo, m)); const cm = new THREE.OrthographicCamera(-f.half, f.half, f.height, 0, .1, 200); cm.position.set(0, 0, 60); r.setPixelRatio(1); r.setSize(tall ? 512 : 1024, tall ? 2048 : 1024); r.setClearColor(0, 0); const tm = r.toneMapping; r.toneMapping = THREE.NoToneMapping; r.render(s, cm); r.toneMapping = tm; return r.domElement.toDataURL(); };
"""
import os,sys
if len(sys.argv)<4 or sys.argv[1] not in("clusters","atlas"): sys.exit(__doc__)
M=sys.argv[2].rstrip("/"); W=sys.argv[3].rstrip("/")+"/"
os.makedirs(W+"clusters",exist_ok=True)

if sys.argv[1]=="clusters":
    import bpy,math,random,os,sys
    from mathutils import Vector,Matrix,Euler
    def reset(res=(1024,1024),samples=24):
        bpy.ops.wm.read_factory_settings(use_empty=True)
        s=bpy.context.scene; s.render.engine='CYCLES'; s.cycles.samples=samples; s.cycles.use_denoising=False; s.cycles.device='CPU'
        s.render.threads_mode='FIXED'; s.render.threads=2; s.render.film_transparent=True
        s.render.resolution_x,s.render.resolution_y=res; s.view_settings.view_transform='Standard'
        s.cycles.transparent_max_bounces=24; s.cycles.max_bounces=6
        w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(1,1,1,1); w.node_tree.nodes['Background'].inputs[1].default_value=1.0
        s.render.image_settings.file_format='PNG'; s.render.image_settings.color_mode='RGBA'
        return s
    def load(k,names):
        with bpy.data.libraries.load(f'{M}/{k}/{k}.blend',link=False) as (a,b):
            b.objects=[n for n in a.objects if n in names]
        return {o.name.split('.')[0]:o for o in b.objects}
    def flat(o):
        """evaluated mesh of an object, transform cleared, as a plain mesh"""
        c=bpy.context.scene.collection
        if o.name not in c.objects: c.objects.link(o)
        o.matrix_world=Matrix.Identity(4); o.hide_render=False; o.hide_viewport=False
        bpy.context.view_layer.update()
        # realise geometry-node instances
        return o
    def cam(size,loc=(0,0,10),rot=(0,0,0)):
        d=bpy.data.cameras.new('c'); d.type='ORTHO'; d.ortho_scale=size; d.clip_end=1000; o=bpy.data.objects.new('c',d); o.location=loc; o.rotation_euler=rot
        bpy.context.scene.collection.objects.link(o); bpy.context.scene.camera=o; return o
    def render(p): bpy.context.scene.render.filepath=p; bpy.ops.render.render(write_still=True)
    def show(o,loc,rot=(0,0,0),s=1.0):
        c=bpy.context.scene.collection
        n=o.copy(); n.hide_render=False; n.hide_viewport=False; n.matrix_world=Matrix.LocRotScale(Vector(loc),Euler(rot),Vector((s,s,s))); c.objects.link(n); return n
    R=random.Random(7); OUT=W+'clusters/'
    U=R.uniform
    def lin(h): 
        c=[int(h[i:i+2],16)/255 for i in(0,2,4)]; return [((x+.055)/1.055)**2.4 if x>.04 else x/12.92 for x in c]+[1]
    def leafmat(cols,name='l',trans=.35):
        m=bpy.data.materials.new(name); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear()
        oi=nt.nodes.new('ShaderNodeObjectInfo'); cr=nt.nodes.new('ShaderNodeValToRGB'); cr.color_ramp.interpolation='LINEAR'
        cols=cols if len(cols)>1 else cols*2
        e=cr.color_ramp.elements
        while len(e)<len(cols): e.new(.5)
        for i,c in enumerate(cols): e[i].position=i/(len(cols)-1); e[i].color=lin(c)
        nt.links.new(oi.outputs['Random'],cr.inputs[0])
        d=nt.nodes.new('ShaderNodeBsdfDiffuse'); t=nt.nodes.new('ShaderNodeBsdfTranslucent'); mx=nt.nodes.new('ShaderNodeMixShader'); mx.inputs[0].default_value=trans; o=nt.nodes.new('ShaderNodeOutputMaterial')
        for n in(d,t): nt.links.new(cr.outputs[0],n.inputs[0])
        nt.links.new(d.outputs[0],mx.inputs[1]); nt.links.new(t.outputs[0],mx.inputs[2]); nt.links.new(mx.outputs[0],o.inputs[0]); return m
    def mesh(name,v,f,mat):
        me=bpy.data.meshes.new(name); me.from_pydata(v,[],f); me.materials.append(mat); o=bpy.data.objects.new(name,me); return o
    def poly(outline,mat,bend=.15,name='leaf'):
        """fan mesh of an outline (x,y), curled a little"""
        v=[(0,sum(p[1] for p in outline)/len(outline),0)]+[(x,y,-bend*(x*x+ (y-.5)**2*.6)) for x,y in outline]; n=len(outline)
        return mesh(name,v,[(0,i+1,(i+1)%n+1) for i in range(n)],mat)
    def ribbon(L,w,droop,mat,seg=8,lean=0,name='blade'):
        v=[];f=[]
        for i in range(seg+1):
            t=i/seg; ww=w*(1-t**2.2)*(.55+.45*min(1,t*6)); y=L*(t-droop*.45*t**3); x=lean*L*t*t; z=-0; x2=droop*L*.6*t**2.2
            v+=[(x+x2-ww/2,y,.02*math.sin(t*3)),(x+x2+ww/2,y,.02*math.sin(t*3)+ww*.35)]
            if i: k=2*i; f.append((k-2,k-1,k+1,k))
        return mesh(name,v,f,mat)
    def stick(a,b,r,mat):
        a,b=Vector(a),Vector(b); d=b-a; L=d.length
        n=6; v=[];f=[]
        for z,rr in((0,r),(L,r*.6)): v+=[(rr*math.cos(6.283*i/n),rr*math.sin(6.283*i/n),z) for i in range(n)]
        f=[(i,(i+1)%n,(i+1)%n+n,i+n) for i in range(n)]
        o=mesh('st',v,f,mat); o.matrix_world=Matrix.Translation(a)@d.to_track_quat('Z','Y').to_matrix().to_4x4(); bpy.context.scene.collection.objects.link(o); return o
    def put(o,loc,rz=0,tx=0,ty=0,s=1):
        n=o.copy(); n.hide_render=False; n.hide_viewport=False
        n.matrix_world=Matrix.Translation(loc)@Matrix.Rotation(rz,4,'Z')@Matrix.Rotation(tx,4,'X')@Matrix.Rotation(ty,4,'Y')@Matrix.Scale(s,4)
        bpy.context.scene.collection.objects.link(n); return n
    def norm(o): return 1/max(o.dimensions[0],o.dimensions[1],o.dimensions[2],1e-3)
    def nrmmat():
        m=bpy.data.materials.new('N'); m.use_nodes=True; nt=m.node_tree; nt.nodes.clear()
        g=nt.nodes.new('ShaderNodeNewGeometry'); vt=nt.nodes.new('ShaderNodeVectorTransform'); vt.vector_type='NORMAL'; vt.convert_from='WORLD'; vt.convert_to='CAMERA'
        ma=nt.nodes.new('ShaderNodeVectorMath'); ma.operation='MULTIPLY_ADD'; ma.inputs[1].default_value=(.5,.5,-.5); ma.inputs[2].default_value=(.5,.5,.5)
        e=nt.nodes.new('ShaderNodeEmission'); o=nt.nodes.new('ShaderNodeOutputMaterial')
        nt.links.new(g.outputs['Normal'],vt.inputs[0]); nt.links.new(vt.outputs[0],ma.inputs[0]); nt.links.new(ma.outputs[0],e.inputs[0]); nt.links.new(e.outputs[0],o.inputs[0]); return m
    def shoot(name,size=1.1,center=(0,0),side=False,res=1024,sp=20):
        s=bpy.context.scene; s.render.resolution_x=s.render.resolution_y=res; s.cycles.samples=sp
        if side: cam(size,(center[0],-20,center[1]),(math.pi/2,0,0))
        else: cam(size,(center[0],center[1],20))
        render(OUT+name+'.png')
        s.view_settings.view_transform='Raw'; bpy.context.view_layer.material_override=nrmmat(); s.cycles.samples=8; s.render.resolution_x=s.render.resolution_y=512
        render(OUT+name+'_n.png')
        s.view_settings.view_transform='Standard'; bpy.context.view_layer.material_override=None
    def spray(objs,n,s0,s1,rmax=.36,flat=.18,up=.0,aim=.8,tilt=.5):
        """copies laid out in a lens-shaped cluster, pointing away from the stem at the bottom centre"""
        for i in range(n):
            a=U(0,6.283); r=rmax*math.sqrt((i+.5)/n); p=Vector((r*math.cos(a),r*math.sin(a),flat*(1-(r/rmax)**2)*U(.1,1)-r*.1))
            rz=(a-math.pi/2)*aim+U(-.55,.55) if r>.08 else U(-3,3)
            if up: rz=math.atan2(math.sin(rz),math.cos(rz))*(1-up)
            o=R.choice(objs); s=U(s0,s1)*norm(o)
            put(o,p-Vector((math.sin(-rz),math.cos(rz),0))*s0*.45,rz,U(-tilt,tilt)+.15,U(-tilt,tilt),s)
    want=(sys.argv[4] if len(sys.argv)>4 else 'all').split(',')
    def job(n):
        if n in want or 'all' in want: reset(samples=20); print('JOB',n,flush=True); return True
    if job('sugi1'):
        d=load('fir_tree_01',[f'fir_tree_01_twig_main_{c}' for c in 'abc']+['fir_tree_01_twig_tip_b','fir_tree_01_twig_tip_d']); spray(list(d.values()),150,.13,.21,.42,.26,tilt=.8); shoot('sugi1')
    if job('pine1'):
        d=load('pine_tree_01',[f'pine_tree_01_twig_{c}_LOD1' for c in 'abcfg']); spray(list(d.values()),120,.15,.22,.41,.25,up=.35,tilt=.7); shoot('pine1')
    if job('broadA'):
        d=load('tree_small_02',[f'tree_small_02_leaves_{c}_LOD0' for c in 'abcd']); spray(list(d.values()),105,.14,.22,.41,.28,tilt=.9); shoot('broadA')
    if job('broadB'):
        d=load('island_tree_01',[f'island_tree_01_leaves_{c}_LOD0' for c in 'abc']); d.update(load('shrub_04',['shrub_04_d_LOD1','shrub_04_b_LOD1'])); spray([v for k,v in d.items() if 'island' in k],120,.15,.22,.41,.3,tilt=.9); shoot('broadB')
    tw=lambda c='4a3a30': leafmat([c],'tw',0)
    def twigs(mat,n=9,L=.42,r=.006,sub=4):
        tips=[]
        for i in range(n):
            a=6.283*i/n+U(-.25,.25); l=L*U(.7,1); p=Vector((0,0,.0)); z=U(0,.16); q=Vector((math.cos(a)*l,math.sin(a)*l,z)); stick(p,q,r,mat)
            for k in range(sub):
                t=U(.25,1); b=p.lerp(q,t); aa=a+U(-1.1,1.1); e=b+Vector((math.cos(aa),math.sin(aa),U(-.3,.6)))*U(.06,.13); stick(b,e,r*.5,mat); tips.append((b,e))
            tips.append((p.lerp(q,.6),q))
        for i in range(int(n*1.3)):
            a=U(0,6.283); r=U(.0,.2); b=Vector((math.cos(a)*r,math.sin(a)*r,U(.05,.2))); aa=U(0,6.283); e=b+Vector((math.cos(aa),math.sin(aa),.2))*U(.06,.13); stick(b,e,r*.0+.003,mat); tips.append((b,e)); tips.append((b,e))
        return tips
    if job('maple'):
        def out(l):
            pts=[]
            for k in range(7):
                a=math.radians([-128,-88,-45,0,45,88,128][k]); L=[.32,.62,.86,1,.86,.62,.32][k]
                pts.append((a-.16,L*.62)); pts.append((a,L)); pts.append((a+.16,L*.62)); 
                if k<6: pts.append((a+.36,.26))
            return [(math.sin(a)*r*.5,math.cos(a)*r*.5+.2) for a,r in pts]+[(0,0)]
        m=leafmat(['7a1408','b5260e','d2431a','e06a22','c23012','a01c0c'])
        lf=[poly(out(0),m,b) for b in(.2,.5,-.3)]
        for a,b in twigs(tw(),11,.42,.005,6):
            for k in range(9): p=a.lerp(b,U(.1,1.25)); put(R.choice(lf),p+Vector((U(-.035,.035),U(-.035,.035),U(-.03,.05))),U(0,6.3),U(-.7,.7),U(-.7,.7),U(.055,.085))
        shoot('maple')
    if job('ginkgo'):
        o=[(0,0)]+[(math.sin(a)*(.55+.03*math.sin(a*19)),.25+math.cos(a)*(.55+.03*math.sin(a*19))-(.18 if abs(a)<.05 else 0)) for a in [x*.1-1.1 for x in range(23)]]
        m=leafmat(['c98f10','e3b01c','efc637','d9a51a','c7b030']); lf=[poly(o,m,b) for b in(.2,.6,-.4)]
        for a,b in twigs(tw(),11,.42,.005,6):
            for k in range(9): p=a.lerp(b,U(.1,1.2)); put(R.choice(lf),p+Vector((U(-.035,.035),U(-.035,.035),U(-.03,.05))),U(0,6.3),U(-.8,.8),U(-.8,.8),U(.05,.075))
        shoot('ginkgo')
    for nm,cols,gr in(('sakuraA',['f7dbe3','fae6ec','fcf0f3','f8dfe7','fefafb'],0),('sakuraB',['f3cad7','f8dce5','fbe9ee','f6d3de','fae4eb'],1)):
        if job(nm):
            m=leafmat(cols,trans=.3); mc=leafmat(['c9506e','b8895a'],trans=0); mg=leafmat(['8a7a3c','7a5a34','93853f'])
            v=[(0,0,0)];f=[]
            for k in range(5):
                a=6.283*k/5; 
                pts=[(-.34,.28),(-.42,.62),(-.2,.95),(0,.84),(.2,.95),(.42,.62),(.34,.28)]; b0=len(v)
                for x,y in pts: v.append((x*math.cos(a)-y*math.sin(a),x*math.sin(a)+y*math.cos(a),.22*y*y+(.05 if k%2 else 0)))
                f+=[(0,b0+i,b0+i+1) for i in range(6)]
            fl=mesh('fl',v,f,m); ct=mesh('ct',[(.16*math.cos(6.283*i/6),.16*math.sin(6.283*i/6),.1) for i in range(6)],[tuple(range(6))],mc)
            lf=ribbon(1,.35,.1,mg,4)
            for a,b in twigs(tw('3a2a28'),12,.40,.006,7):
                for k in range(3 if gr==0 else 4):
                    c=a.lerp(b,U(.15,1.15)); 
                    for j in range(6):   # an umbel of blossoms
                        dr=Vector((U(-1,1),U(-1,1),U(-.1,1))).normalized(); p=c+dr*.03; q=dr.to_track_quat('Z','Y').to_matrix().to_4x4(); s=U(.018,.025)
                        for o in(fl,ct):
                            n=o.copy(); n.matrix_world=Matrix.Translation(p)@q@Matrix.Rotation(U(0,6),4,'Z')@Matrix.Scale(s,4); bpy.context.scene.collection.objects.link(n)
                if gr and U(0,1)<.35: put(lf,b,U(0,6),U(-.5,.5),0,U(.03,.05))
            shoot(nm)
    if job('bamboo'):
        m=leafmat(['4f7a1e','6d9428','86a838','5d8526','a3b04a']); lv=[ribbon(1,.13,d,m,7,l) for d,l in((.1,0),(.3,.1),(.25,-.2),(-.2,.1))]
        mt=tw('7d8a3a')
        for i in range(95):
            a=U(0,6.283); q=.4*math.sqrt(U(0,1)); p=Vector((math.cos(a)*q,math.sin(a)*q+.06,U(-.1,.15))); aim=U(-.75,.75)
            e=p+Vector((math.sin(aim)*.09,.05-.09*abs(aim),0)); stick(p+Vector((-math.sin(aim)*.12,.0,-.02)),e,.0025,mt)
            for k in range(R.choice((4,5,6))): put(R.choice(lv),e,math.pi-aim*.9+U(-.65,.65),U(-.4,.4),U(-.9,.9),U(.11,.19))
        shoot('bamboo')

    # ---- things seen from the side: base at the bottom edge of the frame -------------
    def place(o,x,y,z,rz,s,tx=0,ty=0):
        n=o.copy(); n.hide_render=False; n.hide_viewport=False
        n.matrix_world=Matrix.Translation((x,y,z))@Matrix.Rotation(tx,4,'X')@Matrix.Rotation(ty,4,'Y')@Matrix.Rotation(rz,4,'Z')@Matrix.Scale(s,4); bpy.context.scene.collection.objects.link(n); return n
    def dome(objs,n,size,rx,h,zb=0.0,j=.15):
        """a leafy mound: sprigs pointing outward from the middle of the base"""
        for i in range(n):
            a=U(0,6.283); el=math.asin(U(0,1)**.8); k=U(.35,1)
            d=Vector((math.cos(a)*math.cos(el)*rx,math.sin(a)*math.cos(el)*rx,math.sin(el)*h))
            o=R.choice(objs); s=U(.75,1.15)*size*norm(o); p=d*k; p.z+=zb
            q=(d.normalized()+Vector((U(-j,j),U(-j,j),.25))).to_track_quat('Y','Z').to_matrix().to_4x4()
            c=o.copy(); c.hide_render=False; c.hide_viewport=False; c.matrix_world=Matrix.Translation(p-d.normalized()*size*.5)@q@o['fix']@Matrix.Scale(s,4); bpy.context.scene.collection.objects.link(c)
    def fixes(d,z):
        for o in d.values(): o['fix']=0
    Z2Y=Matrix.Rotation(-math.pi/2,4,'X')
    def dome2(objs,n,size,rx,h,zup,j=.15,inner=.35):
        for i in range(n):
            a=U(0,6.283); el=math.asin(U(0,1)**.9); k=U(inner,1)
            d=Vector((math.cos(a)*math.cos(el)*rx,math.sin(a)*math.cos(el)*rx,math.sin(el)*h)); o=R.choice(objs); s=U(.75,1.15)*size*norm(o)
            dn=(d.normalized()+Vector((U(-j,j),U(-j,j),U(0,.4)))).normalized(); q=dn.to_track_quat('Y','Z').to_matrix().to_4x4()@Matrix.Rotation(U(-1,1),4,'Y')
            m=Matrix.Translation(d*k-dn*size*.55)@q@(Z2Y if zup else Matrix.Identity(4))@Matrix.Scale(s,4)
            c=o.copy(); c.hide_render=False; c.hide_viewport=False; c.matrix_world=m; bpy.context.scene.collection.objects.link(c)
    def side(name): shoot(name,1.0,(0,.5),True,768,20)
    if job('shrub1'):
        d=load('tree_small_02',[f'tree_small_02_leaves_{c}_LOD0' for c in 'abc']); dome2(list(d.values()),150,.24,.36,.78,False); side('shrub1')
    if job('shrub2'):
        d=load('shrub_04',[f'shrub_04_{c}_LOD1' for c in 'abcd']); dome2(list(d.values()),46,.42,.32,.62,True); side('shrub2')
    if job('shrub3'):
        d=load('searsia_lucida',[f'searsia_lucida_{c}_LOD1' for c in 'abc']); f=load('fern_02',['fern_02_a','fern_02_c'])
        dome2(list(d.values()),12,.75,.22,.5,True,.1,.5)
        for i in range(7): o=R.choice(list(f.values())); place(o,U(-.3,.3),U(-.25,.1),0,U(0,6),.55*norm(o))
        side('shrub3')
    if job('grass1'):
        d=load('grass_medium_02',[f'grass_medium_02_{c}' for c in 'cde']); 
        for i in range(34): o=R.choice(list(d.values())); place(o,U(-.3,.3),U(-.12,.12),-.01,U(0,6),U(.6,1.05)*o.dimensions.z**0*.9*norm(o)*.95)
        m=leafmat(['5c7a2a','6f8f35','8a9d48','a59a5c'])
        for i in range(130): b=ribbon(1,.022,U(.2,1),m,6); place(b,U(-.36,.36),U(-.1,.1),0,U(-.5,.5)+(math.pi if U(0,1)<.5 else 0),U(.35,.85),0,0).matrix_world@=Matrix.Rotation(math.pi/2,4,'X')
        side('grass1')
    if job('grass2'):
        m=leafmat(['4f7528','65892f','7f9f3f','96a653','b3a468'])
        for i in range(260): b=ribbon(1,.02,U(.1,.9),m,6); place(b,U(-.4,.4),U(-.1,.1),0,U(-.5,.5)+(math.pi if U(0,1)<.5 else 0),U(.25,.7)).matrix_world@=Matrix.Rotation(math.pi/2,4,'X')
        d=load('fern_02',['fern_02_a']); w=load('shrub_01',['shrub_01_a_LOD1','shrub_01_c_LOD1'])
        for i in range(7): o=R.choice(list(w.values())); place(o,U(-.33,.33),U(-.05,.05),0,U(0,6),U(.4,.6)*norm(o))
        side('grass2')
    if job('rice'):
        m=leafmat(['6f9a35','86ad42','9dbb50','b3c25e'])
        for c in(-.36,-.12,.12,.36):
            for i in range(75): b=ribbon(1,.016,U(.05,.75),m,6); place(b,c+U(-.05,.05),U(-.1,.1),0,U(-.7,.7)+(math.pi if U(0,1)<.5 else 0),U(.55,.98)).matrix_world@=Matrix.Rotation(math.pi/2,4,'X')
        side('rice')
    if job('susuki'):
        m=leafmat(['7f8a42','99994f','b3a562','c0ad72']); st=leafmat(['b09a5c','c2ad70']); pl=leafmat(['e6d9bd','f3ead6','d9c8a4'],trans=.5)
        for i in range(150): b=ribbon(1,.014,U(.3,1.1),m,8); place(b,U(-.1,.1),U(-.08,.08),0,U(-.9,.9)+(math.pi if U(0,1)<.5 else 0),U(.4,.72)).matrix_world@=Matrix.Rotation(math.pi/2,4,'X')
        hair=ribbon(1,.05,.5,pl,4)
        for i in range(13):
            x0=U(-.08,.08); l=U(-.28,.28); h=U(.72,.95); y=U(-.06,.06); a=Vector((x0,y,0)); b=Vector((x0+l*.7,y,h*.78)); stick(a,b,.0035,st)
            for k in range(110):
                t=U(0,1); c=b+Vector((l*.5*t+l*.4*t*t,0,(h*.24)*t-.05*t*t)); q=Matrix.Rotation(math.pi/2,4,'X')@Matrix.Rotation(-l*1.4+U(-.45,.45)-(.5 if l>0 else -.5)*t,4,'Z')
                n=hair.copy(); n.matrix_world=Matrix.Translation(c+Vector((U(-.006,.006),U(-.01,.01),0)))@q@Matrix.Scale(U(.05,.1),4); bpy.context.scene.collection.objects.link(n)
        side('susuki')
    if job('flowers1'):
        m=leafmat(['4f7528','65892f','7f9f3f'])
        for i in range(170): b=ribbon(1,.024,U(.1,.9),m,6); place(b,U(-.4,.4),U(-.1,.1),0,U(-.5,.5)+(math.pi if U(0,1)<.5 else 0),U(.2,.5)).matrix_world@=Matrix.Rotation(math.pi/2,4,'X')
        cm=leafmat(['e8b820','d79a18'],trans=0)
        for cols,w in((['ffffff','f3f0f5'],.5),(['f2a6c8','e47fb0','f7c6dc'],.5),(['f6d33a','f0c020'],.4)):
            pm=leafmat(cols); v=[];f=[]
            for k in range(8):
                a=6.283*k/8; b0=len(v); pts=[(-.08,.15),(-.24,.8),(0,1),(.24,.8),(.08,.15)]
                for x,y in pts: v.append((x*math.cos(a)-y*math.sin(a),x*math.sin(a)+y*math.cos(a),.12*y))
                f.append(tuple(range(b0,b0+5)))
            fl=mesh('cos',v,f,pm); ct=mesh('ct',[(.2*math.cos(6.283*i/8),.2*math.sin(6.283*i/8),.08) for i in range(8)],[tuple(range(8))],cm)
            for i in range(9):
                x=U(-.42,.42); y=U(-.1,.05); h=U(.45,.9); p=Vector((x+U(-.05,.05),y,h)); stick(Vector((x,y,0)),p,.003,m); dr=Vector((U(-.7,.7),-1,U(.1,.9))); q=dr.to_track_quat('Z','Y').to_matrix().to_4x4()
                for o in(fl,ct): n=o.copy(); n.matrix_world=Matrix.Translation(p)@q@Matrix.Scale(U(.034,.046),4); bpy.context.scene.collection.objects.link(n)
        side('flowers1')
    if job('leafwall'):
        m=leafmat(['34561c','44691f','557d28','6b9132','86a53e']); o=[(0,0),(.16,.2),(.2,.5),(.12,.8),(0,1),(-.12,.8),(-.2,.5),(-.16,.2)]; lf=[poly(o,m,b) for b in(.2,.6)]
        for i in range(2600):
            x,y=U(-.5,.5),U(-.5,.5); z=U(-.1,.08); s=U(.05,.085); r=U(0,6.3); tx=U(-.7,.7); ty=U(-.7,.7); l=R.choice(lf)
            for dx in(-1,0,1):
                for dy in(-1,0,1):
                    if abs(x+dx)<.6 and abs(y+dy)<.6: put(l,(x+dx,y+dy,z),r,tx,ty,s)
        base=mesh('b',[(-1,-1,-.12),(1,-1,-.12),(1,1,-.12),(-1,1,-.12)],[(0,1,2,3)],leafmat(['1c2e10'],trans=0)); bpy.context.scene.collection.objects.link(base); shoot('leafwall',1.0)

else:
    import numpy as np
    from PIL import Image, ImageFilter
    OUT=(sys.argv[4].rstrip('/') if len(sys.argv)>4 else 'public/nature')+'/'; os.makedirs(OUT,exist_ok=True)
    N=2048
    C={}
    for i,n in enumerate(['sugi1','pine1','broadA','broadB','maple','ginkgo','sakuraA','sakuraB']): C[n]=(i%4*512,i//4*512,512,512)
    C['bamboo']=(0,1024,512,512)
    for i,n in enumerate(['cedar1','cedar2','cedar3','bamboo1']): C['far_'+n]=(512+i*128,1024,128,512)
    small=['shrub1','shrub2','shrub3','grass1','grass2','rice','susuki','flowers1','leafwall','far_pine1','far_pine2','far_broad1','far_broad2','far_broad3','far_maple1','far_maple2','far_ginkgo1','far_sakura1','far_sakura2','far_sakura3']
    slots=[(1024+x*256,1024+y*256) for y in range(2) for x in range(4)]+[(x*256,1536+y*256) for y in range(2) for x in range(8)]
    for n,s in zip(small,slots): C[n]=(*s,256,256)
    for i,n in enumerate(['bark_sugi','bark_pine','bark_sakura','bark_bamboo']): x,y=slots[len(small)+i//2]; C[n]=(x+i%2*128,y,128,256)
    def toned(a,mul=(1,1,1),sat=1,gam=1):
        c=a[...,:3]**gam*np.array(mul); l=c.mean(-1,keepdims=True); a[...,:3]=np.clip(l+(c-l)*sat,0,1); return a
    TONE={'sugi1':dict(mul=(1.16,1.2,1.0),sat=.85,gam=.84),'pine1':dict(mul=(.95,1.14,.88),sat=.85,gam=.85),'broadA':dict(mul=(.95,.98,.86),sat=.88,gam=1.1),'broadB':dict(mul=(.95,1.04,.88),sat=.85,gam=.95),
     'shrub1':dict(mul=(.95,1.05,.85),sat=1.1),'shrub2':dict(mul=(.85,1.0,.75),sat=1.15,gam=1.05),'shrub3':dict(mul=(1.05,1.2,.9),sat=1.2,gam=.88),'maple':dict(mul=(.92,1.05,1.05),sat=.78),'ginkgo':dict(mul=(.97,1,1),sat=.8),
     'bamboo':dict(sat=.8,mul=(.95,.95,.95)),'rice':dict(sat=.82),'grass1':dict(sat=.95,mul=(.98,1.05,.95)),'grass2':dict(sat=.85),'flowers1':dict(sat=.85),'leafwall':dict(sat=.72,gam=.72,mul=(.9,.9,.9))}
    def shrink(im,w,h):   # premultiplied box filter
        a=np.asarray(im.convert('RGBA')).astype(np.float32)/255; a[...,:3]*=a[...,3:]
        ch=[np.asarray(Image.fromarray(a[...,k]).resize((w,h),Image.BOX if im.width%w==0 else Image.LANCZOS)) for k in range(4)]
        a=np.stack(ch,-1); a[...,:3]/=np.maximum(a[...,3:],1e-4); return np.clip(a,0,1)
    col=np.zeros((N,N,4),np.float32); nor=np.zeros((N//2,N//2,3),np.float32)+np.array([.5,.5,1],np.float32)
    def edge(a,sides):
        h,w=a.shape[:2]; m=np.ones((h,w),np.float32); p=max(5,w//50); r=np.clip((np.arange(w)-1)/p,0,1); m*=r[None]*r[::-1][None]; r=np.clip((np.arange(h)-1)/p,0,1); m*=r[:,None]
        if sides=='all': m*=r[::-1][:,None]
        a[...,3]*=np.clip(m*1.3,0,1); return a
    def dilate(a):
        """flood the colour of covered pixels into the transparent ones (pull-push)"""
        c=a[...,:3]*a[...,3:]; w=a[...,3:].copy(); L=[(c,w)]
        while min(c.shape[:2])>1: 
            c=(c[::2,::2]+c[1::2,::2]+c[::2,1::2]+c[1::2,1::2])/4; w=(w[::2,::2]+w[1::2,::2]+w[::2,1::2]+w[1::2,1::2])/4; L.append((c,w))
        f=L[-1][0]/np.maximum(L[-1][1],1e-6)
        for c,w in L[-2::-1]:
            up=f.repeat(2,0).repeat(2,1); k=np.clip(w*4,0,1); f=up*(1-k)+c/np.maximum(w,1e-6)*k
        a[...,:3]=f; return a
    def put(n,a,nm=None):
        x,y,w,h=C[n]; a[...,3]=np.where(a[...,3]<.02,0,a[...,3]); col[y:y+h,x:x+w]=dilate2(a)
        if nm is not None: nor[y//2:(y+h)//2,x//2:(x+w)//2]=nm
    def dilate2(a):
        h,w=a.shape[:2]
        if h==w: return dilate(a)
        b=np.zeros((h,h,4),np.float32); b[:,:w]=a; return dilate(b)[:,:w]
    for n in C:
        if n.startswith('far_') or n.startswith('bark_'): continue
        x,y,w,h=C[n]; a=shrink(Image.open(f'{W}clusters/{n}.png'),w,h); a=toned(a,**TONE.get(n,{}))
        # local contrast survives the mipmaps better
        l=a[...,:3]; w3=a[...,3]; q=w//24
        def blur(c): return np.asarray(Image.fromarray(np.ascontiguousarray(c)).resize((q,q),Image.BOX).resize((w,h),Image.BICUBIC))
        bw=np.maximum(blur(w3),.02)[...,None]; bl=np.stack([blur(l[...,k]*w3) for k in range(3)],-1)/bw
        if n!='leafwall': a[...,:3]=np.clip(bl+(l-bl)*1.4,0.01,1)
        if n=='leafwall': a[...,3]=1
        else: edge(a,'all' if h==512 else 'top')
        if n in('grass1','grass2','flowers1','rice'):   # no straight cut where the outer blades meet the ground
            yy=(np.arange(h)[::-1]/h)[:,None]; xx=np.abs(np.arange(w)/w-.5)[None]*2; a[...,3]*=np.clip((yy-.16*xx**3)*w/6+1,0,1)
        s=shrink(Image.open(f'{W}clusters/{n}_n.png'),w//2,h//2); v=s[...,:3]*2-1
        # soften, and fall back to flat where nothing is covered
        v=v*s[...,3:]; v[...,:2]*=.75; v[...,2]=np.abs(v[...,2])+.35*(1)+ (1-s[...,3]); v/=np.linalg.norm(v,axis=-1,keepdims=True)
        put(n,a,v*.5+.5)
    def bark(n,f,nf,crop,**t):
        im=Image.open(f).convert('RGB').crop(crop).resize((128,256),Image.LANCZOS); a=np.ones((256,128,4),np.float32); a[...,:3]=np.asarray(im)/255.; put(n,toned(a,**t))
        x,y,w,h=C[n]; nor[y//2:(y+h)//2,x//2:(x+w)//2]=np.asarray(Image.open(nf).convert('RGB').crop(crop).resize((64,128),Image.LANCZOS))/255.
    F=M+'/fir_tree_01/textures/fir_tree_01_bark_'; P=M+'/pine_tree_01/textures/pine_tree_01_bark_'
    bark('bark_sugi',F+'diff_1k.png',F+'nor_gl_1k.png',(0,0,512,1024),mul=(1.2,1.02,.88),sat=.9,gam=.85)
    bark('bark_pine',P+'diff_1k.png',P+'nor_gl_1k.png',(0,0,512,1024))
    bark('bark_sakura',F+'diff_1k.png',F+'nor_gl_1k.png',(512,0,1024,1024),mul=(.95,.86,.82),sat=.5,gam=.85)
    rng=np.random.default_rng(3); a=np.ones((256,128,4),np.float32); v=np.linspace(0,1,256)[:,None]; u=np.linspace(0,1,128)[None]
    g=.8+.2*np.cos((u-.5)*3)+rng.normal(0,.03,(1,128))+.05*np.sin(v*9); ring=np.exp(-((v-.5)/.012)**2); pale=np.exp(-((v-.53)/.02)**2)
    for k,cc in enumerate((.42,.52,.2)): a[...,k]=np.clip(cc*g*(1-.45*ring)+.18*pale,0,1)
    put('bark_bamboo',a)
    have=[]
    for n in C:
        p=f'{W}imp/{n[4:]}.png'
        if n.startswith('far_') and os.path.exists(p): x,y,w,h=C[n]; f=shrink(Image.open(p),w,h); c=f[...,3]>.4; mu=f[c][:,:3].mean(0); f[...,:3]=np.clip(mu+(f[...,:3]-mu)*1.3,.01,1); put(n,edge(f,'top')); have.append(n)
    Image.fromarray((np.clip(col,0,1)*255+.5).astype(np.uint8)).save(OUT+'atlas.webp',quality=86,alpha_quality=90,method=6,exact=True)
    Image.fromarray((np.clip(nor,0,1)*255+.5).astype(np.uint8)).save(OUT+'atlas_n.webp',quality=82,method=6)
    print({k:v for k,v in C.items()}); print(len(have),'impostors',[(f,os.path.getsize(OUT+f)//1024) for f in os.listdir(OUT)])
