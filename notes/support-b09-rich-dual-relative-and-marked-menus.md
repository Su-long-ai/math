# Origin-wise literal holonomy lists reach the full-space three-reference exponent

**Status: proved for the true, unchanged native short-C4 transition
graph.** The sharper
[fixed-value three-reference graph estimate](https://github.com/Su-long-ai/math/blob/94e65813c01f82fd5e746d200e0a98e657f23737/notes/b09-three-reference-principal-incidence.md)
extends to arbitrary per-origin \(K\)-lists of field values:
\[
 e_{\rm list}\ll M^{o(1)}(K N^{5/3}+nN).
\]
No list may depend on the unread partner. The proof does not transplant a
fixed value to the opposite orientation. It uses three genuinely
compatible dual seeds on each rich full-space curve and two prescribed
**relative** ratios. A further fourth-reference application improves the
weighted average of the original literal short \(H\) Mellin fourth to
\(M^{o(1)}n^{-2/3}\) for diffuse marginals on \(N\asymp n^2\) true
transitions. This is not a fixed-character estimate or an old signed
source lower. Main scalar theorem OPEN.

## 1. The relative three-reference lemma at shared target head/cofactor

Use the same \(f,Q,d,\phi\) as in the all-prime proof and
[earlier three-reference relative lemma](https://github.com/Su-long-ai/math/blob/527c2a4bc653de393131fdf1a25d21abacd137a6/notes/support-b09-three-reference-relative-holonomy.md).
Original reference transitions \(E_i=(a_i,b_i)\) have
\(a_i=(x_i,y_i), b_i=(X_i,Y_i)\), and the candidate has
\(c=(u,v),e=(z,w)\), with the same exact nonzero increment and its
reduction \(d(e)=d(c)+T\). The good physical prime and signed root/score
dictionary are unchanged. In particular all native chord gaps/scores
on these private records are nonzero. Put \(P_i=\phi(a_i,c)\phi(b_i,e)\).
Two prescribed ratios \(P_i/P_1=\lambda_i\ne0\), \(i=2,3\), are the
same as two prescribed \(H(E_i,F)/H(E_1,F)\), since the common target
vertical factor cancels.

For this refinement it is enough to have
\(f(x_i)\ne f(x_1)\) for \(i=2,3\), \(b_i\ne b_1\), and derivative
units at the required reference endpoints (take all);
assume also
\[
 f(X_i)\ne f(x_1)+T\quad(i=2,3).
\]
Choose a regular root \(\alpha\) of \(Q(\alpha,x_1)=0\) with
\(\alpha\ne x_1\), and require the following \(B^\alpha\) values
for \(a_2,a_3\) to be different:
\[
 B^\alpha(x,y)=\alpha+Q(x,y)/(x-y)-y+Q(\alpha,x)/(\alpha-x).
\]
Here “regular root” means \(f'(\alpha)\ne0\). It is enough to exclude
\(f(x_1)\) in the bounded critical-value set. Unlike the earlier
lemma there is **no** inequality required between \(X_2,X_3\) or
between the two target cofactor values.

The proof follows the same specialization \(u=\alpha\) with \(v\)
transcendental, assuming a component dominates the candidate first-chord
plane. Both \(\phi(b_1,e)/\phi(b_i,e)\) have poles because
\(\phi(a_1,c)\) vanishes and the other two source factors are units.
As in the earlier lemma \(e\) cannot diverge (all target reference
phases would have equal orders); \(d(e)\) has a nonconstant generic
finite residue. If the specialized first switch denominator is zero,
its absolutely irreducible cubic and the order-two score pole give
the same cubic field-intersection contradiction as before. On this
cubic the other target switches do not vanish identically: their cubic
leading forms are identical but coefficients of \(z^2,w^2\) identify
both endpoints, and \(b_i\ne b_1\).

Otherwise both second and third target numerators vanish at
specialization. A head zero and an ordinary zero together force
\(z\) constant and then \(w\) algebraic constant (the ordinary
determinant is quadratic in \(w\) with nonzero leading coefficient),
impossible. The two remaining cases, previously excluded, are as follows.

* **Both head factors zero.** They coincide as polynomials and may be
  cancelled in the exact ratio \(\phi(b_2,e)/\phi(b_3,e)\).
  At the residue \(z=\beta\) is constant and
  \(f(w)=f(v)+f(\beta)-f(x_1)-T\), with nonzero final shift.
  This cubic equation in \(v\) has no root in \(\bar k(w)\): a rational
  root could have poles only at \(w=\infty\), hence would be affine
  \(aw+b\) by degree comparison; the quadratic coefficient forces
  \(b=0\), contradicting the nonzero constant shift.
  Thus \(\bar k(w)\cap\bar k(v)=\bar k(f(v))\) in the compositum.
  The remaining target ratio is a nonzero rational function of \(w\):
  the ordinary numerators have quadratic leading units, and both switch
  denominators are nonzero polynomials in \(w\) (if \(\beta=X_i\)
  use their linear coefficient \(-f'(X_i)\ne0\)).
* **Both ordinary determinants zero.** Put \(r=z-w\), \(s=z+w\).
  Their normalized cofactors must agree at a nonzero \(K\);
  both numerator factors \(Q(z,w)-Kr\) can be cancelled in the target
  ratio. The remainder is a nonzero rational function on an irreducible
  component of \(3s^2=4Kr-r^2-4\kappa\): \(z\) is nonconstant there,
  the two switch divisors are irreducible cubics by the derivative
  conditions, and neither contains a component of this conic.
  Every component has a place with \(r\) a simple pole: the two distinct
  projective intersections at infinity have \(r\ne0\) and are transverse
  (including the reducible conic). Now \(d(e)=Kr^2\) and
  \(f(v)=\mathrm{constant}-Kr^2\) has a pole of order two, so the cubic
  in \(v\) is irreducible over the component field. Its intersection
  with \(\bar k(v)\) is again \(\bar k(f(v))\).

In each case \(P_2/P_3=\lambda_2/\lambda_3\) therefore forces
\(\phi(a_2,(\alpha,v))/\phi(a_3,(\alpha,v))\) to be rational in \(f(v)\).
Its normalized \(v^{-1}\) coefficient is the nonzero difference of
the two \(B^\alpha\)'s, while a rational function of \(f(v)\) with
finite nonzero limit cannot have this term. This proves non-dominance
with the weaker flags. The projected proper locus costs \(O(n)\)
raw first chords and \(L=M^{o(1)}\) true second-chord lifts via the
same **exact** increment. Moreover the live full-space locus consists
of boundedly many curves/points of bounded degree: for a fixed first
candidate chord, the
[all-score nonconstant relative kernel](https://github.com/Su-long-ai/math/blob/f7deef935798ce17e86e1e16fafcbab684887ebf/notes/support-b09-adjacent-generic-projection-separation.md)
for \(b_1\ne b_2\) forces only boundedly many algebraic second chords.
Do not use the true score divisor bound as a substitute for this latter
algebraic step.

For a general physical neighbour roster of size \(s\), this relative
lemma discards \(O(Ln s^2)\) triples: remove the aggregate \(O(Ln)\)
critical rows, impose the bounded-degree one-head conflict
\(O(Ln)\) for subsequent rows, and enforce the target noncoincidences
\(f(X_i)\ne f(x_1)+T\) by fixing their respective true head residues
(\(O(Ln)\) choices). For fixed first two surviving references and
\(\alpha\), the \(B^\alpha\) equality excludes \(O(Ln)\) thirds: fix
\(x_3\), then \(B^\alpha(x_3,y_3)\) has a simple pole at \(y_3=x_3\)
of nonzero coefficient \(f'(x_3)\), hence takes a prescribed value at
only boundedly many \(y_3\)'s. In a weighted roster all these counts
can be used before losing a power by charging their individual
maximum physical row weights.

## 2. Three clean dual seeds exist on every physically rich full-space curve

Use the compatibility notion and \(O(L)\) pair-conflict ledger from
the fixed-value theorem: the two heads together, or one entire
corresponding leg, recover all but \(O(L)\) true transition labels.
On any irreducible full-space curve \(C\) with more than \(C_0L\) true
vertices, at least one of the two head coordinates varies. Both
constant would fix the true head pair and hence leave \(O(L)\)
possibilities (the exact residual tail score is nonzero on the
private chart). If necessary swap the two legs of every transition,
including the unknown dual row. This swaps \(T\) with \(-T\) and
leaves \(H\) unchanged (the two vertical signs cancel and the
horizontal factors exchange). The first head \(x\) now varies on \(C\).
For fixed \(\alpha\ne\beta\) use
\[
 B^\alpha(x,y)-B^\beta(x,y)=
       \beta-\alpha-\frac{f'(\alpha)}{x-\alpha}
                         +\frac{f'(\beta)}{x-\beta}.
\]
If both are regular, the right side has a private pole as a rational
function of the nonconstant \(x\). Thus **at most one** regular
\(\alpha\) makes \(B^\alpha\) constant on \(C\).
Choose the first dual point avoiding the finitely many bad \(x_1\)
values, including \(f(x_1)+T\) equal to the target head score if that
head is constant on \(C\). The fixed first head has two distinct
regular companions \(\alpha\) (avoid critical values), at least one
giving nonconstant \(B^\alpha\) on \(C\).
Then choose two further compatible dual vertices, with first head
different from the first, and \(f(X_i)\ne f(x_1)+T\). If the target
head varies on \(C\), the latter removes only boundedly many modular
points once \(x_1\) is fixed. Require the two \(B^\alpha\) values
different and finite. Nonconstancy makes this a bounded-point deletion,
not a global \(O(n)\) deletion on that curve. Each modular point has
at most \(L\) possible physical labels (one for bare transitions).

These choices can be greedily repeated for any bounded number of
pairwise disjoint triples, taking \(C_0\) sufficiently large. All
prohibited algebraic fibres have uniformly bounded degrees; all
additional prescribed physical incompatibilities cost \(O(L)\) per
already selected point. Consequently, whenever an unknown third
equation contains \(C\) and has a nonempty live part on \(C\), at
least one preselected good triple survives its boundedly many
non-live algebraic points. Static physical edge masks can be ignored
in making this **upper**. This is why the earlier broad global
\(O(Ln)\) bad-head estimates need not be applied inside a curve.

## 3. Arbitrary per-origin finite lists

Expand the left shore to labelled references \((E,h)\) with
\(h\in\mathcal L(E)\), maximum list size \(K\). An actual target \(F\)
has at most one labelled neighbour over any given physical \(E\)
because its native holonomy is a single field value. For two compatible
labelled references \((E_1,h_1),(E_2,h_2)\), the fixed-value proof gives a
bounded-degree union of full-space points and curves: its local
two-reference geometry accepts arbitrary nonzero constants for the
two rows by dividing their respective row units, and its finite
algebraic output-fibre step does not depend on those constants.

A third equation \(H(E_3,\cdot)=h_3\) not containing a live component
has \(O(L)\) true common neighbours there by Bézout. On a physically
light component the same bound is automatic. If it contains a rich
live component, three preselected dual vertices \(F_i\) from §2 give
\[
 H(F_2,E_3)/H(F_1,E_3)=H(F_3,E_3)/H(F_1,E_3)=1.
\]
These ratios follow from symmetry of the **original** \(H\), not from
a prescribed dual value \(h_3\). Section 1 gives \(O(Ln)\) possible
\(E_3\). For each \(E_3\) and each contained component there is at most
one constant label \(h_3\); hence the labelled bad-third budget is
also \(O(Ln)\) per compatible labelled pair, independently of \(K\).

At each target of degree \(d\gg Ln\), a fixed fraction of the ordered
triples of neighbour labels are good, because there are only \(O(L)\)
incompatible neighbours per first label and \(O(Ln)\) bad thirds per
compatible labelled pair. A good triple appears at \(O(L)\) targets.
Summing and applying Hölder, with at most \(K N_L\) left labels and
\(N_R\) targets, gives
\[
 e_{\rm list}\ll M^{o(1)}(K N_L N_R^{2/3}+nN_R).
\]
The original short-C4 graph is a static subgraph of this exact graph:
after an opposite pair there are only \(L^{O(1)}\) genuine completions,
not a new book. Applying this separately in the two original opposite
pairs costs a relative
\(M^{o(1)}(K n^4/U^{7/3}+n^5/U^3)\) in the
[true full-hole positive lower](https://github.com/Su-long-ai/math/blob/48b08a75d92dfddb53725ddeaffc78c6fcf1a57d/notes/support-high-marked-c4-holonomy-anti-concentration.md).
It improves the constant-\(K\) threshold to \(U\ge n^{12/7+\eta}\)
and allows \(K\le n^{2/3-\varepsilon}\) at \(U\asymp n^2\).
This does not include forecasts depending on the unread partner or on
its variable score.

## 4. Fourth-reference relative incidence and the weighted true Mellin fourth

Instead freeze a clean triple \(E_1,E_2,E_3\) with two prescribed
relative values \(H(E_i,F)/H(E_1,F)\). By §1 its full-space components
are curves/points. A fourth relative constraint
\(H(E_4,F)/H(E_1,F)=\lambda_4\) can contain a rich component only if its
three live dual seeds satisfy
\[
 H(F_j,E_4)/H(F_1,E_4)=H(F_j,E_1)/H(F_1,E_1),\quad j=2,3.
\]
The two RHS's are fixed by the genuine seeds and first reference;
the same sharper relative lemma costs \(O(Ln)\) choices of \(E_4\),
even if \(\lambda_4\) is not prescribed in advance. Outside these
refinements the four rows with prescribed values have at most \(O(L)\)
candidate \(F\)'s. In particular arbitrary pure multiplicative
row-times-column gauges are now hit by
\[
 e_{\rm gauge}\ll M^{o(1)}(N_L N_R^{3/4}+nN_R)
\]
edges: among each high-degree target's row roster choose a good triple
and then a good fourth, and the three target ratios are fixed by the
row gauges. On the raw top C4 dyad this is \(M^{o(1)}n^{-1/2}\)
relative, and still is not an arbitrary-character operator norm.

For the weighted spectral application, preserve the original kernel
\(A_\chi(E,F)=W_{EF}\chi(H(E,F))\) of one actual opposite pairing, with
arbitrary static \(|W_{EF}|\le\sqrt{b_E c_F}\) and \(B=\sum b_E\),
\(C=\sum c_F\). As in the earlier note the exact all-character
average is bounded by the balanced weighted rectangles
\[
 D_2=\sum_{F,F'}c_Fc_{F'}\sum_h m_{F,F'}(h)^2,\qquad
 m_{F,F'}(h)=\sum_{\substack{E\ {\rm live\ on\ both}\\
                     H(E,F)/H(E,F')=h}} b_E .
\]
For bins of mass \(w\le C_0 Ln\|b\|_\infty\), use
\(D_2^{\rm low}\le C_0 Ln\|b\|_\infty\,B C^2\).
In each taller bin, at least a fixed fraction of its ordered
\(b\)-weighted quadruples are good: in deciding this, use the actual
\(F\) to pin down the first two relative values as soon as its first
three references are chosen. Bad first triples and bad fourth rows
cost at most \(O(Ln\|b\|_\infty)\) weight per already clean prefix,
so each exclusion is small **within the same bin**. A good quadruple
and fixed \(F\) determine all three relative values, thus \(O(L)\)
actual \(F'\)'s. Summing with the unchanged weights,
\(D_4^{\rm high}\ll L\|c\|_\infty C B^4\).
The value of \(h\) is already fixed by any one of those actual rows,
so there is no extra sum over \(p-1\) values in this estimate. Finally
\(D_1\le BC^2\) and \(D_2^{\rm high}\le
D_1^{2/3}(D_4^{\rm high})^{1/3}\), giving
\[
 \frac1{p-1}\sum_\chi\|A_\chi\|_{S_4}^4
 \ll B^2 C^2
 \min\left\{1,\ Ln\frac{\|b\|_\infty}{B}
                    +\left(L\frac{\|c\|_\infty}{C}\right)^{1/3}\right\}.
\]
A bound with interchanged shores follows by transposing the same
actual kernel. At diffuse root-scale \(N\asymp n^2\) this improves
the earlier \(n^{-1/2+o(1)}\) average to \(n^{-2/3+o(1)}\).
It permits arbitrary static signs and masks under the stated envelope;
it neither lets that envelope depend on the averaged \(\chi\) nor
asserts the missing positive-to-old-signed transfer.

[Exact finite-field regression](https://github.com/Su-long-ai/math/blob/026a3c02bbddd4179392ee7eac4cd174419661ff/experiments/check_support_b09_rich_dual_relative_flags.js)
tests 126 eligible triples with a shared target head and 124 with
equal target cofactor but distinct heads, at six primes, three
depressed coefficients, and both zero and nonzero increment reductions.
It checks the regular-parameter subtraction used in §2 and probes
523533 live candidates; these computations are not the dimension proof.
