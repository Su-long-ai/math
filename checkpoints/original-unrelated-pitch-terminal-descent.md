# Arbitrary unrelated arithmetic rows: a scalar \(n^{11/2}\) bound at square-root capacity

**PROVED for every fixed integral cubic. The unrestricted \(n^5\) target is OPEN.**
Let \(f(x)=a x^3+b x^2+c x+e\), \(a\ne0\),
\(X\subset[-M,M]\cap\mathbb Z\), \(|X|=n\ge1\), \(M\ge3\).
Suppose \(R\) integer arithmetic progressions of length at most \(K\)
cover \(X\). They may have arbitrary unrelated offsets and nonzero
pitches, with overlaps and holes. For any complex \(|w_x|\le1\) write
\(F(\theta)=\sum_{x\in X}w_x e(\theta f(x))\).
For every \(\epsilon>0\),
\[
 \boxed{\quad
 \int_{\mathbb T}|F|^8
 \ll_{f,\epsilon} M^\epsilon
  \big\{ R^2n^4+R^3K\,[n^3K+R(n^3+n^2K^2)]\big\} .\quad}                 \tag{1}
\]
Thus for \(RK\ll n\),
\[
                    T_8\ll_{f,\epsilon} M^\epsilon
                         \left(\frac{n^6}{K}+\frac{n^7}{K^3}\right).     \tag{2}
\]
In particular \(R,K\asymp\sqrt n\) now costs \(n^{11/2}\), instead
of the [previous \(n^{23/4}\)](original-arbitrary-pitch-raw-rows-scalar-fourth-test.md).
For **common** pitch the existing
[shared-chord test](original-common-pitch-raw-rows-square-root-eighth.md)
still gives the stronger \(n^5\) at the square-root endpoint.
The interval \(K=n,\ R=1\) is included in (2), but no gain below
the true fifth scale is asserted for it.

The new point is that **only the four complementary roots** in the
fourth-moment test need good reduction. For each frequency angle,
one can first descend to a single raw residue palette on which all
the needed singular parts simultaneously have small *complex sum*.
Then one may remove a **different** singular part against each
nonnegative row test. There is no union bound over the rows,
and no assumption that singular roots are few by cardinality.

## 1. An exact quadratic congruence decomposition

