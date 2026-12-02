# A bounded-degree virtual-fibre inverse for the surviving exact rational branch labels

This is the next inverse after the
[collective nonrational-lift sieve](support-collective-nonrational-branch-alias-sieve.md).
It retains the same genuine \(p,t,q\), two absolute \(q\)-colours and
four original pads. It does **not** infer that shared branch aliases
carry the unrestricted local trace lower, or rule out the surviving
low-degree virtual carriers.

Use that note's actual simple canonical \((p,t)\) cell with
\(E\ge n^{1+\gamma}\) edges, different exact nonzero first scores
\(a=P(X)-P(Y)\), nonzero other chord scores, \(t\ne0,\ p\mid t\),
\(M\le n^B\) with fixed \(B\ge1\), and its original good \(q\)-bank.
Keep the same fixed depressed cubic \(P(X)=X^3+\kappa X\).
For nonpure \(P\), a label is the **exact rational** finite physical
branch coordinate \(z=W\), and for pure \(P\) it is an exact rational
finite nonzero **cube** branch coordinate \(z=W^3\), as before.
Each true edge has at most six such labels. Use only marked pairs
that share at least one such exact rational-lift label modulo their
actual \(q\), with the genuine \(q\mid a_e-a_f\ne0\).
The two exact labels need not be equal. Whole-\(q\) injectivity and the
branch leading/denominator units are retained. We call this the
rational-label overlap.

Fix \(\eta=\gamma/20\), shrinking constants if prior exponents
have subpower factors. **Inverse:** if the original marked raw
rational-label overlap is \(\gg E^2 n^{-\eta}\), some one irreducible
polynomial-height rational curve of total degree \(<D_0\), with
\(D_0=\lceil 48B\rceil+1\), contains
\[
             \gg n^{-5\eta/2}E
\]
exact rational points \((a,z)\) belonging to genuine distinct
edges of the same cell. Its defining polynomial \(F_0(a,Z)\)
necessarily satisfies
\[
               \operatorname{Res}_Z(F_0(t,Z),g_t(Z))=0,
 \quad
 g_t(Z)=
 \begin{cases}
 -4\kappa^3-27(P(Z)-t)^2 &\text{nonpure},\\
 -27(Z-t)^2 &\text{pure cube coordinate}.
 \end{cases}
\]
The specialization \(F_0(t,Z)\) is not identically zero.
Consequently the curve meets a particular explicit virtual fibre;
an arbitrary low-degree label graph not meeting it is insufficient.
The proof supplies a real local structure, not a global curve-cover
budget or a bound on the residual virtual-fibre case.

## 1. Distinct original primes propagate exact rational labels

Take labels \((e,z)\) as discrete vertices, without duplicating an
original marked atom more than a constant. Every marked branch alias
has at least one pair of such vertices with ordinary congruence in
both coordinates \((a,z)\) at the actual q. One actual ordered pair
of vertices has only \(O(1)\) admissible \(q\)'s by the nonzero true
score difference. At fixed target and \(q\), at most \(O(n)\)
eligible references can use the same score row, including the
bounded lift multiplicity, by the true whole-\(q\) root support and
simple graph. Thus the sampling proof in the nonrational-lift sieve
applies literally to this label graph of size \(O(E)\), and it
only needs the assigned actual \(q\), not a q-independent packing.

More explicitly set \(\varepsilon=n^{-\eta}\) and \(r=\lceil
n^{3\eta}\rceil\). From \(\gg\varepsilon E^2\) counts obtain
\(\gg\varepsilon E\) targets with \(\gg\varepsilon E\) true
reference neighbors. Sample \(r\) true reference labels. There is
a roster for which \(\gg\varepsilon E\) targets each have
\(\gg r\varepsilon\) distinct native-to-them actual \(q\)-hits:
the duplicate-label probability is \(O(r^2 n/E)=o(1)\), and
the expected number of hits grows as \(r\varepsilon\).
If labels of one edge occur more than once, the fixed multiplicity
only changes constants. If there are fewer available label
vertices than \(E\), add isolated unused reference entries; this
does not improve the average or manufacture a prime match.

