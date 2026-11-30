# Genuine distinct-class CRT hexagons at growing primes

The [six-root CRT inverse](six-root-crt-hexagon-inverse.md) extracts equal cubic sums with two cyclic matchings. The same Vandermonde rational cube class is already controlled, but cannot be forced pointwise by the matchings. The following explicit positive integer family satisfies both matchings at growing prescribed primes, has nonzero whole ordinary and square defects, and has genuinely different Vandermonde cube classes. After the forced matching factors are stripped, its nine scalar chords are pairwise primitive up to fixed constants. This is a witness of noncoverage, not a counterexample to the weighted hexagon or moment bound.

## 1. A rational cubic construction with two special matching fibers

On six signed coordinates let
\[
 B(U,V,W)=\sum_{i=1}^6\epsilon_i U_iV_iW_i,\qquad
 \epsilon=(1,1,1,-1,-1,-1),\qquad F(U)=B(U,U,U).
\]
Use the two diagonal points and one nondiagnostic point
\[
 A=(1,5,3;\,1,5,3),\quad W=(1,5,7;\,5,7,1),\quad
 U=(-11,-15,-5;\,10,-18,1).
\]
All three satisfy \(F=0\). Also \(B(A,A,W)=B(A,W,W)=0\), so that \(V=sA+tW\) is an actual line on the cubic. The vector \(U\) satisfies \(B(U,A,A)=B(U,W,W)=0\), while
\[
 B(U,A,W)=86,\quad B(U,U,A)=-402,\quad B(U,U,W)=-1348.
\]
Thus \(B(U,V,V)=172st\), \(B(U,U,V)=-402s-1348t\). The third point of the cubic on the two-dimensional span of \(U,V\), divided by \(2\) for integral simplification, is
\[
                  Z=86st\,U+(201s+674t)V .
\]
Indeed expand the two mixed terms of \(F(qU-\ell V)\) with \(q=B(U,V,V)\), \(\ell=B(U,U,V)\); they cancel exactly. The six actual roots are
\[
\begin{aligned}
x_1&=201s^2-71st+674t^2,&
x_2&=1005s^2+3085st+3370t^2,&
x_3&=603s^2+2999st+4718t^2,\\
y_1&=201s^2+2539st+3370t^2,&
y_2&=1005s^2+3229st+4718t^2,&
y_3&=603s^2+2309st+674t^2 .
\end{aligned}
\tag{1}
\]
Their exact scalar equality holds identically. The whole ordinary and square defects are respectively
\[
 -2064st,\qquad -72st(7035s^2+36172st+23590t^2).
\]
On the fixed interval \(1/100\le s/t\le101/10000\) with \(t>0\), all roots are positive \(\asymp t^2\), and every two are separated by \(\gg t^2\). For example normalize \(t=1\), evaluate at \(s=1/100\), and use the elementary derivative bound over \([0,1]\) times the width of the interval; the exact finite check verifies the inequalities for all individual roots and differences. Therefore the ordinary and square defects have genuine sizes \(t^2,t^4\).

## 2. Prescribe large primes without a scale artifact

Let \(p,q\) be distinct sufficiently large primes, with \(p\mid t\) and \(q\mid s\), and choose \(s,t\) coprime. Then modulo \(p\) the two ordered triples in (1) both become \((201,1005,603)s^2\); modulo \(q\) they become \((674,3370,4718)t^2\) and its cyclic shift. Within each triple those three residue labels are distinct, and neither matching is induced by every root being divisible by the prime. These are the genuine circulant matchings \((x_i,y_i)\bmod p\) and \((x_{i+1},y_i)\bmod q\), with all six residue vertices distinct on the original CRT cycle (three in each part).

To enforce different rational cube classes, take \(s\equiv4,\ t\equiv1\bmod7\). The ordered Vandermondes of the two triples, evaluated directly in (1), are respectively \(1,2\bmod7\). Their quotient is \(4\bmod7\), not a cube; since both are units at \(7\), this certifies a noncube rational quotient. Passing to absolute Vandermondes does not change the cube class (the sign \(-1\) is itself a cube).

There are such choices with \(p,q\asymp n^a\) for any fixed \(0<a<1\) in the critical convention \(n\asymp\sqrt M\). Take \(p,q\) in a common large range \([L,2L]\), set \(K=L^{1/a}\), and choose \(t=pT\) with a prime \(T\in[K/p,2K/p]\) in the fixed progression \(pT\equiv1\bmod7\). Choose \(s=qS\) with a prime \(S\in[t/(100q),101t/(10000q)]\) in the fixed progression \(qS\equiv4\bmod7\). The prime number theorem in the finitely many residue classes modulo \(7\) supplies arbitrarily many choices in these fixed-ratio intervals; avoid repeated factors from \(p,q,T,S\). Then \(t\asymp K\), \(s/t\) in the indicated interval, and \(\gcd(s,t)=1\). All six roots fall in \([1,M]\) with \(M=10^4t^2\); the input can be padded to size \(n\asymp t\) while retaining the six witnesses. This uses actual integer roots at these two primes simultaneously.

## 3. Bounded extraneous scalar common factors

For each of the nine signed scalar chords \(C_{ij}=x_i^3-y_j^3\), factor out \(t\) when \(i=j\) (the \(p\)-turn), factor out \(s\) when \(i=j+1\bmod3\) (the \(q\)-turn), and otherwise leave it unchanged. The [deterministic exact check](../experiments/genuine_primitive_crt_hexagon_checks.py) verifies that all nine resulting homogeneous polynomials are pairwise coprime over \(\mathbb Q\). Their leading and trailing homogeneous coefficients are all nonzero. It also verifies the two Vandermonde polynomials are coprime. For any two coprime homogeneous polynomials from either list, the one-variable Bézout identities after dehomogenizing in both ways give fixed nonzero integer multiples of powers of \(s\) and of \(t\) in the ideal they generate (clear denominators and homogenize). At \(\gcd(s,t)=1\) their two actual values therefore have bounded gcd. Reduction at \(s=0,t=0\) also shows that the removed \(s,t\) factors have bounded gcd with all the stripped values apart from those primes dividing fixed endpoint coefficients. Concretely \(\gcd(s,G(s,t))=\gcd(s,G(0,1))\) when \(\gcd(s,t)=1\), and likewise for \(t\). Thus across both turn types all extra common scalar factors are bounded. Within a turn type the intended \(s\) or \(t\) factors can of course be large.

The two Vandermondes have distinct rational cube classes and bounded gcd, despite agreeing modulo \(pq\) in the prescribed cyclic order. So the generic matching incidence cannot be resolved by replacing the marked congruences by their exact product or cube-class diagonal. This construction supplies pointwise witnesses (one selected hexagon per choice here); it does not establish any bulk lower bound at the \(n^3\) or \(n^5\) scales and does not show high-energy inputs are dominated by these examples.
