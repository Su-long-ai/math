def stats(N, T):
    def R(d):
        d=abs(d)
        return max(N-d,0)
    C=sum(R(tp-t) for t in range(1,T+1) for tp in range(1,T+1))
    Cc=sum(
        R(tp-t)-R(t)*R(tp)/N
        for t in range(1,T+1) for tp in range(1,T+1)
    )
    closed = T*(T+1)*(2*T+1)/3 - (T*(T+1)/2)**2/N
    assert abs(Cc-closed) < 1e-8
    return C,Cc,Cc/C

for N,T in [(1000,10),(10000,20),(100000,50)]:
    C,Cc,ratio=stats(N,T)
    print({"N":N,"T":T,"positive":C,"centered":Cc,"ratio":ratio})
