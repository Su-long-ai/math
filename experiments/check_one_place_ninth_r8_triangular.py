"""Triangular coefficient system for the (r,e)=(8,6) rational ninth branch.

This is a calibration, not (yet) a dimension or arithmetic conclusion.
"""
import argparse

from flint import fmpq_mpoly_ctx, fmpz_mod_mpoly_ctx


def data(prime=None, normal="beta"):
    names = ("a4","a3","a2","a1","a0","be","de","la","cr","dr","er",
             "f2","f1","f0","kr","kx","xi","inv","K")
    ctx = (fmpz_mod_mpoly_ctx.get(names,prime,"lex") if prime
           else fmpq_mpoly_ctx.get(names,"lex"))
    vars0 = dict(zip(names,ctx.gens()))
    z = ctx.from_dict({})
    one = ctx.from_dict({(0,)*len(names):1})
    be,de,la,cr,dr,er,f2,f1,f0,kr,kx,xi,K = (vars0[n] for n in
        ("be","de","la","cr","dr","er","f2","f1","f0","kr","kx","xi","K"))
    if normal=="beta":
        be=one
    elif normal=="unmixed":
        be=de=la=z
    elif normal=="crp":
        be=z
        cr=one
    elif normal=="crm":
        be=z
        cr=-one
    elif normal=="de":
        be=cr=z
        de=one
    elif normal=="none":
        be=cr=de=z
        xi=one
    elif normal=="all":
        xi=one
    else:
        raise ValueError(normal)
    A = [one,z]+[vars0[k] for k in ("a4","a3","a2","a1","a0")]+[z]*18
    R = [-3*one]+[z]*24
    U = [6*one]+[z]*24
    fs=[]
    reads={}
    subs=list(ctx.gens())
    def div(a,b):
        return a*pow(b,-1,prime) if prime else a/b
    def get(A,j):
        return A[j] if j>=0 else z
    def conv(A,B,j):
        return sum((A[i]*B[j-i] for i in range(j+1) if A[i] and B[j-i]),z) if j>=0 else z
    def cube(A,j):
        return sum((A[i]*conv(A,A,j-i) for i in range(j+1) if A[i]),z) if j>=0 else z
    def mixed(A,R,j):
        return sum((A[i]*conv(R,R,j-i) for i in range(j+1) if A[i]),z) if j>=0 else z
    def NF(j):
        return (conv(U,U,j)-36*cube(A,j)-be*conv(R,U,j-1)-de*conv(A,U,j-3)
                -la*get(U,j-9)-cr*conv(R,R,j-2)-dr*conv(A,R,j-4)-er*get(R,j-10)
                -f2*conv(A,A,j-6)-f1*get(A,j-12)-(f0 if j==18 else z))
    def SF(j):
        return (4*cube(R,j)+3*mixed(A,U,j)+xi*cube(A,j-6)
                +4*kr*get(R,j-16)+4*kx*get(A,j-18)-(4*K if j==24 else z))
    def plug(p):
        return p.compose(*subs)
    def eliminate(f,label):
        f=plug(f)
        t=f.derivative(label)
        assert t.is_constant() and t, (label,str(t))
        u=vars0[label]
        rr=-(f-t*u)
        value=div(rr,int(t.to_dict()[(0,)*len(names)]))
        subs[names.index(label)]=value
        reads[label]=value
        fs[:]=[plug(f) for f in fs]
        for arr in (R,U):
            arr[:]=[plug(x) for x in arr]
    assert not NF(0) and not SF(0)
    for j in range(1,25):
        if j<=9:
            U[j]=-div(plug(NF(j)),12)
            assert not plug(NF(j))
        elif j in (10,12,18):
            eliminate(NF(j),{10:"er",12:"f1",18:"f0"}[j])
            assert not plug(NF(j))
        elif j<=18:
            fs.append(plug(NF(j)))
        else:
            assert not plug(NF(j))
        if j<=8:
            R[j]=-div(plug(SF(j)),108)
            assert not plug(SF(j))
        elif j==9 and normal!="unmixed":
            eliminate(SF(j),"la")
        elif j in (16,18,24):
            eliminate(SF(j),{16:"kr",18:"kx",24:"K"}[j])
        else:
            fs.append(plug(SF(j)))
    if normal in ("none","all"):
        fs.append(plug(kx-kr))
    else:
        fs.append(plug(kx**3-xi*kr**3))
        fs.append(plug(xi*vars0["inv"]-one))
    fs=[q for q in fs if q]
    labels=tuple(v for v in names if any(v not in p.unused_gens() for p in fs))
    print("case",normal,"mod",prime,"variables",labels,
          "sizes",[(len(f.to_dict()),f.total_degree()) for f in fs],flush=True)
    return labels,fs,{n:plug(t) for n,t in reads.items()}


def run():
    p=argparse.ArgumentParser()
    p.add_argument("--mod",type=int)
    p.add_argument("--normal",default="beta")
    p.add_argument("--out",default="/tmp/r8-ideal.sing")
    p.add_argument("--algorithm",choices=("std","modStd","slimgb"),default="std")
    a=p.parse_args()
    names,fs,reads=data(a.mod,a.normal)
    equations=",".join(map(str,fs))
    with open(a.out,"w") as f:
        f.write(f"ring r={a.mod or 0},({','.join(names)}),dp;\n")
        f.write(f"ideal I={equations};\n")
        f.write('timer=1;\n')
        if a.algorithm=='modStd':
            f.write('LIB \"modstd.lib\"; ideal G=modStd(I,1);\n')
        else:
            f.write(f'ideal G={a.algorithm}(I);\n')
        f.write('"dimension";dim(G);"basis length";size(G);"vcount";vdim(G);\n')
        f.write('exit;\n')


if __name__=="__main__":
    run()
