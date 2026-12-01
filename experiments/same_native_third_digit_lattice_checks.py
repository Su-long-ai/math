"""Exact checks for the rank-three terminal normal and anchored divisor step."""


def dot(a,b):
    return sum(x*y for x,y in zip(a,b))


def det3(a,b,c):
    return (a[0]*(b[1]*c[2]-b[2]*c[1])
            - a[1]*(b[0]*c[2]-b[2]*c[0])
            + a[2]*(b[0]*c[1]-b[1]*c[0]))


def taylor_rank_three_shadow():
    r,K=1009,200
    # r^2 contacts v,d have distinct next digits, while all derivatives
    # are units with three distinct reduced row values.
    a,b=9,81
    s=(-pow(4,-1,r))%r
    t=(-a*pow(6,-1,r))%r
    w=(b*pow(6,-1,r))%r
    residues=(1,2+r*r*s,3+r*r*t,3+r*r*w)
    normal=(1,-4,-9,9)
    signs=(1,-1,-1,1)
    c=tuple(sign*3*x*x for sign,x in zip(signs,residues))
    assert (c[2]+c[3])%r**2 == 0 and (c[2]+c[3])%r**3
    assert all((v-3*bv)%r**2==0 for v,bv in zip(c,normal))
    assert all((v-3*bv-3*r*r*q)%r**3==0
               for v,bv,q in zip(c,normal,(0,1,a,b)))
    # Every congruence point in this box lies in the actual normal plane;
    # three small independent points show rank exactly 3.
    assert K*sum(map(abs,normal))<r*r
    q3=r//b
    q2=(r-q3*b)//a
    q1=r-q3*b-q2*a
    vectors=((-a,1,0),(0,-a,1),(q1,q2,q3))
    assert abs(det3(*vectors))==r
    for x,y,z in vectors:
        v=(4*x+9*y-9*z,x,y,z)
        assert max(map(abs,v))<=K and dot(normal,v)==0
        assert dot(c,v)%r**3==0


def real_divisor_and_score():
    p,r,x,u=5,11,2397,5627
    A=((4938,6716,453,2631),(98,5264,2693,999))
    D=x**3-u**3
    assert D==-164396202110
    params=[]
    for y,c,v,d in A:
        assert y**3+d**3-c**3-v**3==D
        assert all(dif%r**2==0 and dif%r**3
                   for dif in (y-x,c-u,v-d))
        assert all(dif%p==0 and dif%p**2
                   for dif in (x-u,y-v,c-d))
        assert len({3*j*j%r for j in (x,u,v)})==3 and (x*u*v)%r
        h=v-d
        normal=(1,-4,-9,9)
        B=dot(normal,(y,c,v,d))
        L=B-normal[0]*y
        R=normal[1]**3*(y**3-D)-L**3
        assert L-normal[2]*h==normal[1]*c and R%h==0
        params.append(4*(v**3-d**3)//h)
    assert 2*max(v for box in A for v in box)<r**4
    assert params[0]%r**2==params[1]%r**2 and params[0]%r**4!=params[1]%r**4


if __name__=="__main__":
    taylor_rank_three_shadow()
    real_divisor_and_score()
    print("Third-digit rank-three lattice and exact terminal divisor checks passed.")
