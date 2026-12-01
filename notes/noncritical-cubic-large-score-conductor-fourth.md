# Independent score conductors for a noncritical integral cubic

For a fixed cubic whose derivative has nonzero discriminant,
a large common **possibly translated residue of genuine chord scores**
can be removed at the true native fourth benchmark. It
does not require the roots of the marked bank to lie in
any supplied lower-height common affine progression.
This uses the old length-divisor interpolation, together with
two independent local descriptions of the same conductor.

Retain \(M\asymp n^2\), \(P=n^a\), \(Q=n^{1/2+\beta}\)
with \(0\le\beta<1/6\), the true light \(p\)-row cap
\(M^\eta n/P\), and the named banks \((p,q,i,j)\) of the
[native fourth benchmark](large-q-row-bank-fourth-benchmark.md).
Let \(f(T)=A T^3+B T^2+C T+D\) be **fixed** with \(A\ne0\) and
\(\Delta=4B^2-12AC\ne0\).
For each bank one may choose its own polynomial-height
integer \(d\), with \((q,d)=1\), and residue \(v_0\)
before integration. Keep
arbitrary actual nonzero-score native \(q\)-chords satisfying
\[
                f(x)-f(y)\equiv v_0\pmod d,\qquad
                d\ge n^{32/15-\omega},\qquad
                0\le\omega\le 1/10 .
\]
All weights lie in \([0,1]\); endpoints are actual roots
of height \(O(M)\). Then the sum of their fourth norms is
\[
 \boxed{\quad
     \sum_{p,q,i,j}\|G_{p,q,i,j,\mathrm{cond}}\|_4^4
                \ll_{f,\eta} M^\eta P^3
                               n^{4-2\beta+15\omega/8}.
       \quad}                                                \tag{1}
\]
Consequently it is power-small relative to
\(B_4=n^{6+2\delta}/(P^5Q^4)\) if
\(8a+2\beta+15\omega/8<2\delta\) with fixed margin.
The result is not a mechanism forcing such a conductor.
For \(\Delta=0\) the
[separate cubic-root conductor decomposition](ambient-native-fourth-via-quadratic-lattice-envelope.md#4-pure-cubes-with-a-large-zero-residue-score-conductor)
applies in the pure-cube coordinates at its different scale
and specifically at the zero residue.

## 1. Center pitch and honest length lanes

Write \(h=x-y\ne0,\ S=x+y,\ v=f(x)-f(y)\).
For each actual chord put \(c=(d,|h|)\), \(m=d/c\),
\(H=h/c\). As \(h\mid v\), necessarily \(c\mid v_0\);
also \(H\) is a unit modulo \(m\).
The exact identity
\[
 12A v=h\big[(3A S+2B)^2+3A^2h^2-\Delta\big]                  \tag{2}
\]
shows that \(U=3AS+2B\) satisfies
\[
         U^2\equiv\Phi(H):=\Delta-3A^2c^2H^2+
                           12A(v_0/c)/H\pmod m .
\]
At every \(\ell^e\Vert m\) choose
\[
 j_\ell=\min(\lfloor e/2\rfloor, v_\ell(U)),
       \qquad \rho=\prod_{\ell\mid m}\ell^{j_\ell}.
\]
This choice can equally be read off from \(\Phi(H)\)
by the capped half valuation, and \(\rho^2\mid m,\Phi(H)\).
A root on this piece lies in at most four classes
modulo \(\ell^{e-j_\ell}\) for \(U\). Indeed the zero
case at depth \(e\) gives one class modulo
\(\ell^{\lceil e/2\rceil}\); otherwise a solution requires
even right-side valuation \(2j_\ell\), and dividing the
square equation by \(\ell^{2j_\ell}\) leaves a unit
square equation, with at most four roots at all
prime powers. On lifting the unit root back to \(U\),
the pitch is \(\ell^{e-j_\ell}\).
Thus for each actual \(h\), the number of possible
\(S\)'s is at most \(M^\eta(1+M\rho/m)\).
Here applying \(3AS+2B\) to a lane loses only a factor
dividing \(3A\), fixed independently of \(d\).

In the opposite direction, multiplying the zero congruence
for \(\Phi(H)\) by its unit denominator shows
\[
         J(H):=3A^2c^2 H^3-\Delta H-12A(v_0/c)
                                 \equiv 0\pmod{\rho^2}.
\]
At each \(\ell^j\Vert\rho\), if \(v_\ell(J'(H))<j\)
strong Hensel gives a true root of this cubic in
\(\mathbb Z_\ell\) congruent to \(H\) at depth at least
\(j\), so there are at most three such lanes. Otherwise
use \(J'(H)\equiv0\bmod \ell^j\), which is the fixed
nonzero square-value equation
\(9 A^2 c^2 H^2\equiv\Delta\bmod\ell^j\).
For a general \(a_0u^2\equiv b_0\bmod \ell^E\) with
\(a_0\ne0\) and **fixed** \(b_0\ne0\), only a
factor \(\ell^{v_\ell(b_0)}\)
need be lost: when \(E\le v_\ell(b_0)\) the bound is
trivial with this loss, and otherwise the congruence
forces \(v_\ell(a_0)+2v_\ell(u)=v_\ell(b_0)\).
Divide by this forced ordinate valuation and solve a
unit square at depth \(E-v_\ell(b_0)\).
Thus \(H\) lies in divisor-many lanes at pitch
\(\gg_f\rho\); losses are fixed even though \(c,v_0\)
vary by bank. As \(q\nmid c\rho\), the true native
condition \(q\mid H\) combines independently by CRT.
Multiplying by \(c\) gives actual length pitch
\(\gg_f q c\rho\).
There are
\[
 N\ll M^\eta (1+M/(q c\rho)),\qquad
 K\ll M^\eta(1+M\rho/m)                                       \tag{3}
\]
available actual lengths and centers per length.
The first also holds when a literal lane contains just
one length, so no short-interval translation assumption
was used.

## 2. A separate two-way derivative pitch

For either endpoint \(z=x,y\), put
\[
 R_z=\prod_{\ell^e\Vert d}
          \ell^{\min(v_\ell(f'(z)),\lfloor e/2\rfloor)} .
\]
For a fixed \(y\) and fixed \(R_x\), the congruence
\(f(x)\equiv f(y)+v_0\bmod d\) admits divisor-many \(x\) lanes
at pitch \(\gg_f d/R_x\). The same holds with \(x,y\) swapped
and offset \(-v_0\).
Here are the details, including the odd exponent case.

* At \(\ell^e\Vert d\), if the actual \(t=v_\ell(f'(x))\)
  has \(2t<e\), strong Hensel applied to \(f(X)-f(y)-v_0\)
  gives a
  true root in \(\mathbb Z_\ell\) congruent to
  \(x\) modulo \(\ell^{e-t}\). Its elementary Newton
  iteration starts at \(x\) and has first correction of
  valuation at least \(e-t>t\); each subsequent error
  valuation strictly grows and the derivative valuation
  stays \(t\). There are at most three true \(p\)-adic
  roots, hence at most three such lanes for this \(t\).
* When \(e=2u\) and \(t\ge u\), use instead the actual
  derivative congruence at depth \(u\). Its completed
  square is
  \((3Ax+B)^2\equiv B^2-3AC\bmod \ell^u\).
  The preceding fixed nonzero square-value lemma gives
  lanes at pitch \(\ell^{u}\) up to a fixed factor at
  the bad primes. When \(e=2u+1\), the case \(t=u\)
  is still Hensel, and \(t\ge u+1\) gives the derivative
  equation at depth \(u+1\), as needed for pitch
  \(\ell^{e-u}\). At most seven lanes suffice at any
  one prime, and the total fixed-prime pitch loss
  depends only on \(f\).

There is a bound for the **product** of the two loss
moduli entirely in terms of the two earlier true labels:
\[
                            R_x R_y\le d^{1/2}c\rho .        \tag{4}
\]
In fact \(f'(x)-f'(y)=h U\) exactly.
At \(\ell^e\Vert d\) put \(r=v_\ell(c)\). If \(r=e\),
the lower of the two loss exponents is already
\(\le r\). Otherwise \(v_\ell(h)=r\), and that lower
exponent is at most
\[
 \min(r+v_\ell(U),\lfloor e/2\rfloor)
 \le r+\min(v_\ell(U),\lfloor(e-r)/2\rfloor)
 =r+v_\ell(\rho).
\]
Their larger exponent is at most \(e/2\), giving
(4) at every prime, without a fixed-prime error.

Dyadically or by their divisor labels, take the orientation
in which the target endpoint has smaller \(R_z\).
There are only divisor-many possible \(R_x,R_y,c,\rho\).
For fixed other endpoint, CRT with its genuine independent
\(q\)-residue gives target pitch at least
\(\gg_f q d^{3/4}/\sqrt{c\rho}\).
One may use either own \(p\)-row as the exposed row; both
have the same light cap. Summing these boundedly many
arithmetic branches gives the true mass at fixed \(c,\rho\):
\[
       W_{c,\rho}\ll M^\eta (n/P)
                     \left(1+\frac{M\sqrt{c\rho}}{q d^{3/4}}\right).
                                                                  \tag{5}
\]
No equidistribution or approximation of the actual root
weights by uniform residue classes enters (5).

## 3. Threshold calculation and true weights

At any fixed \(c,\rho\), use actual nonzero length divisor
orthogonality from
[the earlier scalar bound](scalar-divisor-orthogonality-for-native-length-banks.md):
the \(L^2\) divisor projections see a nonzero score
in at most \(M^\eta\) length bands, their \(L^\infty\)
summation norm is \(O(N)\), and interpolation gives
\[
                 \|G\|_4^4
                      \ll M^\eta N^2\sum_h\|G_h\|_4^4
                      \ll M^\eta N^2 K W_{c,\rho}.          \tag{6}
\]
The projections have a common smooth plateau and remove
the zero score, which is not in the input. The second
inequality follows since at fixed real \(h\), equality
of two scores on each side becomes equality of sums
of two squares of \(3AS+2B\). Gaussian norm divisors
give \(\|G_h\|_4^4\ll M^\eta(\sum w_h^2)^2\)
also at square sum zero, where both coordinates are
prescribed. As \(w_h\le1\) on actual pairs and there are
at most \(K\) centers, this is at most \(M^\eta K W_h\).
Also \(\|G\|_4^4\ll M^\eta W_{c,\rho}^3\), by the fixed nonzero
binary score multiplicity and the trivial supremum.

Use \(d_*=n^{32/15-\omega}\) and
\(s_*=n^{8/15-\omega/4}\), where \(s=c\rho\).
For \(s\le s_*\), (5) gives
\[
 W_{c,\rho}\ll M^\eta(n/P)(1+n^{1/6-\beta+5\omega/8});
\]
then its cube is \(\ll M^\eta n^{7/2-3\beta+15\omega/8}/P^3\).
For \(s>s_*\), discard the harmless \(1\)'s in (3)
if \(qs\le M\) and \(m/\rho\le M\).
After replacing \(d\ge d_*\) by \(d_*\) in the upper
side of (5), its second term dominates \(1\) for all
\(s\ge s_*\). Inserting (3), (5) into (6) gives
\[
    \|G\|_4^4
     \ll M^\eta\,\frac{M^4 n}{P q^3 d_*^{7/4}\sqrt s}
     \ll M^\eta n^{7/2-3\beta+15\omega/8}/P .
\]
If \(qs>M\), there are only divisor-many lengths
and each has at most \(M^\eta n/P\) actual chords;
(6) then gives \(M^\eta(n/P)^2\).
If instead \(m/\rho>M\), the center count is
divisor-size, so even \(N^3\) suffices:
\(M^3/(q^3 s_*^3)\ll n^{7/2-3\beta}\), since
\(8/15-\omega/4>1/3\).
Taking the divisor-many \(c,\rho\) pieces together via
Minkowski, and summing the \(O(P^3Q)\) banks, proves (1).

One marked role admits the same mixed fourth Hölder
comparison as in the
[pure-cube conductor proof](ambient-native-fourth-via-quadratic-lattice-envelope.md#4-pure-cubes-with-a-large-zero-residue-score-conductor).
It gives absolute integrated error for deleting marked
**positive** phase banks, including on measurable adaptive
prime or phase masks, after accounting separately for any
signed-alias approximation. It does not allow \(d\) to be
chosen separately after the phase.

[Exact regression](../experiments/noncritical_cubic_score_conductor_checks.py)
checks the local product-of-derivative losses and the scalar
length and center equations on several cubic polynomials.
Its genuine nonzero-score examples include ramification on
different endpoints at two primes, the shared critical case
where the factor \(c\) in (4) is attained, and a genuinely
nonzero translated residue where the independent factor
\(\rho\) is attained. These are local
fixturing checks, not asymptotic evidence for a generic
conductor.
