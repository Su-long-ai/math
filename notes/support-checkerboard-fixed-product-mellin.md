# Fixed-character receiver on true native gap-product blocks

This is a fixed-character result for **product-weighted** subblocks of
the unchanged [original eight-root checkerboard](https://github.com/Su-long-ai/math/commit/bd3336bde40872f4555b31555ee45382a9f955bd).
It works between different supplied native gap products as well as
within one. It removes neither the need for the original positive
supplier nor an arbitrary pair-dependent static mask. The arbitrary
scalar eighth remains **OPEN**. No alternate recut, separately
selected outer record, or new prime is used.

## 1. Complete exactly one real product class

Use the original \(p,t\), \(p>5\), \(p\mid t\ne0\), and the same true
bank of size at most \(n\). The records \((a,b)\) and \((c,d)\)
are the actual two appearances at their common exact integer \(t\).
At this prime write \(j,k,r,s\) for their four actual chord gaps
and \(g,h\) for their native common within-record scores. Keep the
[literal additive and multiplicative phases](https://github.com/Su-long-ai/math/blob/7ec4e54ee48e1bed8c7ea8677f32dda41a3f3a9a/notes/original-two-recut-complete-record-mixed-operator.md)
\[
 H=(g-h)\left(\frac r{j-r}+\frac k{k-s}\right),\qquad
 \nu=\frac{\varphi(a,c)\varphi(b,d)}{\varphi(a,b)\varphi(c,d)} .
\]
In particular if \(jk=rs=P\ne0\) then \(H=0\) on the live chart;
there is no extra additive information within that group.

Fix an original target product class \(rs=P\in\mathbb F_p^\times\).
For \(c=(x,y)\), \(r=x-y\ne0\), \(u=x+y\), its native score is
\(h=r(3u^2+r^2+4\kappa)/4\). The only completed chart we need is
\[
 s=P/r,\qquad
 3sV^2=4h-s^3-4\kappa s,\qquad d=((V+s)/2,(V-s)/2).              \tag{1}
\]
It is a bounded-degree surface meeting the actual original
target set, not a claim that the exact physical \(d\) is supplied
at each field point. As a check on possible components, over the
geometric field use
\[
 (V+(r/\sqrt P)u)(V-(r/\sqrt P)u)
  =\frac{(r^2-P)(r^4+(P+4\kappa)r^2+P^2)}{3Pr^2}.
\]
Thus there is a dense geometrically integral two-dimensional
chart; each fixed \(y\) slice in (1) has at most two curve
components of bounded degree. Bad affine/infinity points of a
slice have bounded effect whenever its genuine geometric
component dominates \(x\); additional finite components can
also be omitted. In particular completing a slice is never
replaced by completing two independently chosen target chords.

## 2. A literal non-power certificate on almost every tail slice

For two true first records \(e=(a,b), e'=(a',b')\), first suppose
their two **first head scores** are distinct and the head
\(\alpha\) of \(a\) has \(f'(\alpha)\ne0\). Compare the two rows
on the completed surface (1), at fixed actual field tail \(y\).
At \(x=\alpha\), regard \(y\) as generically variable first.
The factor \(f(x)-f(\alpha)\) gives a simple vertical zero to
\(\varphi(a,c)\). Its other numerator factor at \(x=\alpha\)
is quadratic in \(y\) with leading coefficient \(j\ne0\);
its switch denominator is \(-(y-a_{\rm tail})f'(\alpha)\).
For \(a'\) the head factor is a nonzero constant; its ordinary
numerator and switch denominator have nonzero leading terms
in \(y\), since its gap and \(x-a'_{\rm head}\) are nonzero.
Thus the first-port relative phase has simple vertical order
except at a bounded menu of field tails.

The second port cannot cancel this order on **any** geometric
residue sheet of (1). At \(x=\alpha\), let the residue variable
\(y\) tend to infinity. Then \(s=P/(\alpha-y)\sim-P/y\) and
\(h=f(\alpha)-f(y)\sim-y^3\), so
\[
 V^2\sim \frac{4y^4}{3P}.
\]
On every residue component \(V\) has order two at such an
infinity place and \(s\) tends to zero. The actual expansion
of either literal \(\varphi(b,d)\) or \(\varphi(b',d)\) as
\(V\) grows begins
\[
 -\frac{3k}{8(2k+s)}V^3+O(V^2)
\]
with the corresponding fixed nonzero \(k\). The coefficient
tends to \(-3/16\) in both. Hence the second relative phase
is neither zero nor pole identically on any residue
component. Equivalently, all the bad finite \(y\)'s at that
vertical place are bounded in number by fixed-degree
intersections on the residue curves. The radicand in (1) is
nonzero on the generic residue, so after dropping its own
finite bad \(y\) menu the cover is unramified over \(x=\alpha\)
on every sheet. This transports the simple order without
multiplying it. None of these geometric test places needs
to be physically admissible or rational over \(\mathbb F_p\).

If a different candidate fibre height makes the fixed additive
frequency relevant, the two relative additive denominators
are still units at this vertical place away from finitely many
tails (they have nonzero \(j,J,k,K\), and \(r=\alpha-y\)
varies). Thus the actual Artin--Schreier additive factor is
unramified there. For every \(\xi\in\mathbb F_p\) and every
fixed nonprincipal multiplicative character \(\chi\), the
lisse trace of the relative mixed phase on each remaining
geometric component of a fixed-tail curve is nontrivial:
the simple Kummer ramification survives the additive twist.
One can apply the normalized-curve trace bound of
[Sawin--Forey--Fresán--Kowalski, *Quantitative sheaf theory*,
Theorem 7.13 and the curve conductor comparison in §7.2](https://javier.fresan.perso.math.cnrs.fr/conductors.pdf)
or the standard Weil bound for bounded-degree hybrid sums.
The genus, number and degrees of polar factors, and all
Artin--Schreier conductor orders are bounded; Kummer is tame
independently of the order of \(\chi\). If conjugate curve
components are not individually defined over the native field,
any rational point common to their images is among boundedly
many intersections. This gives \(O_D(\sqrt p)\) per good
tail, and the bounded number of bad tails trivially cost
\(O_D(p)\). Consequently the completed row Gram is
\(O_D(p^{3/2})\). This estimate only requires a 1-dimensional
trace theorem, not cancellation in the family of tails.

If the first heads agree but the two second head scores are
distinct, interchange both ports simultaneously and sum by
the second target tail instead. This is the same completed
surface and the same \(\nu\) (both vertical antisymmetry signs
cancel). It is also the **same** \(H\): adding the differences
\((s-k)/(k-s)=-1\) and \((j-r)/(j-r)=1\) shows the two
switched additive terms have the same sum. Its relative difference
is therefore still regular at the tested vertical place away from
the same bounded tail menu. Thus the
same \(O_D(p^{3/2})\) bound holds for those remaining row pairs.

## 3. Return to the physical product blocks, not a general mask

Suppose the original row roster also lies in **one supplied
actual product class** \(jk=Q\ne0\); it may differ from \(P\).
Delete \(O(nL)\) true rows with critical heads, where
\(L=M^{o(1)}\), by fixing that head, choosing the other
endpoint, and applying the original exact binary score bound
to the other chord at the same \(t\). The good row analysis
can then fail only if both heads are shared.
Fixing those two heads \(x_0,z_0\) gives at most six native
four-tuples in the same \(Q\) class, since \(k=Q/j\) and
\[
 f(x_0)-f(x_0-j)=f(z_0)-f(z_0-Q/j)
\]
becomes a degree-six polynomial in \(j\) with nonzero top
coefficient after multiplying by \(j^3\). The bank's
injective raw dictionary lifts them at most once. The bad
Gram comparisons therefore have \(O_D(1)\) out-degree;
each costs \(O_D(p^2)\), the size of the completed surface.

Apply the original positive product weights \(w_iw_j\),
with each star weight at most \(w_*\), and write \(W_I,W_J\)
for actual row and column masses. Put the already existing
row/column vertical phases in their legal individual
gauges. For each tested mode and arbitrary separate gauges
the original physical sum has
\[
 |\mathrm{cut}|^2\ll_D
  (w_*W_J)\bigl(p^2 w_*W_I+p^{3/2}W_I^2\bigr),                 \tag{2}
\]
up to restoring the bounded critical-head price. This is the
[one-sided weighted Gram argument](https://github.com/Su-long-ai/math/commit/69a0ea5e58a983256bb2ca2684f9feb32ab9dc58):
apply Cauchy to the old column vector and enlarge only the
nonnegative square. We do not change the row weights to a
uniform native measure. As there, an additional norm-one
Hilbert-factorizable mask/modulation is allowed at the same
absolute scale; an arbitrary new static pair mask is not.
The original bounded-degree dead axes can be put to zero in
the completed row. Their loci have only \(O_D(p)\) field
points per row on this surface, and only \(O_D(1)\) selected
tails on which a component is entirely deleted (included in
the tail cost in §2). Root/score privacy between the two true
old records is such a finite list of original axes. Nothing
is inferred for a general coupled non-geometric mask.

In particular, if both physical masses are at least \(Bw_*\)
then (2), together with the critical head trim and \(p\asymp n\),
gives
\[
 \frac{|\mathrm{cut}|}{W_IW_J}
    \ll_D L^{O(1)}\left(\frac pB+\frac{p^{3/4}}{\sqrt B}\right).
\]
At \(B\gg p^{3/2+\epsilon}\) this is a true power saving at
every fixed nonprincipal \(\chi\), even quadratic, and every
fixed additive frequency. A top \(B=p^{2-o(1)}\) gives
\(p^{-1/4+o(1)}\). It can be summed over supplied large
product subblocks, but no claim is made that the original
high-power population must concentrate on such heavy products.
The full unchanged mixed-mode theorem is still Haar, not a
fixed-mode estimate on the arbitrary dispersed remainder,
and there is no original centered signed lower here.

**Boundary for a stronger complete estimate.** A 2-dimensional
cohomological attempt to improve \(p^{3/2}\) to \(p\) must not
assume that the punctures in the second phase remain disjoint
at the chosen vertical private divisor. Already for
\(\kappa=0,Q=P\) and a primitive cube root \(\omega\), at
\(c=(\omega a_{\rm head},\omega a_{\rm tail})\),
\(d=(\omega^{-1}b_{\rm head},\omega^{-1}b_{\rm tail})\) all
scores stay at their original value, the products still
match, and multiple horizontal factors meet. This is a
geometric branch degeneration even over an inert base
field. It does not affect generic non-power on each tail
above and is not itself a proof that no stronger global
estimate can hold.

## Regression

Run `python3 -B experiments/verify_checkerboard_fixed_product_mellin.py`.
It checks the complete surface, its pole scales, the distinct-head
and shared-head branches, and reads actual product collisions
and literal phases at the original native mark. It does not
replace the uniform curve-character bound.