Work on one sufficiently large same-sign shell
\(N\le |x|<2N\), throughout which \(f\) is monotone and
\(|f'(x)|\asymp_f N^2\). For a positive integer \(m\) and
\(0\le r<m\), put
\[
 G=\gcd(f'(r),m(3ar+b),m^2a),\qquad
 g(t)=\{f(r+mt)-f(r)\}/(mG).
\]
This is a primitive integral cubic with constant term zero, meaning
that the three nonconstant coefficients have greatest common divisor
one. Consequently the content of \(g'\) divides 6. Moreover
\(f'(r+mt)=G g'(t)\).

For any integer \(d\ge1\), the solution set of \(d\mid g'(t)\)
is a **disjoint union of whole residue classes**
\(t\bmod e_i\), with
\[
            e_i\mid d,\qquad e_i\ge\sqrt{d/6},\qquad
                    \#\{ \text{classes}\}\le4^{\omega(d)} .            \tag{3}
\]
To verify this divide out the content \(c_0\mid6\), replacing the
modulus by \(d/\gcd(d,c_0)\). Write the primitive quadratic as
\(A t^2+B t+C\), \(A\ne0\). At \(p^\nu\) in the new modulus, if
\(p\mid A\), there is either no solution (when \(p\mid B\)), or a
unique class modulo \(p^\nu\), by simple-root lifting. Otherwise
\[
        (2At+B)^2\equiv B^2-4AC \pmod {p^{\nu+v_p(4)}} .
\]
This is equivalent to the original congruence. For a square congruence
\(z^2\equiv D\pmod {p^s}\), if \(p^s\mid D\), the solutions form the
single class \(z\equiv0\bmod p^{\lceil s/2\rceil}\). Otherwise the
valuation must be \(2u<s\), and the unit square roots give at most
four classes modulo \(p^{s-u}\) after scaling back. Thus the precision
in \(z\) is at least \(\lceil s/2\rceil\). Pulling back by \(2At+B\)
loses at most one digit at 2, none elsewhere. If at 2 the resulting
precision exceeds \(\nu\), group complete sets of classes modulo
\(2^\nu\), which is legitimate by the original condition's period.
This proves (3) by CRT. Merely covering the solutions by larger
progressions would not suffice for the next argument with complex
weights.

## 2. An angle-dependent terminal palette, chosen before the row tests

Write \(L=M^{o(1)}\) for a changing divisor or logarithmic factor.
Assign each original root to one covering row once and for all.
Rows can be reversed to positive pitch. Let \(F_{m,r}\) be the sum on
the intersection of the shell with \(X\cap(r+m\mathbb Z)\), retaining
the original weights and phases, and \(n_{m,r}\) its root count.

Fix a small constant \(\eta>0\). We may take \(M\) sufficiently large
in terms of \(f,\eta\). At a fixed angle start with \(m=1,r=0\).
If the sum is zero nothing needs to be proved. Otherwise, at each
current class, consider subprogressions
\[
         x=r+mt,\qquad t\equiv v\bmod e',\quad e'\ge M^\eta ,
\]
which meet the current palette and on which **every retained root**
satisfies \(e'\mid f'(x)\). If the modulus of one such subsum is at
least \(M^{-\zeta}|F_{m,r}|\), pass to that subprogression, so the
new modulus is \(me'\). Here \(\zeta>0\) is chosen much smaller
than \(\eta\). Stop also when there is at most one root.

This takes at most \(J=\lceil 3/\eta\rceil+2\) steps: two distinct
roots in a class force \(m\le2M\). The eligible classes are finite,
since no derivative in this shell is zero. **Across all angles**, for
each fixed retained root the number of possible terminal classes
containing it is at most \(L\), since the successive factors \(e'\)
all divide that same nonzero \(f'(x)\). In particular \(m\mid
|f'(x)|^J\), and \(r\) is determined by \(x\bmod m\).
For every fixed integer \(k\ge1\),
\[
       \sum_{(m,r)\ {\rm possible}} n_{m,r}^k\le L n^k .                \tag{4}
\]
One can use a fixed tie-breaking rule, or simply sum over all terminal
classes where the stopping inequalities hold. The initial shell
amplitude is at most \(M^{J\zeta}\) times the selected amplitude.

Fix a terminal class with at least two roots. Abbreviate its sum by
\(F_*\) and count by \(n_*\). On the \(t\)-line each inherited row is
a subset of an arithmetic progression of at most \(K\) terms: a
nonempty intersection of two progressions has step the least common
multiple in the \(x\)-line before division by \(m\). Write \(D_i\)
for the positive step in \(t\), assigning step 1 to singleton rows.
For a nonsingleton row \(D_i\le 2M/m\).

For **each** \(i\), remove from \(F_*\) all terms with
\[
                    \gcd(g'(t),D_i^2)>M^{3\eta}
\]
and call the remaining trigonometric sum \(F_i^\circ\).
This sum is defined on the whole circle. At every angle where the
class is terminal we have
\[
                            |F_i^\circ|\ge |F_*|/2                       \tag{5}
\]
for every row. Indeed the indicator of the discarded condition is a
linear combination of \(1_{d\mid g'(t)}\), \(d\mid D_i^2\), with
coefficients
\(\sum_{u\mid d}\mu_{\rm Mob}(d/u)\,1_{u>M^{3\eta}}\).
They vanish for \(d\le M^{3\eta}\) and have total absolute sum
\(L\) by the divisor bound. By (3) each remaining indicator is an
exact sum of \(L\) class indicators with \(e_i\ge M^\eta\).
Every root therein has \(e_i\mid d\mid g'(t)\), hence
\(e_i\mid f'(x)\). At a terminal angle their subsums have modulus
less than \(M^{-\zeta}|F_*|\) each. As \(L M^{-\zeta}=o(1)\)
for fixed \(\eta,\zeta\), this proves (5). There is no requirement
to remove the union of these sets from the tested rows.

## 3. Within-row rectangles

For \(h\ne0\) define
\[
 J_{i,h}(\theta)=
    \sum_{\substack{x,\ x+h\ {\rm assigned\ to\ row}\ i\\
                    x,\ x+h\ {\rm in\ the\ terminal\ class}}}
       w_{x+h}\overline{w_x}\,e(\theta(f(x+h)-f(x))),
              \qquad W_i=\sum_{h\ne0}|J_{i,h}|^2 .
\]
Only \(h\in mD_i[-K,K]\) occur. By two applications of Cauchy,
\[
                  |F_*|^4\le 2R^2 n_*^2+4R^3 K\sum_i W_i .              \tag{6}
\]
In fact \(|F_*|^2\le R(n_*+\sum_{i,h}J_{i,h})\), with the diagonal
bounded by \(n_*\), and at most \(2RK\) pairs \((i,h)\) in the sum.
Each \(W_i\ge0\), and its possible frequencies are
\[
       z=h(x-y)\big(3a(x+y+h)+2b\big),\qquad
                mG D_i^2\mid z,\qquad
                |z|\ll_f N m^2D_i^2K^2 .                              \tag{7}
\]
The divisibility follows from the second difference of the integral
polynomial \(g\) with both steps multiples of \(D_i\). The range
uses \(|h|,|x-y|\le mD_i K\) within the same row and the physical
shell. A nonzero frequency has absolute coefficient at most \(L\)
by the three signed divisors, even before imposing the row constraints.
At zero there are at most \(O(n_i K)\) contributions, where \(n_i\)
counts assigned roots in the terminal class on row \(i\): the last
factor is nonzero on this sufficiently large same-sign shell since
\(x+h,y\) are both there.

## 4. Test against the individually regular complementary four roots

Multiply (6) by \(|F_*|^4\). Integrate over terminal angles only.
The first term costs at most \(L R^2 n_*^4\) by the fourth moment.
By (5) and positivity we may replace \(|F_*|^4 W_i\) under its
integral by \(16 |F_i^\circ|^4 W_i\) and extend **that** integral to
the whole circle. At zero the resulting frequency cost is
\(O(L n_*^2 n_i K)\).

For a nonzero frequency satisfying (7), fix any three complementary
roots. The fourth root \(x=r+mt\) in \(F_i^\circ\) must satisfy one
prescribed residue of \(g(t)\bmod D_i^2\), because the physical
frequency in the complement is balanced, its constant terms cancel,
and all \(f(r+mt)-f(r)\) have the common factor \(mG\).
The derivative restriction leaves at most \(L M^{3\eta}\)
possible classes of \(t\bmod D_i^2\). For clarity, fix
\(v=\gcd(g'(t),D_i^2)\). At \(p^u\Vert D_i^2\), \(j=v_p(v)<u\),
a solution to \(g(t)\equiv s\bmod p^u\) lies in a ball of
precision \(u-j\) around some algebraic root of \(g-s\).
Indeed differentiating the factorization gives
\[
       v_p(g'(t))\ge v_p(g(t)-s)-
                     \max_{\alpha:\,g(\alpha)=s}v_p(t-\alpha)
\]
away from exact roots, which are already covered. This costs at
most \(3p^j\) classes; when \(j=u\) the same bound is immediate.
Multiply and sum over the divisor-many profiles \(v\le M^{3\eta}\).
This applies to the primitive rescaled polynomial even when its
leading coefficient has large height or vanishes modulo a prime.

The physical width in (7) restricts \(t\) to an interval of length
\(O_f(mD_i^2 K^2/N)\) since \(|f'(x)|\asymp_f N^2\) on this shell.
Thus across **all** eligible nonzero frequencies the fourth slot has
at most
\(O_f(L M^{3\eta}(1+mK^2/N))\) possibilities. Since
\(n_*m\ll N\) when \(n_*\ge2\), the total estimate is
\[
 \sum_i\int |F_i^\circ|^4 W_i
    \ll_f L M^{3\eta}
       \big[n_*^3 K+R(n_*^3+n_*^2 K^2)\big] .                          \tag{8}
\]
The frequency coefficients may be signed. We used their absolute
upper bounds only **after** replacing the complementary factor on a
nonnegative pointwise test.

Combine (6)–(8) and sum using (4). Singleton terminal classes cost at
most \(L n\) in total before the factor \(M^{8J\zeta}\). Take
\(\eta\) small and then \(\zeta\) sufficiently small that
\(3\eta+8J\zeta<\epsilon/2\). Sum the \(O_f(\log M)\) shell norms
and the bounded initial segment by Minkowski, absorbing logarithms and
all \(L\)'s in \(M^\epsilon\). This proves (1).
The nonzero row contribution still allows \(n^{11/2}\) at the
square-root capacity, and so does the diagonal in (8). A fifth-scale
result for unrelated pitches would need an additional saving.

**Provenance.** This uses the actual physical within-row mixed-rectangle
factorization and the [common-pitch test](original-common-pitch-raw-rows-square-root-eighth.md).
The extra singular-residue descent is used on the angular side and
does not assume a raw inverse theorem. The
[finite regression](../experiments/original_unrelated_pitch_descent.py)
checks primitive rescaling, exact quadratic progression indicators,
complex terminal subsums, the original mixed frequencies and the
complementary test with disparate pitches; it is not an asymptotic
proof.
