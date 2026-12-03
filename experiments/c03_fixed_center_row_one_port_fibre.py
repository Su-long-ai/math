#!/usr/bin/env python3
"""C03 checkpoint 56: fixed-center-row one-port spectral fibre."""

def inv(a,p):
    return pow(a % p,-1,p)

def Lambda(c,p):
    return (2*c+1)*inv(c*(c+1),p)%p

def main():
    for p in (11,23,47,59):
        for g in range(p):
            fibres={}
            for h in range(p):
                if h==g:
                    continue
                for c in range(p):
                    if c in (0,p-1):
                        continue
                    # phase-zero c=-1/2 is deleted
                    if (2*c+1)%p==0:
                        continue
                    key=(((g-h)*c)%p,Lambda(c,p))
                    fibres[key]=fibres.get(key,0)+1
            assert max(fibres.values(),default=0)<=2
    print("C03 fixed-center-row one-port fibre regression: PASS")

if __name__=="__main__":
    main()
