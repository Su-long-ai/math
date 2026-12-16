#!/usr/bin/env python3
"""Search genuine dyadic words for tagged-owner singleton carrier examples."""

from collections import defaultdict
from math import gcd, log
from functools import lru_cache


def prime_list(y):
    return [p for p in range(2,y+1) if all(p%d for d in range(2,int(p**.5)+1))]


def factors(n, primes):
    ans={}
    for p in primes:
        e=0
        while n%p==0:
            e+=1
            n//=p
        if e:
            ans[p]=e
    return ans,n



def native_paired_inverse_checks(rows):
    checked=nontrivial=0
    for sign in (-1,1):
        for h,params in rows[sign].items():
            groups=defaultdict(list)
            for x in params:
                y=sign*(h-x)
                if x!=y:
                    groups[gcd(x,y)].append((x,y))
            choices={}
            for d,books in groups.items():
                ans=next(((p,q) for p in books for q in books if len(set(p+q))==4),None)
                if ans: choices[d]=ans
            for A,P in choices.items():
                for B,Q in choices.items():
                    if gcd(A,B)!=1 or any(len(set(P[i]+Q[i]))!=4 for i in (0,1)):
                        continue
                    m=gcd(gcd(*P[0]),gcd(*P[1]))
                    n=gcd(gcd(*Q[0]),gcd(*Q[1]))
                    assert (m,n)==(A,B)
                    ha,hb=h//m,h//n
                    g=gcd(ha,hb)
                    assert abs(hb)//g==m and abs(ha)//g==n and ha*m==hb*n==h
                    assert ha%B==0 and hb%A==0
                    assert all(gcd(x//m,B)==1 for p in P for x in p)
                    assert all(gcd(x//n,A)==1 for q in Q for x in q)
                    checked+=1
                    nontrivial+=A*B>1
    assert checked>0 and nontrivial>0
    return checked,nontrivial


def experiment(T):
    y=int(log(2*T)**1.5)
    primes=prime_list(y)
    root={}
    for x in range(1,T+1):
        f,r=factors(x,primes)
        if r==1: root[x]=f
    dyad = [x for x in root if x > T//2]
    rows={1:defaultdict(list),-1:defaultdict(list)}
    entire_rows={1:defaultdict(list),-1:defaultdict(list)}
    for x in root:
        for v in root:
            entire_rows[1][x+v].append(x)
            if x!=v: entire_rows[-1][x-v].append(x)
            if min(x,v)>T//2:
                rows[1][x+v].append(x)
                if x!=v: rows[-1][x-v].append(x)

    @lru_cache(None)
    def signed_smooth_part(h):
        assert h!=0
        f,_=factors(abs(h),primes)
        return tuple((p,p**e) for p,e in f.items())

    def masks(a,b,c,d):
        ownV = [root[a],root[b],root[c],root[d]]
        allgood=[p for p,e in root[a].items() if e==1 and all(p not in f for f in ownV[1:])]
        if not allgood: return
        chart=((a,b,c,d,1),(a,c,d,b,-1),(a,d,c,b,-1))
        chart_specs=[]
        for x,xp,z,zp,sign in chart:
            h=x+sign*xp
            r=rows[sign][h]
            if len(r)<7: return
            t,u=x-z,x+z-h
            D1,D2=gcd(x,xp),gcd(z,zp)
            native=[p for p,e in signed_smooth_part(h) if all(p not in f for f in ownV)]
            strict={}
            for dtest in (t,u):
                for p,pe in signed_smooth_part(dtest):
                    if all(p not in f for f in ownV): strict[p]=max(strict.get(p,1),pe)
            owners={}
            for x0 in (x,xp):
                for z0 in (z,zp):
                    for p,pe in signed_smooth_part(gcd(x0,z0)):
                        assert h%p
                        assert p not in owners
                        owners[p]=pe
            if native or strict or owners or D1*D2>1:
                chart_specs.append((x,xp,z,zp,sign,h,r,D1,D2,native,strict,owners))
            else: return

        for ptag in allgood:
            rig=[]
            for x,xp,z,zp,sign,h,r,D1,D2,native,strict,owners in chart_specs:
                old=[v for v in entire_rows[sign][h]
                     if sorted((root[v].get(ptag,0),
                                root[sign*(h-v)].get(ptag,0))) == [0,1]]
                alternate=[v for v in old if len(set((v,sign*(h-v),x,xp)))==4]
                if not alternate: break
                def filterclass(v, strict_only=False):
                    w=sign*(h-v)
                    if not strict_only and (gcd(v,w)%D1 or gcd(v*w,D2)!=1):
                        return False
                    if any(v*w%p==0 for p in native):
                        return False
                    for p,pe in strict.items():
                        if v*w%p==0 or ((v-x)%pe and (v+x-h)%pe):
                            return False
                    for p,pe in owners.items():
                        if not strict_only and v%pe and w%pe:
                            return False
                    return True
                eligible=[v for v in old if filterclass(v)]
                record_strict=[v for v in old if filterclass(v,strict_only=True)]
                assert x in eligible
                physical_eligible={tuple(sorted((v,sign*(h-v)))) for v in eligible}
                physical_strict={tuple(sorted((v,sign*(h-v)))) for v in record_strict}
                if physical_eligible!={tuple(sorted((x,xp)))}: break
                rig.append(dict(h=h,sign=sign,row=len(r),old_carriers=len({tuple(sorted((v,sign*(h-v)))) for v in old}),
                                unlabeled_alternates=alternate[:4],
                                eligible=eligible,strict_only_eligible=record_strict,
                                physical_eligible=sorted(physical_eligible),
                                physical_strict=sorted(physical_strict),
                                full_row=len(entire_rows[sign][h]),
                                original=(x,xp,z,zp),A=D1,B=D2,
                                native_strict=native,foreign_strict=strict,owner=owners))
            if len(rig)==3:
                return {"T":T,"physical_X":2*T,"literal_y":y,
                        "primitive_word":(a,b,c,d),"p":ptag,"charts":rig,"stock":len(dyad),"full_stock":len(root)}

    best=best_strict=None
    totals=defaultdict(int)
    for h,r in rows[1].items():
        if len(r)<7: continue
        for a in r:
            b=h-a
            if a==b: continue
            for c in r:
                d=h-c
                if len({a,b,c,d})<4 or c>d or gcd(gcd(a,b),gcd(c,d))!=1:
                    continue
                z=masks(a,b,c,d)
                if z:
                    totals["three_chart_actual_witnesses"]+=1
                    rank=(min(q["row"] for q in z["charts"]),
                          min(q["old_carriers"] for q in z["charts"]),
                          sum(q["row"] for q in z["charts"]))
                    if best is None or rank>best[0]:
                        best=(rank,z)
                    if all(q['physical_strict']==q['physical_eligible'] for q in z['charts']):
                        totals['strict_only_witnesses']+=1
                        if best_strict is None or rank>best_strict[0]:
                            best_strict=(rank,z)
    return dict(T=T,y=y,stock=len(dyad),full_stock=len(root),counts=dict(totals),
                best=best,best_strict_only=best_strict,native_pairs=native_paired_inverse_checks(rows))


if __name__=='__main__':
    import json
    for T in (420,720,1000,1440,2000):
        r=experiment(T)
        if T==2000:
            fixture=r['best_strict_only'][1]
            assert fixture['primitive_word']==(1173,1445,1250,1368)
            assert fixture['p']==fixture['literal_y']==23 and fixture['full_stock']==562
            assert [(z['h'],z['row'],z['full_row'],z['old_carriers']) for z in fixture['charts']] == [
                (2618,43,91,9), (-77,44,182,33), (-195,48,185,35)]
            assert [z['physical_strict'] for z in fixture['charts']] == [
                [(1173,1445)],[(1173,1250)],[(1173,1368)]]
        print(json.dumps(r,sort_keys=True),flush=True)
