# Fixed original mixed modes on arbitrary supplied native gap curves

This is a local fixed-mode refinement of the [fixed product
receiver](https://github.com/Su-long-ai/math/commit/a7bca85d89001828c704f496b094486222d15fe7)
on the **same** original eight-root checkerboard. It applies to any
two supplied bounded-degree actual native gap curves, at one
\(p\mid t\ne0\), using product star weights with their original
first and second records. It does not supply concentration on
those curves, does not bound an arbitrary coupled edge mask, and
does not improve the Haar theorem for dispersed original rows.
The unrestricted scalar eighth remains **OPEN**.

## 1. Actual curve charts and what is completed

Use the original signed raw/score-injective bank. Keep the original first and second matchings \((a,b),(c,d)\)
with native gaps \((j,k),(r,s)\) and common within-record native
scores \(g,h\), respectively, at the same exact \(t\). Fix a
source gap curve \(\Gamma_I\) and a target gap curve
\(\Gamma_J:F(r,s)=0\), each of degree at most \(D\) and with both
gap projections nonconstant. Work on one geometric component
at a time, in good characteristic \(p>\max(5,D)\).
A geometric component not preserved by Frobenius has only
\(O_D(1)\) native gap pairs (intersect with its conjugate);
these cost \(O_D(nL)\) real rows by the original gap decoder.
A constant-gap component is likewise \(O(nL)\), by choosing
one actual endpoint of that chord, reading its mate by raw
injection, and using the exact \(t\) and binary divisor lift
in the other chord. These low charts are not claimed to
give a normalized fixed-character gain.

As before only the columns are completed *after* Cauchy--Schwarz.
At each completed first target coordinate \(y=c_{\rm tail}\),
put \(x=c_{\rm head},r=x-y\), retain the one true curve equation
\(F(r,s)=0\), and take
\[
 h=f(x)-f(y),\qquad
 3sV^2=4h-s^3-4\kappa s,\qquad d=((V+s)/2,(V-s)/2)
\]
on the live nonzero-gap chart. Each such fiber is a bounded-degree
curve with \(O_D(p)\) field points; its geometric components
dominate the underlying gap curve (the quadratic in \(V\) is
monic after localization and both gap projections vary).
The full completed surface has \(O_D(p^2)\) field points,
not the Cartesian space of two freely picked target chords.
Lines \(s=\pm r\) (and the corresponding source lines) are
already dead for the original vertical ordinary numerator at
equal native score and are omitted.

Define the cubic score polynomial in a true signed gap by
\[
 H_\alpha(r)= f(\alpha)-f(\alpha-r)
            =r^3-3\alpha r^2+(3\alpha^2+\kappa)r .
\]
In the vertical specialization \(x=\alpha=a_{\rm head}\)
of a pair of distinct reference heads, the first phase
supplies simple private Kummer order as in the fixed-product
case. On a possibly reducible vertical residue curve the true
second score is \(h=H_\alpha(r)\). We next control factor
cancellation without assuming that either gap is rational in
the other. All actual reference endpoints with critical
\(f'\) may be deleted at \(O_D(nL)\) physical rows.

## 2. Three literal possibilities for cancellation

* **Second-head factor.** If on a vertical residue component
  \(f(d_{\rm head})=f(b_{\rm head})\) identically, then
  \(d_{\rm head}=\beta\) is constant there, and
  \(H_\alpha(r)=H_\beta(s)\) on \(F=0\).
  For a fixed \(\alpha\) there is at most one \(\beta\):
  the difference of two distinct \(H_\beta\)'s cannot
  vanish as the variable \(s\) varies. If \(\deg F\ge3\),
  at most one \(\alpha\) is possible, because subtracting
  two cases gives a nonzero polynomial of degree at most
  two on an irreducible higher-degree curve. If \(\deg F=2\),
  at most two \(\alpha\)'s are possible: with three, subtract
  one fixed case from each of the other two. The resulting
  quadratics would both be scalar multiples of \(F\), but
  their \(r^2:r\) coefficient ratio is different
  (the ratio of the \(r\) coefficient to the \(r^2\)
  coefficient is minus the sum of the two first-head values).
  
  If \(F\) is a line with both projections nonconstant write
  \(s=\lambda r+\mu\), \(\lambda\ne0\). With
  \(y=\alpha-r\), the opposite tail is
  \(\lambda y+\beta-\lambda\alpha-\mu\).
  Comparing the four coefficients in
  \(f(\alpha)-f(y)=f(\beta)-f(\lambda y+\beta-\lambda\alpha-\mu)\)
  gives \(\lambda^3=1,\ \beta=\lambda\alpha+\mu,\
  \kappa(\lambda-1)=0,\ f(\beta)=f(\alpha)\).
  If \(\mu\ne0\) the last is a genuine quadratic in \(\alpha\).
  If \(\mu=0\), either these conditions fail, or the entire
  native gap line forces \(d=(\lambda x,\lambda y)\) or
  \(d=(-\lambda y,-\lambda x)\) on the field chart:
  those are the two quadratic completions of a score and
  a gap. The score values are the original direct or
  reflected-reverse pair, respectively. On the original
  **signed-score-injective** actual bank, the first option
  makes the two actual chords identical, incompatible with
  \(t\ne0\) over the integers; the second option is excluded
  by the signed score mask. These exceptional lines have
  no live physical rows. This is the only place where the
  signed, rather than ordinary, score mask is needed.
* **Second ordinary determinant.** Its vanishing on a
  vertical residue component would give
  \(H_\alpha(r)=c s^2\) on \(F=0\) for a constant \(c\ne0\)
  fixed by the literal source chord. At most one \(\alpha\)
  can work: two resulting monic cubics in the variable \(r\)
  would be proportional, hence equal, which fixes their
  quadratic coefficient \(-3\alpha\).
* **Second switch determinant.** For the actual fixed
  \(b=(X,Y)\) with \(f'(X)f'(Y)\ne0\) and gap \(k=X-Y\ne0\),
  the literal switch plane cubic is irreducible. This is the
  [original two-degree-two-map argument](https://github.com/Su-long-ai/math/blob/4b2d4a7b012c1b126b2217c822dd206d030f794a/notes/b09-all-prime-irreducible-residue-curve.md#step-b-2-is-geometrically-irreducible):
  the maps \(Q(v,X)/(v-X)\) and \(Q(w,Y)/(w-Y)\) have
  different branch pairs and their fiber product is integral.
  On its diagonal infinity branch \(w=v+2k+O(1/v)\),
  so its gap \(s\to-2k\) is finite and nonzero while its
  native score \(h=f(v)-f(w)\) has a pole of order two.
  If a vertical residue component mapped into this
  switch cubic, its nonconstant gap forces a dominant map
  of curves. The diagonal infinity place lifts. The equality
  \(h=H_\alpha(r)\) forces \(r\) to diverge at that lifted
  place. From \(F(r,s)=0\), the leading coefficient of \(F\)
  as a polynomial in \(r\) must therefore vanish at \(s=-2k\).
  That is a fixed \(O_D(1)\) menu for the **actual source
  gap**, depending only on the supplied target gap curve.
  It does not require either coordinate projection of the
  target curve to be finite on the entire affine line.

For the fixed target curve, the head and ordinary exceptions
are bounded native head menus, and the switch exceptions are
bounded native gap menus. Fixing one actual source head costs
\(O(nL)\) real source rows at the original level (choose its
mate and use the exact opposite score); fixing a native
nonzero gap has the same bound by raw injection. Trim them
on **both** source ports using the same statements with
\(r,s\) exchanged. This gives a bounded \(O_D(nL)\) trim
for one supplied block pair. No estimate here simultaneously
charges an unbounded unprovided collection of such charts.

## 3. Good mixed Gram and exact treatment of shared heads

After these trims every geometric residue component at the
tested private head has a unit second relative phase. There
are boundedly many exceptional tail values: a zero or pole
on an otherwise live residue component is a fixed-degree
intersection; projection \(F\to\mathbb P^1_r\) is generically
separable for large good \(p\) and its bad fibers are bounded;
and the square-root \(V\) only ramifies at boundedly many
residue points. For this last assertion the radicand cannot
vanish identically on a residue component: it would force
\(H_\alpha(r)=(s^3+4\kappa s)/4\), a relation with the fixed polynomial \(s^3+4\kappa s\).
For fixed \(F\) the
equality is possible for at most one \(\alpha\), since two
distinct \(H_\alpha\)'s cannot agree as \(r\) varies. Include
this single additional actual head in the trim. Multiple
infinity points and ramified fibers may vary with the chart
and are not asserted absent. Away from those menus the
completed fixed-tail curve has simple Kummer order at its
private head, on each geometric component that contributes
nontrivially. The relative additive voltage is regular there
after also dropping boundedly many tails: its denominators
only test \(r=j,J\) or \(s=k,K\) and both gap projections are
nonconstant. Hence for every fixed additive frequency and
nonprincipal multiplicative character, the same
bounded-degree curve-character estimate as in the fixed
product receiver gives \(O_D(\sqrt p)\) per tail, and
\(O_D(p^{3/2})\) completed Gram. If the first actual heads
are shared and the second are distinct, simultaneously
swap the ports and slice by the other actual field tail;
the literal phase is unchanged.

Only pairs of references sharing **both** actual heads then
remain exceptional. At those fixed heads \(x_0,z_0\), the
source gap pair on \(\Gamma_I\) has
\(H_{x_0}(j)=H_{z_0}(k)\). If the source gap curve is not
contained in this equality, Bézout gives \(O_D(1)\)
actual comparison rows (use the two known heads and
raw injection to lift the gaps). If it is contained, the
first-head menu argument of §2 for the **fixed source
curve** gives at most two choices of \(x_0\), except
the already excluded signed-reflection line. Deleting
these head rows costs \(O_D(nL)\). Thus the genuine
bad Gram comparisons have \(O_D(1)\) out-degree, not an
entire cylinder of full weight.

With actual product row/column weights capped by \(w_*\)
and masses \(W_I,W_J\), the one-sided weighted Gram upper
on each supplied surviving curve pair is exactly
\[
 |\mathrm{cut}|^2\ll_D
 w_*W_J(p^2w_*W_I+p^{3/2}W_I^2),
\]
plus the stated genuine head/gap trim cost.
As in the fixed-product proof, the ordinary live algebraic
axes can be preserved by zero extension on the actual
completed phase (proper degree-bounded exclusions count
at most \(O_D(p)\) per completed row), and arbitrary
separate rotations or norm-one Hilbert factorizations
are allowed. This is not an arbitrary novel mask.
For \(p\asymp n\) and each physical mass at least \(Bw_*\)
it saves a power for \(B\gg p^{3/2+\epsilon}\), with the
same normalized \(p/B+p^{3/4}/\sqrt B\) bound.
These are supplied curve **product** blocks at the
one true old \(p,t\), not a fixed-character upper on
their unrestricted dispersed remainder.

## Regression

Run `python3 -B experiments/verify_checkerboard_native_gap_curve_mellin.py`.
It checks the head-curve comparisons, leading coefficient
switch menu, reflected exact-line exceptions, and several
native fiber completions with actual original scores.
The geometric bounds and curve trace theorem are proofs,
not consequences of the fixtures.
