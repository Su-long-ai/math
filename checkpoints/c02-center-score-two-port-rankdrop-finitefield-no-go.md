# C02 checkpoint — the center-score two-port Jacobian critical locus is not modularly thin

**Issue:** #23  
**Branch:** \`research/c02-projected-fiber-energy\`  
**Status:** EXACT FINITE-FIELD NO-GO / scope correction. The generic-rank theorem on main remains correct. Scalar eighth remains OPEN.

Main's
\`notes/integrator-center-score-two-port-generic-rank.md\`
proves that, after fixing two physical target chords, the rational map
\[
\Phi:(X,j_1,j_2)\longmapsto (C,Z,Q)
\]
has generic rank three for every fixed rational cubic.  Hence outside its
Jacobian critical hypersurface
\[
\mathfrak J=0
\]
a fixed \((C,Z,Q)\) has only \(O_P(1)\) center residues.

This checkpoint records an important limitation of that theorem:

> the modular critical hypersurface itself is genuinely large.  It cannot be
> paid merely because \(\mathfrak J\) is a nonzero bounded-degree
> polynomial, and even fixing the already-legitimate native score \(C\)
> does not make the critical locus uniformly finite.

For the pure cubic
\[
P(X)=X^3
\]
and the exact target-chord witness used by main,
\[
d_1=(11,7),\qquad d_2=(13,9),
\]
an exact finite-field automatic-differentiation enumeration gives:

| \(q\) | live center triples | \(\mathfrak J=0\) | represented \(C\)-values | largest fixed-\(C\) critical slice |
|---:|---:|---:|---:|---:|
| 23 | 8245 | 358 | 23 | 28 |
| 29 | 18143 | 643 | 29 | 46 |
| 41 | 55475 | 1449 | 41 | 67 |

Thus the live rank-drop set is already of order \(q^2\) at these primes,
and **every** native score \(C\in\mathbf F_q\) occurs on it.  A fixed-\(C\)
slice can have order \(q\) points.

The accompanying regression
\[
\texttt{experiments/c02\_center\_score\_rankdrop\_finitefield.py}
\]
recomputes the table from the defining physical functions; no symbolic
factorization or floating-point differentiation is used.

The correct successor is therefore not a Schwartz--Zippel/dimension count.
One must use information absent from the ambient modular center space:

1. the centers come from one actual root set of size \(n\);
2. they lie on one exact nonzero q-level;
3. they retain the fixed original p-row pair;
4. the synchronized book is globally root-private;
5. the same exact integer carrier is observed across the canonical prime
   supply.

If the physical points on \(\mathfrak J=0\) are rich, the missing theorem
must lift/classify that richness into a characteristic-zero bounded-degree
carrier and then use the existing cross-prime incidence payment.  If they
are not rich, the generic-rank theorem supplies the desired aggregate center
codegree.

No global \`STATUS.md\` / \`HANDOFF.md\` edit is made.

---

## 1. Exact functions used in the regression

Work over \(\mathbf F_q\), \(q>3\), with
\[
P(X)=X^3,\qquad
Q_0(a,b)=a^2+ab+b^2.
\]

For a source chord \(c=(x,y)\) and target chord \(d=(z,w)\), put
\[
j=x-y,\qquad r=z-w,
\]
\[
\zeta(c,d)
=
\bigl(P(x)-P(y)-P(z)+P(w)\bigr)\frac r{j-r},
\]
and
\[
\theta(c,d)
=
\frac{
Q_0(z,w)/Q_0(x,y)-r/j
}{
Q_0(w,y)/Q_0(z,x)-(w-y)/(z-x)
}.
\]

For
\[
c_1=(X,X-j_1),\qquad c_2=(X,X-j_2),
\]
and the fixed targets
\[
d_1=(11,7),\qquad d_2=(13,9),
\]
the three center coordinates are
\[
C=P(X-j_1)+P(X-j_2),
\]
\[
Z=-\zeta(c_1,d_1)+\zeta(c_2,d_2),
\]
\[
Q=\theta(c_2,d_2)\theta(c_1,d_1)^{-1}.
\]

The script evaluates all rational operations together with their exact three
partial derivatives
\[
\partial_X,\quad\partial_{j_1},\quad\partial_{j_2}
\]
inside \(\mathbf F_q\).  A triple is called **live** exactly when every
denominator appearing in these displayed rational functions is nonzero.
For each live triple it evaluates
\[
\mathfrak J
=
\det\frac{\partial(C,Z,Q)}
{\partial(X,j_1,j_2)}.
\]

So the reported critical points are on the same rational chart on which
main's generic-rank theorem is formulated.

---

## 2. Exact counts

The regression returns

\[
\begin{array}{c|rrrr}
q&
N_{\rm live}&
N_{\rm crit}&
|\{C:\exists\text{ critical point}\}|&
\max_C N_{\rm crit}(C)
\\\hline
23&8245&358&23&28\\
29&18143&643&29&46\\
41&55475&1449&41&67.
\end{array}
\]

In particular,
\[
\frac{N_{\rm crit}}{q^2}
=
0.676\ldots,\ 0.765\ldots,\ 0.862\ldots
\]
for these three witnesses.  The point is not to infer an asymptotic constant
from three primes; it is that a proposed **uniform** \(O(1)\) critical count
or fixed-\(C\) fibre theorem is already false on exact live examples.

Likewise the fixed-\(C\) maxima
\[
28,\ 46,\ 67
\]
rule out any use of the legitimate native score alone as a generic finite
slice of \(\mathfrak J=0\).

---

## 3. What remains valid from the generic-rank theorem

Nothing here contradicts the main theorem.

A nonzero Jacobian means exactly that
\[
\Phi
\]
is generically finite.  Its critical divisor is expected to have dimension
two in the three-dimensional center parameter space, and the finite data
above are consistent with that geometry.

Therefore the valid dichotomy remains:

### Generic branch
\[
\mathfrak J\ne0.
\]
Fixed
\[
(d_1,d_2,C,Z,Q)
\]
has \(O_P(1)\) center residues and only \(M^{o(1)}\) physical provenance.

### Critical branch
\[
\mathfrak J=0.
\]
No useful global point bound follows from bounded degree alone.

The new information is only that the second branch is not a cosmetic
exception and cannot be discarded by a modular dimension slogan.

---

## 4. Why fixed \(C\) is not enough

The native additive variable is already legitimately present:
once an outer record is fixed,
\[
\tau=C_{\rm outer}-C_{\rm center}
\]
fixes \(C_{\rm center}\).

It would therefore be attractive to combine the native \(\gamma\)-resolution
with \(\mathfrak J=0\) and claim a finite center fibre.

The table above directly rejects that shortcut.  Every \(C\) occurs on the
critical locus for all three primes, and some \(C\)-slices contain linearly
many live center triples.

So any successful use of the third coordinate \(C\) must be coupled to the
physical root-set / exact-level / cross-prime restrictions, not only to the
finite-field Jacobian equation.

---

## 5. Physical successor

The highest-value next theorem is now precise.

Fix one canonical root-private heavy strip and one outer-pair / role
refinement, so the two target chords \(d_1,d_2\) are literal physical
chords.  Let
\[
\mathcal C_{\rm crit}
\]
be the physical center records whose residue triples lie on
\[
\mathfrak J_{d_1,d_2}=0.
\]

Prove one of:

1. **thin physical critical set**
   \[
   |\mathcal C_{\rm crit}|
   \le K\,n^{-\eta}
   \]
   on every polynomial \(K\)-leaf book, with the original weights; or

2. **carrier inverse:** a power-rich \(\mathcal C_{\rm crit}\) contains a
   polynomial-size subset on one geometrically integral
   characteristic-zero curve of bounded degree, so
   \`notes/support-cross-prime-rich-carrier-incidence.md\`
   pays it.

The finite-field critical surface by itself is too large.  The saving has to
come from arithmetic realization.

