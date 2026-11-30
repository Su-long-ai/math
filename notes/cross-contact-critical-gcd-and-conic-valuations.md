# Native critical-gcd deletion and exact conic valuations in real six-root hexagons

There are two separate statements. The first removes the critical
gcd on a **native in-block** \(q\)-contact before the mixed
second-moment extraction, so it is inherited by the genuinely
smaller forced six-root measure. The second sharpens the exact
valuations at a supplied secant conic even on the genuinely
cross-block contact. It does not give a forced conic, nor does
it remove the remaining middle range of cross-block critical gcds.

Use the [ordinary \(p,q\) hexagon](locked-q-row-octagons-or-large-q-hexagons.md)
notation. In the critical range \(M\asymp n^2\), write
\(P=n^a\), \(Q=n^{1/2+\beta}\), \(T\ge n^{5+\delta}\), with
\(a,\beta>0\) fixed and \(a+2\beta<\delta\). The forced
six-root count has scale \(T/(nP Q^2)\), with logarithmic
and arbitrarily small power losses. For the degree-two
selector use the actual labels \((K,r)\) and genuine last
gap \(w=Q_3-P_3\) from the
[secant-conic note](adaptive-secant-plane-conics-and-critical-gcd.md).
Put
\[
                     g_{\rm crit}=\gcd(|w|,|f'(P_3)|),
                     \qquad f(X)=X^3+kX.
\]
The native large \(q\) is noncritical on the regular branch, so
\(q\nmid g_{\rm crit}\). For fixed nonmonic cubics use the
fixed integral affine depression as usual; its bad scale primes
are omitted. The purely algebraic valuation statements below
also allow \(k\) of polynomial height in the normalized coordinates.

## 1. One critical pair at the original affine record

Use the
[affine-record extremal hypothesis](extremal-affine-long-primitive-reduction.md):
on an actual progression of pitch \(g\), the eighth-power
Fourier moment of a subgroup of \(m\) roots is bounded by
\(O(M^\eta(T/n^5)g^{-\epsilon_0}m^5)\), for the fixed
record exponent \(\epsilon_0>0\). Truncate the pitch at
the root-height scale if necessary; the pitch of an active
group with distinct actual roots cannot exceed their height
diameter. This is the standard record statement also used
in the common-divisor and overlapping-divisor cuts.

First remove the \(O(1)\) roots at which \(f'=0\) exactly
if they occur in the selected slots. In the original
eight-distinct phase their collision count is \(O(M^\eta n^5)\):
choose five remaining roles, leaving an opposite-sign binary
completion. A zero opposite score on the injective working
piece is excluded by distinctness (or treat the shifted definite
binary norm). Its genuine prime labels have bounded
multiplicity on a fixed power band.

For \(g\ge G=M^\kappa\) and a residue \(b\bmod g\), define
\[
 A_{g,b}=\{x\in A:\ x\equiv b\bmod g,\quad
                    0\ne f'(x)\equiv0\bmod g\},
\]
where \(0\ne f'(x)\) means nonzero as an integer. Write
\(m_{g,b}=|A_{g,b}|\). Since each actual \(x\) labels only
divisors of its nonzero polynomial-height derivative,
\[
                       \sum_{g\ge G,b}m_{g,b}\ll M^\eta n .
\]
The second endpoint of an actual marked pair lies in the
same \(A_{g,b}\), since \(g\mid x-y\) and the derivative
has integer coefficients. For \(F_{g,b}\) the score phase
of this subset, enlarge the selected pair by positive
orthogonality to all signed pairs in that group.
Irrespective of the two slot signs, the pair-phase absolute
value is \(|F_{g,b}|^2\). Minkowski, followed by the local
affine-record eighth bound, gives
\[
\begin{aligned}
 \Big\|\sum_{g,b}|F_{g,b}|^2\Big\|_4
 &\ll M^\eta(T/n^5)^{1/4}G^{-\epsilon_0/4}
                          \sum_{g,b}m_{g,b}^{5/4}\\
 &\ll M^\eta T^{1/4}G^{-\epsilon_0/4}.
\end{aligned}
\]
Six unrestricted genuine phases have \(L^{4/3}\) product
norm at most \(T^{3/4}\). Thus the whole exact
eight-root subcount with one specified such pair is
\[
                       \ll M^\eta T G^{-\epsilon_0/4},
\]
apart from \(O(M^\eta n^5)\) for derivative zeros. Multiple
choices of witness \(g\) on a tuple only make this upper
larger. The argument allows all sign patterns on the pair.

## 2. Transfer must precede the smaller labelled square

In a genuine both-open marked inner block with roles
\((x,y,u,v)\), the actual native \(q\)-contact is \(x\leftrightarrow u\).
Demand \(g_{\rm crit}<G\) on this pair when defining the
inner bank, **before** the original mixed Cauchy. Every
deleted inner block in the mixed pairing against an actual outer
block has the one-pair mark of §1. Its existing \(p,q,s\)
labels all attach by divisors of true nonzero ordinary gaps,
so no full prime-band penalty appears in this upper.
This deletes
\[
                    O(M^\eta[T G^{-\epsilon_0/4}+n^5])
\]
from the original mixed lower \(T/P\) up to logarithms.
Choose \(a<\kappa\epsilon_0/2\) with a strict margin in
critical height, and \(a<\delta\), and take the divisor
losses sufficiently small. The deletion is then negligible.
One can repeat the original positive mixed Cauchy and the
ordered-row lock on the surviving inner bank, so the
forced six-root lower remains \(T/(nP Q^2)\) up to the
same conventional losses.

On the shared-bottom alternative, cancellation leaves
two native in-block \(q\)-contacts \(x_i\leftrightarrow u_i\)
and one cross-block contact between the two surviving bottom
roots. **Both native contacts** now have the asserted small
actual gcd, for any retained hexagon; this transfers also
to the common-\(q^2\) sector. One can designate either native
contact as the last pair of the existing adaptive conic theorem.
That theorem then counts a menu of at most \(J\) actual conics
after the three prescribed anchors by
\(M^\eta(1+JG)n^3\). For instance \(J\le n^\lambda\),
\(G=M^\kappa\), \(2\kappa+\lambda<\delta-a-2\beta\) with
a fixed margin suffice at the forced scale, provided the
larger original lower was preserved as above.

This transfer is **not** available for an arbitrary conic
forecast in the cross-block position. A bound for
pair-marked comparisons before the \(q\)-row lock, even
\(o(T/P^2)\), does not control the marked diagonal bins at
scale \(T/(P^2Q^2)\). Nor does relabelling the anchors
transport a supplied conic from one genuine last contact
to another.

## 3. On a conic, exact outside-support valuations

Take the regular anchors of the secant-conic note, so the
actual \(G_0(V)=A_0(V)+B_0(V)+C_0(V)\) is a monic
irreducible cubic. The quantity
\(\theta=C_0(V)/A_0(V)\) in \(\mathbb Q[V]/(G_0)\) is of
degree three. At an actual tuple write
\[
 D_3=3P_3^2+3P_3w+w^2+k,\qquad
 G_0(v)=-wD_3,\qquad
 K=\frac{w[3P_3+(1+r)w]}{D_3}.
\]
All displayed denominators are genuinely nonzero. On integral
anchors the coefficients have polynomial height.

Remove the independent \(K=0\) selector. For the remaining
nonzero integral conic \(\Phi(K,r)\), strip its formal powers
of \(K\), so its constant-in-\(K\) coefficient
\(\Phi_0(r)\) is nonzero. Its top nonzero \(K\)-coefficient
\(\Phi_j(r)\) is also nonzero. If \(j=0\), a nonempty conic
condition just prescribes at most two exact ratios \(r\),
already covered by the independent ratio selector; one may
assume \(j\ge1\). Both coefficient polynomials have degrees
at most two. There is a fixed nonzero polynomial-height
integer \(S\) whose prime support contains the bad anchor
and coefficient primes: start with \(6\operatorname{Res}(A_0,G_0)\),
and include the two nonzero resultants of \(G_0\) with the
evaluations \(\Phi_0(C_0/A_0),\Phi_j(C_0/A_0)\), cleared via
a sufficient power of \(A_0\). Nonvanishing follows from
the cubic field degree of \(\theta\).

At a prime \(\ell\nmid S\) dividing \(w\), \(A_0(v)\)
is a unit and \(r\equiv C_0(v)/A_0(v)\pmod\ell\), by
the actual score and the secant identity. Consequently
\(\Phi_0(r)\) and \(\Phi_j(r)\) are units and every other
coefficient has nonnegative valuation. If \(v_\ell(K)>0\)
the constant term is the unique lowest-valuation term in
\(\Phi(K,r)\); if \(v_\ell(K)<0\) the highest \(K\)-term
is uniquely lowest. Both contradict the exact equality,
so \(K\) is a unit at every such prime.

* **\(k\ne0\).** Include also the primes of \(k\) in \(S\).
  Write \(e=v_\ell(w)>0\). Since \(r\) is integral, the
  numerator of \(K\) initially has valuation at least \(e\),
  so \(D_3\equiv3P_3^2+k\equiv0\bmod\ell\). At a good
  prime \(P_3\) is therefore a unit. The bracket in the
  numerator is a unit, and the unit \(K\) gives
  \[
                   v_\ell(D_3)=e,\qquad v_\ell(G_0(v))=2e.
  \]
  In particular the outside-support part of \(|w|\) is
  itself entirely critical, with no loss of prime depth.

* **Pure cubes.** Include instead the nonzero resultant
  of \(G_0\) and \(C_0^2-C_0A_0+A_0^2\) in \(S\).
  If \(b=v_\ell(P_3)<e\), then \(D_3\) has valuation
  \(2b\) and the numerator of \(K\) has valuation \(e+b\).
  This contradicts the unit conclusion; hence
  \(\ell^e\mid P_3\). Put \(z=P_3/w\) locally, so \(z\)
  is \(\ell\)-integral and
  \[
              K=\frac{3z+1+r}{3z^2+3z+1}.
  \]
  If the denominator vanishes modulo \(\ell\), the numerator
  also vanishes; then \(3z=-1-r\) gives
  \(r^2-r+1=0\bmod\ell\), excluded by the extra resultant.
  Thus \(D_3/w^2\) is a unit and
  \[
                   v_\ell(D_3)=2e,\qquad v_\ell(G_0(v))=3e.
  \]
  In particular \(|w|/\gcd(|w|,|P_3|)\) is supported on
  the fixed prime support \(S\), so has a divisor-size
  menu by the bounded-height support bound. This strengthens
  the menu normalized by \(\gcd(|w|,3P_3^2)\), but does not
  fix the large genuine common divisor of the last two roots.

These are exact valuation statements at all primes outside
\(S\), not just superficial first residues. The native \(q\)
is necessarily in \(S\): all three genuine gaps are \(q\)-multiples,
so \(G_0(v)\equiv A_0(v)\equiv0\bmod q\).
A native \(q^2\) alignment cannot be treated as one of the
outside-support valuations here.

## 4. Only a top-tail cross-block bound at present

In the common-depth-two sector \(q^2\mid w\) and \(q\) is
noncritical. For \(g_{\rm crit}\ge G_1\), choose the actual
first endpoint and a divisor \(g=g_{\rm crit}\) of its
nonzero derivative. For each \(q\), a nonzero last gap must
be a multiple of \(q^2g\); there are \(O(M/(q^2g))\)
signed choices in the physical height interval. There
is **no plus-one term**, since the zero multiple is excluded.
Thus the last-pair budget aggregated over \(q\) is
\(O(M^\eta n M/(G_1 Q))\). Expose one more genuine
\(q\)-chord at cost \(O(M^\eta n^2/Q)\) at its given \(q\)
using the true light cap. The remaining nonzero exact binary
score has divisor-many completions. Attach \(p\) by divisors
of an actual own nonzero gap, not by freely summing it.
This gives
\[
                        O(M^\eta n^3 M/(G_1 Q^2)).
\]
At critical height this is negligible on the forced six-root
scale for \(G_1\ge n^{1+a-\delta+\xi}\) with \(\xi>0\)
fixed. This only cuts the top tail; at depth two the largest
possible critical gcd is \(O(M/Q^2)\), and the interval from
the small conic cutoff to the top-tail threshold remains open.
In particular no full cross-block pruning is inferred from
the original eight-root one-pair bound.
