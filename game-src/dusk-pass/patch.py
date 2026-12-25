import subprocess
s=open('game.src.js').read()
def R(a,b,n=1):
    global s
    assert s.count(a)>=1,a[:90]
    s=s.replace(a,b,n)
R('  function rl(i, e) {',open('cars.js').read()+open('nature.js').read()+'  function rl0(i, e) {')
R('jt = rl(An[L.car], L.paint)','jt = rl(An[L.car], L.paint, !L.tier || L.tier === "high" || L.tier === 2)')
R('Yx(), $R(), Fn.build(','await CK.load(), Yx(), $R(), Fn.build(')
R('new he(g, new lt({ vertexColors: true, fog: false, side: Bt, depthWrite: true }))','new he(g, NK.ridge(new lt({ vertexColors: true, fog: false, side: Bt, depthWrite: true }), t, n, o))')
R('let t = Kn(2024), n = this.q, s = (() => {','NK.init(); let t = Kn(2024), n = this.q, s = NK.pine(), r = NK.broad(), a = NK.bush(), s_ = (() => {')
R('return E.computeVertexNormals(), E;\n      })(), r = (() => {','return E.computeVertexNormals(), E;\n      }), r_ = (() => {')
R('return E.computeVertexNormals(), E;\n      })(), o = (() => {','return E.computeVertexNormals(), E;\n      }), o = (() => {')
R('y.computeVertexNormals(), y;\n      })(), a = (() => {','y.computeVertexNormals(), y;\n      })(), a_ = (() => {')
R('Fu(y, 1848096, 6979128), y.computeVertexNormals(), y;\n      })(), c = new Ir({ vertexColors: true });','Fu(y, 1848096, 6979128), y.computeVertexNormals(), y;\n      }), c = NK.rock(new Ir({ vertexColors: true }));')
R('let F = new Ln(S, c, b.length);','let F = new Ln(S, S.userData.m || c, b.length);')
# the first rival used to stand inside the player's car on the start grid
R('let n = [[0, -1.9], [-9, 1.9], [-9, -1.9], [-18, 1.9]]','let n = [[8, 1.9], [-9, 1.9], [-10, -1.9], [-19, 1.9]]')
# the real body has no loose door: the driver walks up and gets in behind a short camera move
R('this.drv = mm(), e.add(this.drv)','e.userData.real && (this.pivot.visible = this.open.visible = this.extra.visible = false), this.drv = mm(), e.add(this.drv)')
R('t.visible = e < ln.hide;','t.visible = e < (this.car.userData.real ? ln.reach + .25 : ln.hide);')
R('w.intensity = v ? 38 : 0','w.intensity = v ? 75 : 0')
R('ut(A, new Ir({ vertexColors: true }), ke,','A = NK.city(), ut(A, A.userData.m, ke,')
open('game.patched.js','w').write(s)
