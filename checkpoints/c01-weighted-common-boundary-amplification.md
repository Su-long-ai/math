# C01 checkpoint — weighted common-boundary amplification from the two-port B04 walk carrier

**Status: PROVED weighted common-boundary extraction/dichotomy. Scalar eighth remains OPEN.**

C04 checkpoint 12 proves that a supercritical fixed-\((p,t)\)
endpoint-disjoint row-normalized cell has cross-code Cartesian wedge mass
\[
\mathcal P_{\rm cross}
\ge
n^{2+2\eta-o(1)}
\tag{1}
\]
whenever its normalized row-pair mass has a fixed-power excess
\[
S\ge n^{2+\eta-o(1)}.
\]

C02 checkpoint 23 then performs a deterministic two-port split and retains
at least half of that mass as genuine physical length-two multi-level B04
walks, preserving the exact product of original reciprocal row weights.

This checkpoint proves that **common-boundary extraction itself costs no
power**.  The weighted walk family automatically amplifies to a much larger
weighted family of pairs of distinct walks with the same ordered graph
boundary.

The only remaining support issue is whether those two walks form a clean
four-edge theta/cycle or share an internal graph center / extra physical
root.  Thus the Cartesian-to-common-boundary interface reduces to an
explicit clean-vs-rooted-conflict dichotomy.

---

## 1. Weighted length-two walk family

Let \(\mathscr W\) be the physical length-two B04 walks supplied by the
two-port split.

Write one walk as
\[
W=(a\to x\to b),
\]
where
\[
a,b,x\in A
\]
are physical graph roots.  Its two crossed B04 records retain all original
record labels and exact crossed levels.

Give \(W\) its genuine positive weight
\[
\omega(W)>0.
\]

In the C02/C04 application this is exactly the original wedge weight
\[
\boxed{
\omega(W)
=
\frac1{N_g^2N_hN_k}
}
\tag{2}
\]
up to the fixed finite role/orientation multiplicity.

Put
\[
\mathcal P
=
\sum_{W\in\mathscr W}\omega(W).
\tag{3}
\]

C02 checkpoint 23 gives
\[
\boxed{
\mathcal P
\ge
\frac12\mathcal P_{\rm cross}.
}
\tag{4}
\]

No row population is changed below.

---

## 2. Bucket by the ordered boundary pair

For an ordered pair
\[
(a,b)\in A^2
\]
let
\[
\mathscr W_{a,b}
=
\{W\in\mathscr W:
W\text{ begins at }a\text{ and ends at }b\}
\]
and put
\[
M_{a,b}
=
\sum_{W\in\mathscr W_{a,b}}\omega(W).
\tag{5}
\]

There are at most
\[
n^2
\]
ordered boundary pairs, and
\[
\sum_{a,b}M_{a,b}
=
\mathcal P.
\tag{6}
\]

Weighted Cauchy gives
\[
\boxed{
\sum_{a,b}M_{a,b}^2
\ge
\frac{\mathcal P^2}{n^2}.
}
\tag{7}
\]

This is an exact weighted statement; no unweighted walk count is inserted.

---

## 3. Remove the identical-walk diagonal