Interpolate \(F(a,Z)\ne0\) of bidegree \(d,d\) with \(d\asymp
\sqrt r\), vanishing at all sampled exact rational label points.
There are at most \(r\) conditions; choose at least \(2r\) monomials
and clear each evaluation denominator row. As before, the elementary
integer Siegel argument gives coefficient height \(M^{O(d)}\).
At every actual q-hit the reduction of the reference rational
branch label equals that of the target, and the two actual scores
are congruent. All denominators of the particular branch values
are units at that q. Consequently \(q\) divides the numerator
of \(F(a_f,z_f)\). Its height is \(M^{O(d)}\) by the rational height
bound below. The \(\gg n^{2\eta}\) distinct labels overwhelm that
height, since \(d\asymp n^{1.5\eta}\), \(q\ge n^c\), and
\(M\le n^B\). Thus the **chosen rational label** of the target lies
exactly on \(F\); there is no lost link through some other conjugate
or branch of its polynomial.

## 2. Uniform height and removal of large-degree factors

All exact label points have projective height
\[
                          H([a:z:1])\ll_P M^{12}.
\]
Indeed for the true integer moments \(H,C,D\) (of sizes
\(O_P(M),O_P(M^2),O_P(M^3)\)) the raw branch discriminant has
coefficients of height \(O_P(M^{12})\) and leading coefficient
of height \(O_P(M^6)\) in its retained standard degree
(six in the physical model or two in the pure cube model).
For nonpure the degree-six coefficient is
\(81C^2H^2-108DH^3\). In the pure case the complete branch
polynomial is
\[
 (81C^2H^2-108DH^3)Z^2
       +(108C^3-162DCH)tZ-27D^2t^2 .
\]
If the latter degree drops, its actual leading coefficient is
of height at most \(O_P(M^9)\), still enough for the displayed
projective bound; a constant gives no finite labels. The standard
nonpure three-simple-infinity gate keeps degree six. Write
\(z=u/v\) in lowest terms, \(u,v\in\mathbb Z,\ v\ne0\).
The rational-root theorem bounds \(|u|\) by the absolute
nonzero constant term (factor out any powers of \(Z\) first),
and \(|v|\) by the absolute actual leading coefficient.
For \(z=0\) the height estimate is immediate. Now
\([a:z:1]=[av:u:v]\) with \(|a|=O_P(M^3)\), giving the claimed
height even on the allowed pure degree drop.

