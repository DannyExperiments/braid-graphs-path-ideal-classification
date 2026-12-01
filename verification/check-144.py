from itertools import product

def braid_class(w, edges):
    todo=[w]; seen={w}; indices=set()
    for a in todo:
        for j in range(len(a)-2):
            x,y,z=a[j:j+3]
            if x==z and frozenset((x,y)) in edges:
                b=a[:j]+(y,x,y)+a[j+3:]
                indices.add(j)
                if b not in seen:
                    seen.add(b);todo.append(b)
    return seen, indices

def reduced(w, rank, edges):
    for k,s in enumerate(w):
        v=[int(j==s) for j in range(rank)]
        for t in reversed(w[:k]):
            v[t]=-v[t]+sum(v[z] for z in range(rank) if frozenset((z,t)) in edges)
        assert max(v)>0 and min(v)>=0

orientations=0; checked=0
for r in range(1,10):
    for fs in product((0,1),repeat=r-1):
        e={frozenset((0,1))}; lab=[(0,1)];w=(0,1,0)
        for i,f in enumerate(fs):
            t=lab[i][f];u=i+2
            w=min(a for a in braid_class(w,e)[0] if a[-1]==t)+(u,t)
            e.add(frozenset((t,u)))
            lab.append((t,u) if 1-f==0 else (u,t))
        reduced(w,r+1,e)
        words, ix=braid_class(w,e)
        assert ix==set(range(0,2*r,2))
        sig={tuple(lab[i].index(a[2*i+1]) for i in range(r)):a for a in words}
        want={b for b in product((0,1),repeat=r)
              if all((b[i],b[i+1])!=(f,1-f) for i,f in enumerate(fs))}
        assert set(sig)==want and len(words)==len(sig)
        for b,a in sig.items():
            for i in range(r):
                c=b[:i]+(1-b[i],)+b[i+1:]
                x,y,z=a[2*i:2*i+3]
                move=x==z and frozenset((x,y)) in e
                assert move==(c in want)
                if move:
                    assert sig[c]==a[:2*i]+(y,x,y)+a[2*i+3:]
                checked+=1
        orientations+=1
print('PASS:',orientations,'oriented paths; ',checked,'signature/flip checks')