Define the weighted ordered common-boundary pair mass
\[
\Theta
=
\sum_{a,b}
\sum_{\substack{W,W'\in\mathscr W_{a,b}\\W\ne W'}}
\omega(W)\omega(W').
\tag{8}
\]

Then
\[
\Theta
=
\sum_{a,b}M_{a,b}^2
-
\sum_{W\in\mathscr W}\omega(W)^2.
\tag{9}
\]

Every row population is at least one, hence in the present application
\[
0<\omega(W)\le1.
\]
Therefore
\[
\sum_W\omega(W)^2
\le
\sum_W\omega(W)
=
\mathcal P.
\tag{10}
\]

Combining (7)--(10),
\[
\boxed{
\Theta
\ge
\frac{\mathcal P^2}{n^2}
-
\mathcal P.
}
\tag{11}
\]

Thus if
\[
\mathcal P\ge n^{2+\sigma-o(1)}
\]
for fixed \(\sigma>0\), then
\[
\boxed{
\Theta
\ge
n^{2+2\sigma-o(1)}.
}
\tag{12}
\]

In the actual cross-code carrier,
\[
\sigma=2\eta
\]
from (1),(4), so
\[
\boxed{
\Theta
\ge
n^{2+4\eta-o(1)}.
}
\tag{13}
\]

This is a quadratic amplification over the already-amplified walk mass.

---

## 4. Every off-diagonal pair is a common-boundary theta word

Take
\[
W=(a\to x\to b),
\qquad
W'=(a\to y\to b),
\qquad
W\ne W'.
\]

Traverse \(W\) forward and \(W'\) backward.  This gives the closed
four-edge B04 word
\[
\boxed{
a\to x\to b\to y\to a.
}
\tag{14}
\]

All four crossed edge records keep:

- their actual nonzero/multi-level exact levels;
- original first-prime provenance;
- C02 external codes;
- A02/B03/B09 decorations;
- the original product reciprocal-row weight.

The multi-level B04 voltage is therefore defined whenever the selected edge
defects/gaps are on the already-cleaned nonzero chart:
\[
\mathcal V_{\rm ml}
=
\sum_{e\in(14)}
\varepsilon_e t_e\frac{r_e}{h_e}.
\tag{15}
\]

So the former "find common-boundary paths" step does not require a new
graph theorem.  It follows from weighted Cauchy.

---

## 5. Clean theta versus repeated-center mass

The graph word (14) is a genuine four-cycle when
\[
x\ne y
\]
and the four graph roots are distinct in the intended bipartite role split.

Separate
\[
\Theta
=
\Theta_{\rm clean}
+
\Theta_{\rm ctr}
+
\Theta_{\rm phys},
\tag{16}
\]
where:

- \(\Theta_{\rm clean}\): distinct internal centers and no unintended extra
  physical-root collision among the four crossed records;
- \(\Theta_{\rm ctr}\): the two different physical walks have the same
  internal graph center \(x=y\);
- \(\Theta_{\rm phys}\): graph centers differ, but an unintended companion
  root is reused between the two walks.

Equation (13) yields the unconditional trichotomy
\[
\boxed{
\max(
\Theta_{\rm clean},
\Theta_{\rm ctr},
\Theta_{\rm phys}
)
\ge
\frac13\,n^{2+4\eta-o(1)}.
}
\tag{17}
\]

This is the exact remaining support split.

No claim is made here that \(\Theta_{\rm ctr}\) or
\(\Theta_{\rm phys}\) is already paid.  They are now explicit rooted
concentration branches rather than a failure of common-boundary
extraction.

---

## 6. Same-center branch is a rooted square-load

For completeness, refine by the internal graph center:
\[
M_{a,b,x}
=
\sum_{\substack{W=(a\to x\to b)}}\omega(W).
\tag{18}
\]

Then
\[
\boxed{
\Theta_{\rm ctr}
\le
\sum_{a,b,x}M_{a,b,x}^2
}
\tag{19}
\]
(up to removing the identical-walk diagonal).

Thus a large same-center branch is exactly a high weighted rooted
two-port load.  It is not a diffuse common-boundary failure.

This is the correct interface to the existing A05/C04 rooted alternatives:
many row colors through one physical root versus repeated two-center
translation structure.

---

## 7. Clean branch is immediately suitable for voltage analysis

On \(\Theta_{\rm clean}\), every ordered pair of walks supplies a genuine
root-clean four-edge multi-level B04 cycle.

Therefore one may now apply, without any further path extraction:

1. C02's exact multi-level voltage;
2. fixed-prefix/fixed-boundary voltage closing fibres;
3. B03 turn/path code as an external conflict label;
4. the paired B09 phase kernel on a selected crossed edge;
5. the pre-Bessel row/carry placement theorem.

In particular, if a genuine modular voltage value is selected or retained
as a Fourier coordinate before positive collapse, the latest physical
shared-character paired-B09 voltage theorem may be applied to one selected
crossed edge with the other three edges kept as Hilbert-valued prefix data.

The theorem does **not** assert that summing all voltage values is free.

---

## 8. Exact impact

The previous carrier frontier was:

> weighted Cartesian wedges exist, and a two-port map gives many B04
> length-two walks; seek a common-boundary extraction.

This checkpoint removes that step:

\[
\boxed{
\text{supercritical weighted walks}
\Longrightarrow
\text{supercritical weighted common-boundary path pairs}
}
\tag{20}
\]
with no row-weight loss.

The live alternatives are now only:

1. clean voltage theta/cycle mass;
2. same-center rooted concentration;
3. extra physical-root reuse.

The next highest-value work is to pay alternatives 2--3 using the already
integrated rooted/shared-root machinery, so that a polynomial fraction of
(13) is forced into the clean voltage branch.

No global STATUS.md or HANDOFF.md edit is made.