By [Binyamini–Cluckers–Kato, Theorem 1](https://arxiv.org/pdf/2401.03982#page=2),
a degree-\(m\) irreducible curve over \(\mathbb Q\) has
\(O(m^2 H^{2/m}(\log H)^{12})\) rational projective points of
height at most \(H\), with uniform constants. Apply this to the
projective closures of irreducible factors of \(F\), not to an
ambient square or a finite-field fibre. For \(m\ge D_0\),
\(H^{2/m}\ll_P n^{1/2+o(1)}\). The sum of squared factor
degrees is \(O(d^2)\), so all the high-degree factors
account for \(O(n^{1/2+3\eta+o(1)})\) targets, negligible
relative to \(\varepsilon E\). One of at most \(O(d)\)
remaining factors contains \(\gg\varepsilon E/d\) rational
label points, thus the same order of true edges since an
edge has boundedly many labels. A factor independent of \(Z\)
cannot be rich, because the exact \(a\)'s are distinct.

A chosen bounded-degree heavy factor has a primitive integer
equation of polynomial height, independent of any growth of the
interpolation degree. Given more than \(m^2\) of its exact label
points, a degree-\(m\) homogeneous equation vanishing at all
of them must be a scalar multiple by Bézout and irreducibility.
Select a basis of at most \(\binom{m+2}{2}-1\) independent
evaluation rows, clear projective coordinates of their
polynomial heights, and compute the null-space generator by
bounded-size integer minors. This is a height statement about
the actual labels, not about factors of growing-height \(F\).

## 3. An exact moving-branch cut off the virtual fibre

Fix any bounded-degree, polynomial-height \(F_0(a,Z)\)
at the given exact \(t\). Suppose the literal true edge has
an exact branch \(z\) with \(F_0(a,z)=0\). This paragraph
does not require rationality of \(z\). Put
\[
       \lambda=A-B,\qquad \Lambda=(A-B)(A-Y).
\]
The [exact branch norm identities](support-exact-single-branch-and-true-modular-alias.md)
give \(C=-H^2+2\Lambda,\ D=H^3+3(B+Y-2X)\Lambda\),
and \(\gcd(\lambda,H)\mid t\). Also \(a\equiv t\pmod\lambda\),
by the exact level \(a+P(A)-P(B)=t\).
The raw branch polynomial \(B_{\rm raw}(Z)\) therefore satisfies
\[
                 B_{\rm raw}(Z)\equiv H^6 g_t(Z)\pmod\lambda .
\]
In nonpure physical coordinates this is the virtual cubic norm
identity; in the pure cube coordinate it follows by substituting
\(C=-H^2,D=H^3\) into the explicit quadratic above.

The exact common root makes the Sylvester resultant of
\(F_0(a,Z)\) and \(B_{\rm raw}(Z)\) zero. Use the fixed padded
degrees \(d_0=\deg_Z F_0\) and \(k_0=6\) or 2 for the two
forms. The determinant is still zero at the exact common root,
including any actual drop of the leading coefficient.
Reducing the same determinant modulo \(\lambda\) replaces
the first form by \(F_0(t,Z)\), and the second by \(H^6g_t(Z)\).
If \(F_0(t,Z)\) has degree \(d_1\le d_0\) and is not zero,
the padded resultant is, up to sign,
\[
 H^{6d_0}(-27)^{d_0-d_1}
                       \operatorname{Res}_Z(F_0(t,Z),g_t(Z)).
\]
This is the ordinary padding factor from the true constant
leading coefficient \(-27\) of \(g_t\); it gives no division
with a possibly nonunit evaluated coefficient.
Thus whenever the displayed resultant is nonzero,
\(|\lambda|\) divides a fixed nonzero polynomial-height
integer: absorb the \(H^{6d_0}\) factor using
\(\gcd(\lambda,H)\mid t\) prime by prime. If \(H=0\),
one already has \(\lambda\mid t\).

Choose the corresponding nonzero \(\lambda\) by divisors and
one actual companion endpoint \(B\) in at most \(n\) ways.
Then \(A=B+\lambda\) is fixed, its exact score fixes the
other nonzero score, and the actual \(X,Y\) come from the usual
divisor and quadratic bound. Hence any fixed \(F_0\) avoiding
the virtual fibre can contain only \(n^{1+o(1)}\) true edges.
An irreducible heavy \(F_0\) cannot specialize identically to
zero at \(a=t\), since otherwise \(a-t\) is a factor and
all its true companion scores would vanish. This proves
the compulsory virtual intersection in the inverse.

## 4. The nonpure virtual fibre is usually itself degree six

This last refinement uses fixed \(\kappa\ne0\). Let
\(c\) satisfy \(3c^2+\kappa=0\). If \(c\notin\mathbb Q\),
\(g_t(Z)\) is irreducible over \(\mathbb Q\) outside
\(O_\kappa(1)\) true levels. Put \(K=\mathbb Q(c)\).
A reducible cubic \(P(Z)-t-P(c)\) over \(K\) has a root
\(Z=s+r c\in K\). Both coefficients \(s,r\) have
bounded denominators depending only on \(\kappa\):
multiply the root by a fixed integer to make the monic
equation algebraic-integral, then use a fixed integral
basis for \(K\). Comparing coefficients of \(c\) gives
\[
                  9s^2r=\kappa(r-1)^2(r+2).
\]
If \(S=j s,R=j r\) are integers in the fixed denominator,
then \(R\ne0\) divides \(2\kappa j^3\) by that equation.
Thus \(S,R\), and hence \(t\), have only finitely many
possibilities. Otherwise the cubic is irreducible over \(K\);
and \(c\in\mathbb Q(Z)\), since \(P(Z)-t=P(c)=2\kappa c/3\).
Then \(Z\) has degree six over \(\mathbb Q\), proving the
claim. Any heavy \(F_0\) from that nonpure case must have
\(\deg_Z F_0\ge6\).

If \(c\in\mathbb Q\), the two virtual cubics are each
irreducible over \(\mathbb Q\) except on the rational
virtual levels \(t=P(z)-P(c)\) already paid in the
[exact branch note](support-exact-single-branch-and-true-modular-alias.md#2-virtual-named-values-introduce-no-unpaid-exact-exception).
Outside them the lower bound is \(\deg_Z F_0\ge3\).
For pure \(P\) the compulsory virtual point is simply
\((a,Z)=(t,t)\).

Neither this degree restriction nor the original four
pads prove that a heavy virtual curve cannot survive.
This is not a global inverse on arbitrary eight-root
support: when used with the local row dyadic, one may first
convert a locally substantial weighted rational-label overlap
to the stated raw threshold using the same four original pads,
but the single bounded-degree curve is supplied separately
inside that very cell. The branch-disjoint part of the trace
is outside this result as well.
[Exact rational-label and virtual-resultant regression](../experiments/check_support_collective_rational_branch_virtual.js).
