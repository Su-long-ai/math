# Exact CRT constrains tight clusters of true square and cube denominator keys

**A physical geometry receiver, not a global supply.** There is no substitution of a nearby phase for a true primitive key. At square denominator, a sufficiently tight physical cluster with known small bottom digits removes the arbitrary rounding of numerator fits; at cube denominator the corresponding cluster has at most three members, or two for a shared bottom digit.

Let \(h=2\) or \(3\), \(p\asymp P\) distinct ordinary primes, and \(s_p=g_p/p^h\pmod 1\) actual rational phases with \(g_p\in[0,p^h)\), \(b_p=[g_p]_p\ne0\). Allow any common integer multiplier \(D\ge1\). Choose real lifts \(u_p\) of \(D s_p\) in an interval of length \(\rho<1/10\); this is a hypothesis on the actual angles. Put \(x_p=1/p,\ y_p=b_p/p\).

## 1. An exact short-integer residual, not a floor error

For every pair \(p,q\), multiply \(u_p-u_q\) by \(p^h q^h\) to obtain an ordinary integer \(N\). Its residues modulo \(p\) and \(q\) are determined by the true bottom digits. With \(d=q-p\), they are
\[
 N\equiv D b_p d^h\bmod p,\qquad
 N\equiv (-1)^{h+1} D b_q d^h\bmod q.
\]
The integer \(N_0=D d^{h-1}(q b_p+(-1)^h p b_q)\) has both residues, so their difference is an actual multiple of \(pq\). We obtain the **real** equality
\[
 u_p-u_q=D(x_p-x_q)^{h-1}\bigl(y_p+(-1)^h y_q\bigr)
                         +\frac{\ell_{p,q}}{p^{h-1}q^{h-1}},
 \qquad \ell_{p,q}\in\mathbb Z .                                \tag{1}
\]
If all primes are in a window of length \(H\) and \(b_p\le B_0\), then
\[
   |\ell_{p,q}|\ll \rho P^{2h-2}+D B_0 H^{h-1}/P .
\]
For any fixed anchor \(q\), fixing the actual integer residual \(\ell_{p,q}\) and the actual bottom \(b_p\) thus produces a Laurent phase of degree at most \(h\) in \(p^{-1}\), with exact coefficients depending on that anchor. One must still account for the number of different residuals and bottoms; the bound is not a claim that one class has the entire bank.

If \(\rho P^{2h-2}\) and \(D B_0 H^{h-1}/P\) are each sufficiently small, all residuals in (1) vanish. At \(h=3\) and with a single shared bottom \(b\) the second condition improves to \(D|b|H^3/P^2\) sufficiently small, directly from \(N_0=Db(q-p)^3\).

## 2. Square denominator: the physical numerator graph is exactly quadratic

Take \(h=2\) and let all residuals vanish. For any three distinct \(p,q,r\), telescoping the exact phase differences gives
\[
 (x_p-x_q)(y_p+y_q)+(x_q-x_r)(y_q+y_r)=(x_p-x_r)(y_p+y_r).
\]
This is precisely the condition that \(y_q\) interpolate between \(y_p,y_r\) at \(x_q\). Thus every \((x_p,y_p)\) belongs to one real affine line \(y=A x+B\), or \(b_p=A+Bp\). Substituting this into (1) shows
\[
                      u_p=\chi+D A/p^2+2D B/p
\]
for a fixed real \(\chi\), on the entire cluster. In particular for \(D=1\) and a nonwrapping canonical angle interval the primitive numerators \(g_p\) lie on one **exact** polynomial graph \(\chi p^2+2Bp+A\). If \(D>1\), group by the integral winding \(k_p\) in \(u_p=Dg_p/p^2-k_p\) before asserting literal ordinary numerator equality; there is a separate graph for each winding. For a wrapping interval at \(D=1\) it suffices to divide into two canonical intervals. This receiver can be combined with [the polynomial graph veto](original-high-native-keys-veto-on-polynomial-numerator-graphs.md) when the actual number of primes in the graph reaches its hypothesis.

## 3. Cube denominator: one tight prime window contains at most three keys

Take \(h=3\) and all residuals zero. For four hypothetical points order their \(x\)'s decreasingly and put \(u,v,w>0\) for the three consecutive differences, and \(a,b,c\) for the corresponding differences in \(y\). Telescoping (1) for successive triples gives
\[
 b=-R(u,v)a,\quad c=-R(v,w)b,\qquad
 R(u,v)=\frac{v(2u+v)}{u(u+2v)}>0 .
\]
If \(a=0\), all \(y\)'s agree, impossible for distinct primes and primitive bottom digits \(0<b_p<p\). For the first, second, and fourth points the same relation gives \(b+c=-R(u,v+w)a\). Thus
\[
 R(u,v+w)=R(u,v)(1-R(v,w))<R(u,v),
\]
contradicting strict increase of \(R(u,v)\) in \(v>0\). There are at most three keys. If the bottom is instead one fixed \(b\), then \(y_p=b x_p\), and (1) is \(D b(x_p-x_q)^3\); the sum of the cubes of two positive consecutive differences is strictly smaller than the cube of their sum, so there cannot even be three points.

These are exact constraints inside a sufficiently narrow physical angular interval and a sufficiently short prime window. Neither such window of high keys, nor a dense enough common prime bank, is provided by the theorem. In particular a wider cluster with residual menu \(\gg1\) must not be treated as an exact polynomial graph by dropping the floor or changing the angle.
