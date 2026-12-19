# Exact overlap capacity in a red–blue mixed difference cube

19 December 2026 UTC. **A high-overlap payment in an actual
three-pair receiver, not an estimate of the whole cube or a proof
of S01.** All three pairs have the same literal, nonzero, signed
integer difference at the same height.

Fix a frozen prime palette at \(y\le C_0(\log V)^{3/2}\)
and disjoint red and blue subpalettes. Write \(R_H,B_H\) for
their true stocks through \(H\le V\), either the full stocks or
their squarefree parts. Use \(\mathcal H_q=\{h\ne0:q\mid h\}\)
for one fixed actual \(q\). The estimates also allow a
preassigned restriction of this difference set. Put
\[
 C_q=\sum_{\mathcal H_q} r_R(h)r_B(h),\quad
 M_{B,q}=\sum_{\mathcal H_q}r_B(h),\quad
 T_q=\sum_{\mathcal H_q}r_R(h)^2r_B(h),
\]
where \(r_R,r_B\) are the ordered difference counts in the same
actual stocks. Thus \(C_q^2\le M_{B,q}T_q\). Even for disjoint
colors, this step does not bound \(T_q\).

## 1. Fix the existing two pairs

Expose a genuine first red pair \((a,b)\) and the genuine
blue pair of a term of \(C_q\), with \(a-b=h\). Set
\(M=|h|ab>0\), independent of the second red pair. For that
actual pair \(u-v=h\), put
\[
 d_1=(u,M),\quad d_2=(v,M),\quad g=(d_1,d_2),\quad
 D=[d_1,d_2].
\]
These are exact gcds and not freely chosen short labels.
For given \(d_1,d_2\), the integer \(U=u/d_1\) satisfies
\[
 (d_1/g)U=h/g\pmod {d_2/g}.
\]
Here \(g\mid h\) and the coefficient is invertible.
Moreover the residue of \(U\) is a **unit**: for any prime
of \(d_2/g\), one has \(v_p(d_1)<v_p(d_2)\le v_p(M)\);
the exact gcd therefore implies \(v_p(u)=v_p(d_1)\).
This works for prime powers, and modulus \(1\) is harmless.
The actual admissible interval of \(U\) has at most
\(1+H/D\) progression indices. The final root \(v=u-h\)
is uniquely determined and is still required to belong to
the red stock.

A genuine smooth divisor gives a uniform short-progression
cap. For a stock of numbers in one unit residue with at most
\(J\ge1\) consecutive progression indices, take a divisor of
each number between \(J\) and \(yJ\), or the whole number
if it is below \(J\). Choose it deterministically by successive
actual prime factors. The divisor is a unit at the modulus;
its remaining factor lies in a single residue with a physical
interval of length at most \(O(1)\) modulus units. Thus the
count is \(O(\Psi_R(O(yJ)))\), where \(\Psi_R\) uses the same
frozen red prime palette (positive enlargement is allowed).
When \(D>H\) the original progression for \(u\) in fact has
at most one member. No short-interval asymptotic is used.

There are at most \(\tau(M)^2=H^{o(1)}\) possible
\((d_1,d_2)\), since \(M\le H^3\). Suppose the actual red
and blue palettes admit the bound
\(\Psi_{\mathrm{color}}(X)\le V^{o(1)}X^\alpha\) for the
above divisor counts and stock sizes; this follows from the
frozen Rankin Euler bounds for the same type of stock. At
macroscopic height \(H\ge V^{c_0}\) with fixed \(c_0>0\) the
loss is \(H^{o(1)}\). In the full frozen family use any fixed
\(\alpha>1/3\); the limiting exponent is \(1/3\).
A smaller \(\alpha\) only applies when the **actual** palettes
satisfy the corresponding Rankin bound. For \(0\le\sigma\le1\),
summing over the previously exposed terms of \(C_q\) proves
\[
 T_{q,\ D\ge H^\sigma}
       \le C_q H^{\alpha(1-\sigma)+o(1)}.                      \tag{1}
\]
For an arbitrary threshold \(J_0\ge1\) the progression factor
here can instead be kept as \((1+H/J_0)^\alpha\).

