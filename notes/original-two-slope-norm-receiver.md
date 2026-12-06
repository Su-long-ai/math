# A two-slope carrier family collapses to a quadratic norm

**Status: a genuine residual family is paid; the general multiple-slope case remains open.** This is a successor to [the two-boundary surface test](original-two-chord-surface-boundaries.md) and [the one-slope gap-score receiver](original-one-slope-gap-score-carrier.md). It addresses an actual two-slope pattern at *both* distinguished boundaries, rather than assuming that every surviving carrier has one slope.

## 1. The family and its two boundary slopes

Fix a nonzero exact level (t), and consider the degree-four carrier
\[
 F_t(J,K,G)=\gamma G(G-t)+\alpha JK+\beta J^2K^2,
 \qquad \alpha,\beta,\gamma\in\mathbb Q,
 \quad \beta\gamma\ne0.
\]
The coefficients may depend on (t), provided their numerators and denominators have polynomial height in (M). Multiplying by a common denominator does not change the zero set, so below take
\[
 F_t(J,K,G)=C G(G-t)+A JK+B J^2K^2,
 \qquad A,B,C\in\mathbb Z,\quad BC\ne0.
\]

It contains both physical boundary lines:
\[
 F_t(J,0,t)=0,\qquad F_t(0,K,0)=0.
\]
If (A B C\ne0), its lower Newton data at (G=t), viewed as a polynomial in (K), are
\[
 (i,m_i)=(0,1),(1,0),(2,0).
\]
The lower hull has two distinct slopes, (0) and (1). After exchanging the two chords and replacing (G,t) by (G-t,-t), the same data occur at the other boundary (G=0). Thus this is genuinely outside the one-slope criterion, while remaining a small, explicit model of the unresolved two-slope/two-boundary alternative.

## 2. Exact quadratic-norm identity

Let a physical nonzero-gap row be
\[
 E=(x,y;u,v),\quad
 j=x-y,\quad k=u-v,\quad
 g=f(x)-f(y),\quad
 t=g-(f(u)-f(v)),
\]
where (f(z)=z^3+\kappa z). Then (j,k\ne0), and the actual score differences satisfy
\[
 g=f(x)-f(y),\qquad g-t=f(u)-f(v).
\]
Suppose the row lies on (F_t=0). The exact discriminant of (F_t), as a quadratic in (K), gives
\[
 (2Bjk+A)^2
   =A^2-4BC\,g(g-t).
\]
Equivalently,
\[
 \boxed{(2Bjk+A)^2+BC(2g-t)^2=A^2+BCt^2.}                 \tag{1}
\]
No approximation, modular reduction, or change of measure is involved. In fact, for every physical row (whether or not it lies on the carrier), the difference between the two sides of (1) is exactly
\[
 4B F_t(j,k,g).
\]

Put (D=BC), (N=A^2+Dt^2), (X=2Bjk+A), and (Y=2g-t). Every carrier row therefore gives an integer solution of
\[
                         X^2+D Y^2=N.                    \tag{2}
\]
All of (D,N,X,Y) have polynomial height in (M).

## 3. Uniform representation bound, including indefinite norm

If (D>0), equation (2) is a positive-definite binary norm equation. In the imaginary quadratic field \(\mathbb Q(\sqrt{-D})\), the principal ideal ((X+Y\sqrt{-D})) divides ((N)). There are at most \(\tau(N)^2\) ideal divisors of ((N)), and at most six units. Hence
\[
 \#\{(X,Y)\in\mathbb Z^2:X^2+DY^2=N\}
 \ll \tau(N)^2=M^{o(1)}.
\]

If (D<0), write (d=-D>0). When (d) is nonsquare, equation (2) is a norm equation in the real quadratic field \(\mathbb Q(\sqrt d)\). Again there are at most \(\tau(|N|)^2\) possible principal ideals dividing ((N)). Generators differ by units; under the polynomial-height bounds on (X,Y,d,N), only (O(\log M)) powers of a fundamental unit can occur. The lower bound \(\varepsilon_d\ge(1+\sqrt5)/2\) is uniform over real quadratic fields. Thus the number of solutions is still (M^{o(1)}). If (d) is a square, the form factors over the integers and the same divisor bound applies.

There is one zero-norm corner. If (D<0), (N=0), and (d=-D) is nonsquare, then (2) forces (X=Y=0), so (g=t/2) and (jk=-A/(2B)); the number of gap pairs is divisor-bounded. If instead (d=r^2) is a square, then (A=\pm rt), and the carrier is reducible:
\[
 B F_t=(BJK+rG)(BJK-r(G-t))\quad(A=rt),
\]
or
\[
 B F_t=(BJK-rG)(BJK+r(G-t))\quad(A=-rt).
\]
The first factor misses the line (K=0,G=t), and the second misses (J=0,G=0). This exceptional case therefore returns to the already-paid missing-boundary components; it is not an irreducible two-boundary carrier.

