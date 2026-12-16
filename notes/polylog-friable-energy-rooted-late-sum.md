# Two exact late-weight comparison orientations on the same rooted source

2026-12-16 UTC. This is a joint adaptive-weight receiver, not a
bound for arbitrary rooted stocks or for the original additive energy.

Use the actual early fixed chart and deep rational \(c_k\) of the
[rooted matrix note](polylog-friable-energy-rooted-matrix-lambda.md).
An original edge \((k,h)\) has \(l=k+h\) and physical roots
\((a,b,c,d)=(a,a-k,a-h,a-l)\); its fixed coefficient \(A_{kh}\)
has absolute value at most one. For arbitrary frequency-dependent
unit-bounded \(w_k,z_h,t_l\), Cauchy in the actual \(K\) early rows gives
\[
 \Big|\sum_{k,h} w_k z_h t_{k+h} A_{kh}e_M(\beta c_k h)\Big|^2
 \le K \sum_k\Big|\sum_h z_h t_{k+h} A_{kh}e_M(\beta c_k h)\Big|^2 .
\]
The physical diagonal \(h=h'\) is at most \(K R\), for \(R\) actual
edges. The other inventory consists of two actual edges \((k,h)\)
and \((k,h')\), with \(h\ne h'\), not four new independent late labels.
One can apply either of the following pairings to disjoint fixed
subsets of this *same* expanded sum.

## 1. The complementary literal-sum pairing

Besides the previous difference \(\delta=h-h'=l-l'\) pairing on
\((h,l)\), put \(s=h+l'=h'+l\). Fix this *actual* crossed sum.
The two late masks reassemble as
\[
 (z_h\overline{t_{s-h}})\,\overline{(z_{h'}\overline{t_{s-h'}})}.
\]
The matrix on \(h,h'\) has the exact entry
\[
    B_s(h,h')=
      A_{kh}\overline{A_{kh'}}e_M(\beta c_k(h-h')),
      \qquad k=s-h-h',
\]
only when both genuine edges exist; deleting the physical diagonal
makes \(h-h'\ne0\). In integer root coordinates, the fixed value
is \(c+d'=c'+d=2a-s\). This block preserves both independently
adaptive late masks and does not require symmetry of their values.
For a nonsymmetric fixed partition use a rectangular submatrix
and its singular norm, or the Hermitian bipartization.

Consider one rectangular cell, in which the two vertex counts are
\(n_1,n_2\) and the two degree caps are \(D_1,D_2\ge1\), before
inserting any adaptive masks. For fixed \(\ell,r\ge1\),
\[
 \big\|\|B_s\|_{\mathrm{op}}\big\|_{L^{2\ell r}(\beta)}
  \ll T^{o(1)}\min(n_1,n_2)^{1/(2\ell)}
       (D_1D_2)^{1/2}\min(D_1,D_2)^{-1/2}.                    \tag{1}
\]
In particular on a symmetric degree-\(D\) block this is essentially
\(\sqrt D\), rather than the trivial \(D\).

To prove (1), use the \(r\)-fold moment of
\(\operatorname{Tr}(B_s^*B_s)^\ell\); the \(J=2\ell r\) directed
edge occurrences form \(r\) alternating closed walks starting on
the cheaper shore. Take the same fixed sufficiently large native
power \(M=u^j\) as in the rooted matrix note, now for these \(J\)
occurrences. Clearing the genuine denominators of the complete
\(\beta\)-average gives the exact rational cancellation.
At an off-diagonal singleton edge label \(k\), its signed
coefficient is a nonzero \(h-h'\), of absolute size \(O(T)\).
Its reduced denominator therefore has the same lower bound
\(\gg J_0 T^{1-o(1)}\) as in that note. Each such singleton has
at least the square-root common divisor with earlier denominators
in one of the two orderings (reverse the closed walks, including
the block order). Choose the ordering cheap for at least half.
As before the true progression of length \(O(J_0)\) recovers
each inherited label in subpower many choices. Now a recovered
\(k\) also determines the very next vertex, from \(h'=s-h-k\).
The same is true at every repeated label after its first
occurrence. With \(R_{\rm rep}\) repeats and \(U\) singletons,
\(2R_{\rm rep}+U\ge J\). Consequently at least \(J/2\) steps
save a factor \(\min(D_1,D_2)\) each from the generic
\((D_1D_2)^{J/2}\) degree count, up to constants depending on \(J\).
The \(r\) starting labels cost \(\min(n_1,n_2)^r\).
Taking the \(J\)-th root proves (1).
The exact rational valuation argument is independent of how
the fixed subset of edges is deleted.

The same counting also gives (1) for the complementary
difference block of the earlier note: there \(k=l-h\) fixes
the next vertex too, and the singleton coefficient is
\(\pm\delta\ne0\). If the cell has mass \(R_*\) and
\(n_iD_i\le R_*T^{o(1)}\) on both shores, the bounded adapted
vectors cost \(\sqrt{n_1n_2}\) and (1) saves
\(\min(D_1,D_2)^{-1/2}\) against \(R_*\), apart from
the adjustable \(n_i^{1/(2\ell)}\). For a fixed polynomial
degree margin, moments of sufficiently high fixed order
absorb any prescribed common polynomial-density band loss.
Both estimates are still statements about degree-balanced
cells, not an assertion that every graph has such cells.

## 2. What still is not supplied

The unsplit paired mass is \(\sum_k r_k(r_k-1)\) with true
row counts \(r_k\). It is permissible to cover it by high
degree in either graph: the exact identities hold on any
fixed comparison subset, so no term need be synthesized
from a different physical word. But the portion sparse in
both orientations may still hold the original paired mass.
The one-late receiver, actual endpoint sizes, and the square
expansion alone do not force a high-degree cover. Nor is
the \(K R\) diagonal removed by changing coordinates.
An independent source on a common signed band is still needed.

The exact fixture builds true even smooth dyadic roots,
native rational coefficients, and nonconstant signed
axis/edge weights. It independently forms the off-diagonal
coefficients of the original square and both realignments
in the integer group ring, rather than comparing floating
point numerical cancellation. This tests identities only,
not the asymptotic large-degree estimate.

[Exact development replay](https://github.com/Su-long-ai/math/actions/runs/49694416524/job/153075951580) checked 43,446 genuine ordered off-diagonal comparisons on both orientations; the source is `5b987e7094c71c6d77ffbe269ce45db5ba4a4652`.
