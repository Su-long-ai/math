"""Ordinary primitive characters of a rational specialization of the sextic."""
import sympy as s
p,c=11,3
x=s.Symbol("x")
assert len({1%p,(-1)%p,c%p,(c+1)%p,(c-1)%p})==5
assert p%6==5
A=s.Poly(x*x-1,x,modulus=p)
B=s.Poly((x-c)**2-1,x,modulus=p)
D=s.Poly(x-c,x,modulus=p)
X=s.Poly(x,x,modulus=p)
P=A**3*D**4*B**2
q5=A**2*D**3*B
assert P.degree()==14 and q5.degree()==9
# Infinity: normalizer e=3, ord(x)=-3, ord(y)=-7, ord(dx)=-4.
assert [7-4-3*i for i in range(3)]==[3,0,-3]
assert [5*7-3*q5.degree()-4-3*i for i in range(3)]==[4,1,-2]
def cart(G):
    return s.Poly(sum(G.nth(i)*x**((i+1)//p-1)
                      for i in range(p-1,G.degree()+1,p)),x,modulus=p)
rows1=[];rows5=[]
for i in range(2):
    q,res=cart(X**i*P**9).div(q5)
    assert res.is_zero and q.degree()<=1
    rows1.append([q.nth(j)%p for j in range(2)])
    q=cart(X**i*q5*P)
    assert q.degree()<=1
    rows5.append([q.nth(j)%p for j in range(2)])
assert rows1==[[4,2],[2,2]]
assert rows5==[[8,1],[4,8]]
assert (s.Matrix(rows1).det()%p,s.Matrix(rows5).det()%p)==(4,5)
print("good normalized C=3, p=11; primitive Cartier blocks invertible with determinants 4 and 5")
