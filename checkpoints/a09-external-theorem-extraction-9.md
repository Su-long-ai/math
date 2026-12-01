# A09 checkpoint 9 — Hu threefold energy gives \(n^{6-o(1)}\) raw compressed-cell differences

## CLAIM

**PROVED external-theorem adaptation.**

Let \(\mathcal C\) be the occupied genuine marked compressed-cell set
\[
(t,h,q,R)
\]
on the A03 threefold
\[
4ht+12aR-3aq^2-4bhq-ah^4-4ch^2=0.
\]

Then
\[
\boxed{
E_+(\mathcal C)\le n^{10+o(1)}
}
\]
and therefore
\[
\boxed{
|\mathcal C-\mathcal C|\ge n^{6-o(1)}.
}
\]

Equivalently the genuine marked family realizes at least
\[
\boxed{
n^{6-o(1)}
}
\]
distinct exact raw tuples
\[
(\Delta t,\Delta h,\Delta q,\Delta R).
\]

This improves checkpoint 7's raw support
\(n^{11/2-o(1)}\) and puts the raw resultant code at the same support
scale as checkpoint 8's centered code.

The unrestricted scalar eighth remains OPEN.

## EXTERNAL INPUT

Xiyu Hu,
*Complexity-sensitive additive energy and off-diagonal Young inequalities
on bounded-degree algebraic varieties*,
arXiv:2608.18956 (2026), especially the two-crossing recurrence
(Proposition 3.2).

Jing--Wu's 2026 near-diagonal surface theorem is used only for
two-dimensional partition-wall components after the finite Freiman
projection from Hu Lemma 4.3.

## GEOMETRY

For the compressed-cell threefold \(V\):

- \(V\) is irreducible and admissible;
- the difference map has full four-dimensional image;
- \(\sigma(V)=2\);
- \(\alpha(V)=7/3\);
- the global translation stabilizer is trivial;
- the exceptional translation set is empty;
- \(V\) contains no affine plane;
- every affine line on \(V\) fixes \(h,q\) and varies only in the
  affine \((t,R)\)-direction.

## PHYSICAL LINE OCCUPANCY

Fix \(h,q\) and one endpoint \(z\).  With
\[
H=h+z,\qquad Q=q+z^2,
\]
the remaining roots satisfy
\[
(x-H)(w-H)
=
\frac{2hz+h^2-q}{2}.
\]

For nonzero right side, divisor counting gives \(M^{o(1)}\) choices.
If \(h\ne0\), the zero right side occurs for at most one \(z\), costing
only \(O(n)\).  If \(h=0,q\ne0\), it never vanishes.  If
\(h=q=0\), the two pair moments coincide, forcing the cross resultant to
zero, so the genuine marked branch is empty.

Hence every affine line of \(V\) contains at most
\[
L=M^{o(1)}n
\]
occupied genuine cells.

## ENERGY RECURRENCE

Hu's top-level two-crossing recurrence is
\[
E(Y)
\ll
D^2N^2+D^4\sum_iE(C_i),
\]
because \(\sigma(V)=2\) and the top exceptional-translation parameter is
one.

The partition wall has dimension at most two.

- Surface components: generic Freiman projection plus Jing--Wu gives
  \[
  E(S)\ll L|S|^{2+\varepsilon}.
  \]
- Nonlinear curves: Bézout gives \(E\ll |C|^2\).
- Line curves: \(E\le L|C|^2\).

The fourth-root union inequality yields
\[
E(W)\ll L|W|^{2+\varepsilon}.
\]

Strong induction closes
\[
E(C)
\ll
L^{2/3}|C|^{7/3+\varepsilon}.
\]

## EXPONENT LEDGER

Marked records:
\[
n^{4-o(1)}.
\]

Fixed compressed-cell multiplicity:
\[
M^{o(1)}.
\]

Occupied cells:
\[
|\mathcal C|=n^{4-o(1)}.
\]

Line occupancy:
\[
L=n^{1+o(1)}.
\]

Threefold energy:
\[
L^{2/3}|\mathcal C|^{7/3}
=
n^{2/3}n^{28/3+o(1)}
=
n^{10+o(1)}.
\]

Raw difference support:
\[
|\mathcal C|^4/E(\mathcal C)
=
n^{16-o(1)}/n^{10+o(1)}
=
n^{6-o(1)}.
\]

## IMPACT

Both exact four-coordinate codes are now at \(n^{6-o(1)}\) scale:

1. raw:
   \[
   (\Delta t,\Delta h,\Delta q,\Delta R);
   \]
2. centered:
   \[
   (\Delta t,\Delta h,\Delta q,W_\square).
   \]

Repeated exact arithmetic labels cannot carry the residual.

The surviving bottleneck is specifically the coupling to the real
first-prime mark.

## FILES

- notes/a09-hu-compressed-cell-threefold-energy.md
- notes/a09-a03-centered-joint-code.md
- notes/a09-physical-moment-near-diagonal-energy.md
- this checkpoint

## NEXT

Search only for an external theorem that couples a prime/modulus coordinate
to a dispersed exact algebraic difference code.

Concrete target:

> a weighted large-sieve / incidence inequality for records
> \[
> (p;\Delta t,\Delta h,\Delta q,\Delta R)
> \]
> where \(p\) is the genuine first prime attached to the original record,
> the four-coordinate difference code has energy \(n^{10+o(1)}\), and
> A02 already recovers the numerator-side cross offset modulo \(p\) away
> from the fifth-scale \(p\mid\Delta\Sigma\) branch.

Reject any theorem that treats \(p\) and the exact code as independent
coordinates or reintroduces an ambient \(M\)-loss.
