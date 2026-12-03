# C04 checkpoint 10 — A05 multi-carry star: clean sunflower or rooted witness fan

**Status.** PROVED combinatorial amplification of the A05 fixed-chord successor.  
No analytic saving is claimed. The point is to replace an arbitrary family of endpoint-disjoint *per-carry* witnesses by one of two genuinely multi-edge objects.

Input: A05 supplies, for one fixed prime \(p\),
- one fixed physical chord
  \[
  c_*=(x_*,y_*),
  \]
- \(L\) distinct exact nonzero carries \(t_i\),
- pairwise endpoint-disjoint central partner chords \(c_i\) in the same score row as \(c_*\),
- for each \(i\), an other-row four-root record \(s_i\),
such that the central record
\[
r_i=(c_*,c_i)
\]
and \(s_i\) have eight distinct endpoints.

In the sharp-linear branch
\[
L\ge n^{\delta/2-o(1)}.
\]

## 1. Witness-root multiplicity

Let
\[
V(s_i)
\]
be the four physical endpoints of the other-row witness.

Because \(s_i\) is endpoint-disjoint from \(r_i\), and \(c_*\subset r_i\) for every \(i\),
\[
\boxed{
V(s_i)\cap V(c_*)=\varnothing
\quad\text{for every }i.
}
\tag{1}
\]

Define the global witness-root multiplicity
\[
\Delta
=
\max_x
\#\{i:x\in V(s_i)\}.
\tag{2}
\]

The central partner chords \(c_1,\ldots,c_L\) are pairwise endpoint-disjoint by A05's first-prime matching cleanup.

## 2. Conflict graph on the petals

Build a graph on the index set \(\{1,\ldots,L\}\). Join \(i\ne j\) if any of
\[
V(s_i)\cap V(s_j)\ne\varnothing,
\]
\[
V(s_i)\cap V(c_j)\ne\varnothing,
\]
\[
V(s_j)\cap V(c_i)\ne\varnothing
\tag{3}
\]
holds.

For one fixed \(i\):

1. \(s_i\) has four roots, each occurring in at most \(\Delta\) witnesses, so
   \[
   \#\{j:V(s_i)\cap V(s_j)\ne\varnothing\}
   \le4(\Delta-1).
   \]
2. \(c_i\) has two roots, each occurring in at most \(\Delta\) witnesses, so
   \[
   \#\{j:V(s_j)\cap V(c_i)\ne\varnothing\}
   \le2\Delta.
   \]
3. Since the \(c_j\)'s are pairwise endpoint-disjoint, each of the four roots of \(s_i\) can belong to at most one \(c_j\). Hence
   \[
   \#\{j:V(s_i)\cap V(c_j)\ne\varnothing\}
   \le4.
   \]

Thus the conflict graph has maximum degree
\[
\boxed{
d_{\max}\le6\Delta+4.
}
\tag{4}
\]

A greedy independent set therefore has size
\[
\boxed{
|\mathcal I|
\ge
\frac{L}{6\Delta+5}.
}
\tag{5}
\]

## 3. Square-root dichotomy

Take the threshold
\[
\Delta_0=L^{1/2}.
\]

### Branch A — low witness-root reuse

If
\[
\Delta\le L^{1/2},
\]
then (5) gives
\[
\boxed{
|\mathcal I|\gg L^{1/2}.
}
\tag{6}
\]

For distinct \(i,j\in\mathcal I\):
- \(c_i,c_j\) are disjoint;
- \(s_i,s_j\) are disjoint;
- \(s_i\) avoids \(c_j\);
- \(s_j\) avoids \(c_i\);
- every \(s_i\) avoids the common center \(c_*\).

Therefore the configurations
\[
\boxed{
c_*\ \cup\ (c_i\cup s_i),
\qquad i\in\mathcal I,
}
\tag{7}
\]
form a genuine physical sunflower:
- common core = the two endpoints of the fixed chord \(c_*\);
- each petal has six new endpoints;
- different petals are completely endpoint-disjoint.

The carries \(t_i\) remain pairwise distinct.

### Branch B — high witness-root reuse

If
\[
\Delta>L^{1/2},
\]
then some physical root \(r_*\notin V(c_*)\) belongs to
\[
\boxed{
>L^{1/2}
}
\tag{8}
\]
different other-row witnesses \(s_i\), and these witnesses correspond to pairwise distinct exact carries.