## 4. Recovering the actual integer rows

For each norm solution ((X,Y)), the level (t) determines
\[
 g=(Y+t)/2,
\]
and (X) determines the integer product
\[
 jk=(X-A)/(2B).
\]
There are (M^{o(1)}) signed factor pairs ((j,k)) of this polynomial-height integer. For each fixed (j,g), the equation
\[
 g=j\bigl(3x^2-3jx+j^2+\kappa\bigr)
\]
is quadratic in (x), so it has at most two integer solutions; (y=x-j) is then fixed. Likewise, for fixed (k,g-t), there are at most two lower-chord lifts ((u,v)). Thus each ((j,k,g)) gives at most four physical rows.

Combining this with the norm representation bound proves
\[
 \boxed{\#\{(x,y,u,v)\in A^4:
       t(E)=t,\ jk\ne0,\ F_t(j,k,g)=0\}=M^{o(1)}.}
\]
The estimate is uniform for level-dependent (A,B,C) of polynomial height. In particular, this entire degree-four two-slope family is much smaller than a rich (n^{1+\delta_0})-row carrier.

## 5. What this does not yet prove

The argument relies on the very special coefficient pattern
\[
 [K^0]F=C G(G-t),\quad [K^1]F=A J,\quad [K^2]F=B J^2,
\]
with scalar (A,B,C). A general low-degree component surviving both boundary tests has coefficient polynomials in (J,G); its discriminant need not collapse to a binary norm depending only on (g,t). The remaining task is to obtain a comparable norm/Thue receiver for those variable-coefficient faces, or to show that the two orientations force an equivalent low-complexity form. No unrestricted scalar eighth-moment closure is claimed.

[Exact regression](../experiments/original-two-slope-norm-receiver.py) checks the polynomial identity and the exceptional factorization over several coefficient signs and levels.

## 6. General bidegree-two boundary discriminants

The discriminant reduction extends beyond scalar coefficients to every carrier of degree at most two in each gap variable. Assume
[
F(J,K,G)=f_0(J,G)+f_1(J,G)K+f_2(J,G)K^2,
]
with
[
F(J,0,t)=0,qquad F(0,K,0)=0.
]
The first boundary gives (f_0=(G-t)a(J,G)). The second gives (f_1,f_2\in(J,G)), and also (a(0,0)=0), hence (a\in(J,G)).

At a physical row, write
[
g=jA_1,qquad g-t=kA_2,
]
where (A_1,A_2\in\mathbb Z) are the actual quadratic chord cofactors. Since (a,f_1,f_2\in(J,G)), there are integers (a_1,b_1,c_1) (depending on the row) with
[
a(j,g)=j a_1,qquad f_1(j,g)=j b_1,qquad f_2(j,g)=j c_1.
]
The carrier equation becomes
[
0=F(j,k,g)=jk(a_1A_2+b_1+c_1k).
]
Equivalently, its lower-boundary quadratic discriminant has the normalized square form
[
oxed{b_1^2-4a_1c_1(g-t)=(b_1+2c_1k)^2.}                	ag{4}
]

Apply the same argument to
[
F^\sharp(J',K',G')=F(K',J',G'+t).
]
At the swapped physical row ((J',K',G')=(k,j,g-t)), the other boundary yields integers (a_2,b_2,c_2) such that
[
oxed{b_2^2-4a_2c_2g=(b_2+2c_2j)^2.}                    	ag{5}
]
Thus a general variable-coefficient bidegree-((2,2)) carrier forces a pair of exact square-discriminant identities, one at each physical boundary. All quotient coefficients above are integer evaluations because (g/j=A_1) and ((g-t)/k=A_2); their heights remain polynomial in (M).

For reference, before removing the common gap squares the same statements read (jP=S_1^2) and (kQ=S_2^2). Since (j,k\) are coprime away from primes dividing (t) (indeed (gcd(j,k)\mid t)), the two orientations impose complementary valuation constraints on those primes. The normalized forms (4)–(5) are the cleaner version: they expose the actual integer square values without hiding the physical cofactors.

For the scalar family in Sections 1–4, the two normalized discriminants coincide and reduce to the fixed-field norm in (1). For a general variable-coefficient carrier, they need not coincide. The next problem is to eliminate the row-dependent quotient coefficients (a_i,b_i,c_i), or combine (4)–(5) with the true prime/valuation lattice to obtain a uniform count. These identities alone are not yet a counting theorem. Zero discriminants and carriers of degree greater than two in either gap remain separate cases.