The identical-red-pair contribution to \(T_q\) is \(C_q\).
For each other equality between the two red pairs, fixing
the first red pair and the blue pair leaves at most one
completion in the second red pair. A red/blue repeated root
can only be \(1\); by swapping the two red pairs if needed,
it fixes a root of the second red pair and again leaves at
most one completion. Thus all words without six distinct roots
cost \(O(C_q)\) if removed. They cannot simply be deleted from
the right-hand side of Cauchy.

Let \(T_{\mathrm{low},q}^{\circ}\) keep only six distinct roots
and \(D<H^\sigma\). Applying (1) and solving the genuine
quadratic inequality, with the coincident-root term included,
gives
\[
 C_q\ll
 \sqrt{M_{B,q}T_{\mathrm{low},q}^{\circ}}
       +M_{B,q}H^{\alpha(1-\sigma)+o(1)}
 \le \sqrt{M_{B,q}T_{\mathrm{low},q}^{\circ}}
       +H^{\alpha(3-\sigma)+o(1)}.                            \tag{2}
\]
For \(C_q\ge H^\beta\) the high-overlap term is absorbable
with fixed slack if \(\sigma>3-\beta/\alpha\).
At \(\beta=.748\) the limiting unthinned threshold is \(.756\).
For an already verified typical early stock with Rankin
exponent \(\alpha=(1-2b)/3+o(1)\), it would be
\(.408776\ldots\) at \(b=.067\). This does not assert that
the early stock has \(C_q\ge H^\beta\).
A single fixed \(q\) also allows the actual \(M_{B,q}\) to
be kept: the progression bound for the blue endpoints gives
\(M_{B,q}\le |B_H|H^{o(1)}(1+H/q)^\alpha\).
For nonunit blue residues divide both the true gcd of residue
and modulus and the true physical height before applying
the unit bound; the ratio is still \(H/q\).
For a menu of actual integer divisors \(q\mid h\), one
can sum (1) literally and use Cauchy on the joint \((q,h)\)
space. The marked first mass is at most
\(H^{o(1)}|B_H|^2\) for a menu with no repetitions, by the
nonzero literal divisor count. No squared distinct-\(q\)
cross terms are used.

For one finite genuine example, \(H=30000,\ q=53,\ h=1060\)
has red pairs \((5214,4154),(10507,9447)\) and blue pair
\((1073,13)\). The squarefree factorizations are
\((2\cdot3\cdot11\cdot79,2\cdot31\cdot67)\),
\((7\cdot19\cdot79,3\cdot47\cdot67)\), and
\((29\cdot37,13)\). With the indicated first red pair
one has \(d_1=79,d_2=201,D=15879\). Thus the joint
modulus can be large even when neither individual gcd
is near its size. This is only a nonemptiness witness.

## 2. Why this has not closed the low-overlap part

This is a rank-two equal-gap cubic estimate, not the
[rank-one six-root support recovery](polylog-friable-energy-six-root-support-recovery.md)
or a reweighting of the [same-gap color noise](polylog-friable-energy-color-noise-and-independent-saddle.md).
In particular no lower bound on the collective overlap of
the second red pair with the first one is known.

Replacing \(ab\) by the product of many true red anchors
does not make the gcd menu free. For example, take
squarefree roots supported in one top band \(p\asymp
(\log V)^{3/2}\), \(H\asymp V^{c_0}\), and
\(m=(\log V)^{c+o(1)}\) anchors. At \(D=H^{\zeta+o(1)}\)
with fixed \(0<\zeta\le1\), the product of anchors and
\(|h|\) exposes \(O(m\log H/\log\log V)\) primes in the
band, while \(D\) uses
\((2\zeta/3+o(1))\log H/\log\log V\) primes.
The direct binomial upper for this divisor menu is
\(H^{(2c/3)\zeta+o(1)}\), with at most
\(3^{\omega(D)}=H^{o(1)}\) assignments to the two gcds.
The progression pays \(H^{\alpha(1-\zeta)+o(1)}\).
At the scale \(c=1/2-b\), where the total support of that
many anchors could first fill an early top bank of
\((\log V)^{3/2-b+o(1)}\) primes, the two exponents just
add back to \(\alpha=(1-2b)/3\). This diagnoses that
direct counting ledger, not an impossibility theorem
for correlated anchors. The general low-overlap cube
and the S01 upper bound remain open.