After one of four endpoint-role pigeonholes, at least
\[
\gg L^{1/2}
\]
of them contain \(r_*\) in the same physical slot.

Thus the alternative is a **rooted multi-carry other-row fan**:
one fixed physical root, one fixed first prime, and polynomially many distinct exact carries.

For the A05 lower bound on \(L\), both branches have size
\[
\boxed{
n^{\delta/4-o(1)}.
}
\tag{9}
\]

## 4. Clean sunflower branch gives 12-distinct six-chord identities

Write the other-row witness as two physical chords
\[
s_i=(d_i,d_i')
\]
with the orientation chosen so that
\[
t_i
=
\omega(c_*)-\omega(c_i)
=
\omega(d_i)-\omega(d_i').
\tag{10}
\]

Take two distinct clean petals \(i,j\in\mathcal I\). Subtract their two identities in (10). The common central chord cancels:
\[
\omega(c_j)-\omega(c_i)
=
\omega(d_j)-\omega(d_j')
-
\omega(d_i)+\omega(d_i').
\]
Equivalently,
\[
\boxed{
\omega(c_j)+\omega(d_j')+\omega(d_i)
=
\omega(c_i)+\omega(d_j)+\omega(d_i').
}
\tag{11}
\]

By the conflict-free construction, the six chords
\[
c_i,\ c_j,\ d_i,\ d_i',\ d_j,\ d_j'
\]
have **twelve pairwise distinct physical endpoints**.

Hence \(m:=|\mathcal I|\) clean petals produce
\[
\boxed{
\binom m2
\gg L
}
\tag{12}
\]
exact 12-distinct six-chord additive relations of the form (11), all inherited from one fixed prime and one fixed central score row.

This is a genuine quadratic amplification: the original \(m\) multi-carry witnesses generate \(m^2\) core-cancelled six-chord relations.

## 5. Exact-lift version

Write
\[
\omega(c_*)=g_*+pk_*,
\qquad
\omega(c_i)=g_*+pk_i,
\]
and for the other-row record
\[
\omega(d_i)=h_i+p\ell_i,
\qquad
\omega(d_i')=h_i+p\ell_i'.
\]
Then (10) is
\[
\boxed{
k_*-k_i=\ell_i-\ell_i'.
}
\tag{13}
\]

For two clean petals,
\[
\boxed{
k_j+\ell_j'+\ell_i
=
k_i+\ell_j+\ell_i'.
}
\tag{14}
\]

Thus the six-chord relation survives after dividing out the common prime and is an exact additive relation among the integer score lifts.

## 6. Why this is stronger than the original star

A single star relation (10) can be saturated by a matching-like family. The clean branch forces a pairwise-disjoint sunflower and then quadratically many six-chord relations after the fixed center is eliminated.

The rooted branch instead introduces a **second physical anchor** \(r_*\) on the other-row side. It is therefore the natural input for one-anchor / shared-root signed tools, not another unrooted support count.

So every A05 sharp-linear multi-carry obstruction now yields at least one of two concrete successors:

\[
\boxed{
\begin{array}{ll}
\text{A.}&n^{\delta/4-o(1)}
\text{ clean petals and }n^{\delta/2-o(1)}
\text{ 12-distinct six-chord relations};\\[1mm]
\text{B.}&n^{\delta/4-o(1)}
\text{ distinct carries through one fixed other-row root.}
\end{array}
}
\tag{15}
\]

## 7. Next route

### Clean sunflower
Retain the first-prime row colors and A02/B03 labels on (11), rather than applying a generic six-chord energy bound. The existing repository warning is that 12-distinctness alone does not make a six-chord family sparse.

### Rooted witness fan
Exploit the fixed root \(r_*\). For a fixed role, the chord containing \(r_*\) has a row color determined injectively by its other endpoint on the first-prime core. Split according to whether those row colors are numerous or one physical rooted chord repeats often:
- many row colors \(\to\) A01 one-anchor / row-color signed structure;
- repeated rooted chord \(\to\) a **two-fixed-chord multi-carry** configuration, strictly more rigid than the A05 input.

This is the next discriminating step.
